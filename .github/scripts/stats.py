"""Daily numbers for the main page: installs, downloads and stars for every project.

- installs: official Home Assistant analytics (analytics.home-assistant.io), only from
  people who share analytics, so the real number is higher;
- downloads: sum of the download counts of every release asset on GitHub; for the Vatra add-on,
  the downloads of its Docker images. Updates count too, so this is not the number of people;
- null means "cannot be measured (yet)", which is not the same as 0: Home Assistant only counts
  integrations from the HACS default list, and GitHub only counts files attached to a release;
- stars: GitHub stars.
Writes data/stats.json, which the page reads.
"""
import json
import os
import re
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

# project id on the page -> GitHub repo, and where its installs are counted
PROJECTS = {
    "vatra": ("RazvanR1/Vatra", "addon", "_ha_home_brain"),
    "heatwise": ("RazvanR1/HeatWise", "integration", "heatwise"),
    "hidroelectrica": ("RazvanR1/Hidroelectrica", "integration", "hidroelectrica_ro"),
    "electrica": ("RazvanR1/MyElectrica", "integration", "myelectrica_ro"),
    "myline": ("RazvanR1/Eon-MyLine", "integration", "myline"),
    "orange": ("RazvanR1/Orange", "integration", "myorange_ro"),
    "vodafone": ("RazvanR1/Vodafone", "integration", "myvodafone_ro"),
    "rovinieta": ("RazvanR1/rovinieta-ro", "integration", "rovinieta_ro"),
    "digi": ("RazvanR1/ha-digi-romania", "integration", "digi_romania"),
    "anm": ("RazvanR1/ANM-Avertizari", "integration", "anm_avertizari"),
}
# projects that are installed as Docker images: GitHub shows their downloads only on the package page
IMAGES = {"vatra": ["RazvanR1/Vatra/pkgs/container/amd64-vatra", "RazvanR1/Vatra/pkgs/container/aarch64-vatra"]}
# where the version lives when a repo has no GitHub release yet
APPS = {"goviro": "RazvanR1/goviro"}
VERSION_FILE = {"vatra": "ha_home_brain/config.yaml"}
OUT = Path(__file__).resolve().parents[2] / "data" / "stats.json"
TOKEN = os.environ.get("GH_TOKEN")


def get(url, github=False):
    headers = {"User-Agent": "hearthub-stats", "Accept": "application/json"}
    if github and TOKEN:
        headers["Authorization"] = f"Bearer {TOKEN}"
    with urllib.request.urlopen(urllib.request.Request(url, headers=headers), timeout=90) as r:
        return json.load(r)


def safe(fn, default):
    try:
        return fn()
    except Exception as e:  # one source down must not wipe the others
        print("warning:", e)
        return default


def downloads(repo):
    """None when no release has a file attached: there is nothing GitHub could count."""
    total, page, files = 0, 1, 0
    while True:
        rel = get(f"https://api.github.com/repos/{repo}/releases?per_page=100&page={page}", github=True)
        assets = [a for r in rel for a in r.get("assets", [])]
        files += len(assets)
        total += sum(a.get("download_count", 0) for a in assets)
        if len(rel) < 100:
            return total if files else None
        page += 1


def image_downloads(paths):
    total = 0
    for path in paths:
        req = urllib.request.Request(f"https://github.com/{path}", headers={"User-Agent": "hearthub-stats"})
        with urllib.request.urlopen(req, timeout=60) as r:
            html = r.read().decode()
        m = re.search(r'Total downloads</span>\s*<h3[^>]*title="([\d,]+)"', html)
        if not m:
            raise ValueError(f"no download count on {path}")
        total += int(m.group(1).replace(",", ""))
    return total


def version(pid, repo, key, kind):
    """Latest release tag; without releases, the version in the manifest (or add-on config)."""
    try:
        tag = get(f"https://api.github.com/repos/{repo}/releases/latest", github=True).get("tag_name")
        if tag:
            return tag.lstrip("vV")
    except Exception:
        pass
    path = VERSION_FILE.get(pid, f"custom_components/{key}/manifest.json")
    raw = urllib.request.urlopen(f"https://raw.githubusercontent.com/{repo}/HEAD/{path}", timeout=60).read().decode()
    if path.endswith(".json"):
        return json.loads(raw).get("version")
    for line in raw.splitlines():
        if line.startswith("version:"):
            return line.split(":", 1)[1].strip().strip("\"'")


def main():
    old = json.loads(OUT.read_text()) if OUT.exists() else {"projects": {}}
    addons = safe(lambda: get("https://analytics.home-assistant.io/addons.json"), None)
    customs = safe(lambda: get("https://analytics.home-assistant.io/custom_integrations.json"), None)
    out = {"date": datetime.now(timezone.utc).date().isoformat(), "projects": {}}
    for pid, (repo, kind, key) in PROJECTS.items():
        prev = old.get("projects", {}).get(pid, {})
        installs = prev.get("installs")
        if kind == "addon" and addons is not None:
            installs = sum(int(v.get("total", 0)) for k, v in addons.items() if k.endswith(key))
        elif kind == "integration" and customs is not None:
            installs = int(customs[key].get("total", 0)) if key in customs else None
        info = safe(lambda: get(f"https://api.github.com/repos/{repo}", github=True), {})
        out["projects"][pid] = {
            "installs": installs,
            "downloads": safe(lambda: image_downloads(IMAGES[pid]) if pid in IMAGES else downloads(repo), prev.get("downloads") or None),
            "stars": info.get("stargazers_count", prev.get("stars")),
            "version": safe(lambda: version(pid, repo, key, kind), prev.get("version")),
        }
        print(pid, out["projects"][pid])
    # Android apps publish their APK in the repo; versiune.json names the current file
    for pid, repo in APPS.items():
        prev = old.get("projects", {}).get(pid, {})
        def app():
            v = json.loads(urllib.request.urlopen(f"https://raw.githubusercontent.com/{repo}/HEAD/versiune.json", timeout=60).read().decode())
            return {"version": v["nume"], "apk": f"https://github.com/{repo}/raw/main/{v['fisier']}", "mb": v.get("mb")}
        out["projects"][pid] = safe(app, prev)
        print(pid, out["projects"][pid])
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(out, indent=1) + "\n")


if __name__ == "__main__":
    main()
