/* The projects shown on the main page.
   To add one: copy an entry, change the texts and links. Every text is { en, ro }.
   - repo: GitHub repo; the version is read from its latest release (or put `version`).
   - shot: a screenshot URL, or `example`: rows for the example Home Assistant card.
   - links: buttons in the details window; the first one is the main (white) button. */
window.PROJECTS = [
  {
    id: "vatra", name: "Vatra", icon: "brand/vatra.svg", accent: "#f26b2a", repo: "RazvanR1/Vatra",
    kind: { en: "Home Assistant app", ro: "Aplicație Home Assistant" },
    tag: { en: "The local brain for your home.", ro: "Creierul local al casei tale." },
    desc: { en: "Learns what is normal for your house, turns habits into automations after you approve them, tells you when something is unusual and shows what every device really costs. Local AI agents look at the harder questions.",
            ro: "Învață ce e normal în casa ta, transformă obiceiurile în automatizări după ce le aprobi, îți spune când ceva e neobișnuit și arată cât costă de fapt fiecare dispozitiv. Agenți AI locali se uită la întrebările mai grele." },
    chips: [["Habits → automations", "Obiceiuri → automatizări"], ["Unusual-activity alerts", "Alerte la neobișnuit"], ["Real costs", "Costuri reale"], ["Local AI", "AI local"]],
    shot: "/Vatra/screenshots/home.png",
    links: [
      [{ en: "Website", ro: "Site" }, "/Vatra/"],
      [{ en: "Demo", ro: "Demo" }, "/Vatra/demo.html"],
      [{ en: "Add to Home Assistant", ro: "Adaugă în Home Assistant" }, "https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=https%3A%2F%2Fgithub.com%2FRazvanR1%2FVatra"],
      [{ en: "GitHub", ro: "GitHub" }, "https://github.com/RazvanR1/Vatra"]
    ]
  },
  {
    id: "heatwise", name: "HeatWise", icon: "brand/heatwise.svg", iconBg: true, accent: "#3b9fe8", repo: "RazvanR1/HeatWise",
    kind: { en: "Home Assistant integration", ro: "Integrare Home Assistant" },
    tag: { en: "Heats with whatever is cheaper right now.", ro: "Încălzește cu ce e mai ieftin acum." },
    desc: { en: "Runs the boiler, radiator valves and air conditioners as one system. On a mild day the ACs heat and the boiler rests; when it gets cold, or gas is cheaper, the boiler takes over. A thermal model per room keeps it warm on time.",
            ro: "Conduce centrala, capetele termostatice și aerele condiționate ca pe un singur sistem. Când e blând afară încălzesc aerele și centrala se odihnește; când se răcește sau gazul e mai ieftin, preia centrala. Un model termic pe cameră face cald la timp." },
    chips: [["Hybrid heating", "Încălzire hibridă"], ["Thermal model per room", "Model termic pe cameră"], ["Any thermostat or AC", "Orice termostat sau AC"], ["Marketplace", "Marketplace"]],
    shot: "/HeatWise/screenshots/panel.png",
    links: [
      [{ en: "Website", ro: "Site" }, "/HeatWise/"],
      [{ en: "Demo", ro: "Demo" }, "/HeatWise/demo.html"],
      [{ en: "Open in Marketplace", ro: "Deschide în Marketplace" }, "https://my.home-assistant.io/redirect/hacs_repository/?owner=RazvanR1&repository=HeatWise&category=integration"],
      [{ en: "GitHub", ro: "GitHub" }, "https://github.com/RazvanR1/HeatWise"]
    ]
  },
  {
    id: "hidroelectrica", name: "Hidroelectrica", icon: "brand/hidro.svg", accent: "#ffb347", repo: "RazvanR1/Hidroelectrica", version: "0.1.2", ro: true,
    kind: { en: "Home Assistant integration", ro: "Integrare Home Assistant" },
    tag: { en: "Electricity bills and meter readings.", ro: "Facturi și index la curent." },
    desc: { en: "Balance, due date, invoices, payments and consumption from your iHidro account. Send the meter reading straight from Home Assistant, with checks so a wrong number never goes out. Monthly consumption goes into the Energy dashboard.",
            ro: "Sold, scadență, facturi, plăți și consum din contul iHidro. Trimiți indexul direct din Home Assistant, cu verificări ca să nu plece un număr greșit. Consumul lunar intră în panoul Energie." },
    chips: [["Self meter reading", "Autocitire"], ["Energy dashboard", "Panoul Energie"], ["Prosumers", "Prosumatori"]],
    example: [
      [["Amount due", "Sold de plată"], "142,35 RON"],
      [["Due date", "Scadență"], ["Dec 28", "28 dec"]],
      [["Self reading", "Autocitire"], ["open · 3 days left", "deschisă · 3 zile"], "on"],
      [["Meter index", "Index contor"], "14 350 kWh"]
    ],
    links: [
      [{ en: "Open in Marketplace", ro: "Deschide în Marketplace" }, "https://my.home-assistant.io/redirect/hacs_repository/?owner=RazvanR1&repository=Hidroelectrica&category=integration"],
      [{ en: "GitHub", ro: "GitHub" }, "https://github.com/RazvanR1/Hidroelectrica"]
    ]
  },
  {
    id: "electrica", name: "MyElectrica", icon: "brand/electrica.svg", accent: "#2dd4bf", repo: "RazvanR1/MyElectrica", version: "0.1.0", ro: true,
    kind: { en: "Home Assistant integration", ro: "Integrare Home Assistant" },
    tag: { en: "Your Electrica account, in Home Assistant.", ro: "Contul Electrica, în Home Assistant." },
    desc: { en: "Balance, invoices, due dates, payments and the meter index from myelectrica.ro, one device per consumption place. Send the meter reading from Home Assistant; the index works in the Energy dashboard. Unofficial, not affiliated with Electrica.",
            ro: "Sold, facturi, scadențe, plăți și indexul contorului din myelectrica.ro, câte un dispozitiv pentru fiecare loc de consum. Trimiți autocitirea din Home Assistant, iar indexul merge în panoul Energie. Neoficial, nu e afiliat cu Electrica." },
    chips: [["Self meter reading", "Autocitire"], ["Every consumption place", "Toate locurile de consum"], ["Energy dashboard", "Panoul Energie"]],
    example: [
      [["Amount due", "Sold de plată"], "96,40 RON"],
      [["Due date", "Scadență"], ["Jan 5", "5 ian"]],
      [["Self reading", "Perioadă autocitire"], ["open", "deschisă"], "on"],
      [["Meter index", "Index contor"], "8 214 kWh"]
    ],
    links: [
      [{ en: "Open in Marketplace", ro: "Deschide în Marketplace" }, "https://my.home-assistant.io/redirect/hacs_repository/?owner=RazvanR1&repository=MyElectrica&category=integration"],
      [{ en: "GitHub", ro: "GitHub" }, "https://github.com/RazvanR1/MyElectrica"]
    ]
  },
  {
    id: "myline", name: "E.ON Myline", icon: "brand/myline.png", accent: "#f43f5e", repo: "RazvanR1/Eon-MyLine", version: "0.1.4", ro: true,
    kind: { en: "Home Assistant integration", ro: "Integrare Home Assistant" },
    tag: { en: "Gas and power from your Myline account.", ro: "Gaz și curent din contul Myline." },
    desc: { en: "Meter index, invoices, payments, consumption and your consumption agreement from your E.ON Myline account, for every contract. Send the meter reading from Home Assistant. Unofficial, not affiliated with E.ON.",
            ro: "Indexul contorului, facturile, plățile, consumul și convenția de consum din contul E.ON Myline, pentru fiecare contract. Trimiți autocitirea direct din Home Assistant. Neoficial, nu e afiliat cu E.ON." },
    chips: [["Self meter reading", "Autocitire"], ["Several contracts", "Mai multe contracte"], ["Consumption agreement", "Convenție de consum"]],
    example: [
      [["Amount due", "De plată"], "238,10 RON"],
      [["Due in", "Zile până la scadență"], ["9 days", "9 zile"]],
      [["Self reading", "Perioadă de autocitire"], ["open", "deschisă"], "on"],
      [["Consumption last month", "Consum ultima lună"], "412 kWh"]
    ],
    links: [
      [{ en: "Open in Marketplace", ro: "Deschide în Marketplace" }, "https://my.home-assistant.io/redirect/hacs_repository/?owner=RazvanR1&repository=Eon-MyLine&category=integration"],
      [{ en: "GitHub", ro: "GitHub" }, "https://github.com/RazvanR1/Eon-MyLine"]
    ]
  },
  {
    id: "orange", name: "My Orange", icon: "brand/orange.png", accent: "#ff7900", repo: "RazvanR1/Orange", version: "0.1.2", ro: true,
    kind: { en: "Home Assistant integration", ro: "Integrare Home Assistant" },
    tag: { en: "Your Orange subscription, at a glance.", ro: "Abonamentul Orange, dintr-o privire." },
    desc: { en: "Amount due, last and next invoice, due date and Thank You points from your My Orange account, plus data, minutes and SMS left on every number. Read-only: it never pays or changes anything. Unofficial, not affiliated with Orange.",
            ro: "Sold de plată, ultima și următoarea factură, scadența și punctele Thank You din contul My Orange, plus date, minute și SMS rămase pe fiecare număr. Doar citire: nu plătește și nu schimbă nimic. Neoficial, nu e afiliat cu Orange." },
    chips: [["Data left", "Date rămase"], ["Every number", "Fiecare număr"], ["Thank You points", "Puncte Thank You"]],
    example: [
      [["Amount due", "Sold de plată"], "57,12 RON"],
      [["Data left", "Date rămase"], "18,4 GB"],
      [["Line status", "Stare linie"], ["active", "activă"], "ok"],
      [["Thank You points", "Puncte Thank You"], "1 240"]
    ],
    links: [
      [{ en: "Open in Marketplace", ro: "Deschide în Marketplace" }, "https://my.home-assistant.io/redirect/hacs_repository/?owner=RazvanR1&repository=Orange&category=integration"],
      [{ en: "GitHub", ro: "GitHub" }, "https://github.com/RazvanR1/Orange"]
    ]
  },
  {
    id: "vodafone", name: "MyVodafone", icon: "brand/vodafone.png", accent: "#e60000", repo: "RazvanR1/Vodafone", version: "0.2.1", ro: true,
    kind: { en: "Home Assistant integration", ro: "Integrare Home Assistant" },
    tag: { en: "Your Vodafone plan and bills.", ro: "Abonamentul și facturile Vodafone." },
    desc: { en: "Your plan, remaining benefits and bills from your MyVodafone account, one device for every phone number or service. Unofficial, not affiliated with Vodafone.",
            ro: "Abonamentul, beneficiile rămase și facturile din contul MyVodafone, câte un dispozitiv pentru fiecare număr sau serviciu. Neoficial, nu e afiliat cu Vodafone." },
    chips: [["Remaining benefits", "Beneficii rămase"], ["Every number", "Fiecare număr"], ["Bills", "Facturi"]],
    example: [
      [["Plan", "Abonament"], "Red 13"],
      [["Data left", "Date rămase"], "22,1 GB"],
      [["Bill to pay", "Factură de plată"], ["no", "nu"], "ok"],
      [["Minutes left", "Minute rămase"], ["unlimited", "nelimitat"]]
    ],
    links: [
      [{ en: "Open in Marketplace", ro: "Deschide în Marketplace" }, "https://my.home-assistant.io/redirect/hacs_repository/?owner=RazvanR1&repository=Vodafone&category=integration"],
      [{ en: "GitHub", ro: "GitHub" }, "https://github.com/RazvanR1/Vodafone"]
    ]
  },
  {
    id: "rovinieta", name: "Rovinieta RO", icon: "brand/rovinieta.png", accent: "#1f7a5c", repo: "RazvanR1/rovinieta-ro", version: "0.1.0", ro: true,
    kind: { en: "Home Assistant integration", ro: "Integrare Home Assistant" },
    tag: { en: "Road vignettes, never expired.", ro: "Rovinieta, niciodată expirată." },
    desc: { en: "Tracks the Romanian rovinieta from your CNAIR eToll account, plus vignettes for Hungary, Bulgaria, Austria, Slovenia, Slovakia, Czechia and Switzerland entered by hand. For every car and country: valid until, days left and a renew warning 30 days ahead. Read only, it never buys or pays anything. Unofficial, not affiliated with CNAIR.",
            ro: "Urmărește rovinieta din contul CNAIR eToll și vinietele din Ungaria, Bulgaria, Austria, Slovenia, Slovacia, Cehia și Elveția introduse de mână. Pentru fiecare mașină și țară: valabilă până la, zile rămase și avertizare de reînnoire cu 30 de zile înainte. Doar citește date, nu cumpără și nu plătește nimic. Neoficială, fără legătură cu CNAIR." },
    chips: [["CNAIR eToll", "CNAIR eToll"], ["8 countries", "8 țări"], ["Renew reminder", "Avertizare de reînnoire"]],
    example: [
      [["Car", "Mașină"], "B 123 ABC"],
      [["Valid until", "Valabilă până la"], ["May 31, 2027", "31.05.2027"]],
      [["Days left", "Zile rămase"], ["150 days", "150 zile"]],
      [["To renew", "De reînnoit"], ["no", "nu"], "ok"]
    ],
    links: [
      [{ en: "Open in Marketplace", ro: "Deschide în Marketplace" }, "https://my.home-assistant.io/redirect/hacs_repository/?owner=RazvanR1&repository=rovinieta-ro&category=integration"],
      [{ en: "GitHub", ro: "GitHub" }, "https://github.com/RazvanR1/rovinieta-ro"]
    ]
  },
  {
    id: "digi", name: "Digi România", icon: "brand/digi.svg", accent: "#3b9fe8", repo: "RazvanR1/ha-digi-romania", ro: true,
    kind: { en: "Home Assistant integration", ro: "Integrare Home Assistant" },
    tag: { en: "Your Digi bills, always in sight.", ro: "Facturile Digi, mereu la vedere." },
    desc: { en: "Amount due, unpaid and overdue invoices, days until the due date and active services, read from your digi.ro account every few hours.",
            ro: "Sold de plată, facturi neplătite sau restante, zile până la scadență și serviciile active, citite din contul digi.ro la câteva ore." },
    chips: [["Unpaid invoices", "Facturi neplătite"], ["Due-date alerts", "Alerte la scadență"], ["Active services", "Servicii active"]],
    example: [
      [["Amount due", "Sold de plată"], "0,00 RON"],
      [["Unpaid invoices", "Facturi neplătite"], "0", "ok"],
      [["Last invoice", "Ultima factură"], "61,90 RON"],
      [["Active services", "Servicii active"], "3"]
    ],
    links: [
      [{ en: "Open in Marketplace", ro: "Deschide în Marketplace" }, "https://my.home-assistant.io/redirect/hacs_repository/?owner=RazvanR1&repository=ha-digi-romania&category=integration"],
      [{ en: "GitHub", ro: "GitHub" }, "https://github.com/RazvanR1/ha-digi-romania"]
    ]
  },
  {
    id: "anm", name: "ANM Avertizări", icon: "brand/anm.svg", accent: "#eab308", repo: "RazvanR1/ANM-Avertizari", ro: true,
    kind: { en: "Home Assistant integration", ro: "Integrare Home Assistant" },
    tag: { en: "Official weather warnings, for your house.", ro: "Avertizări meteo oficiale, pentru casa ta." },
    desc: { en: "ANM warnings for your county and your exact location, including short-term nowcasting refreshed every 2 minutes. Mountain-only warnings no longer alarm someone in the plain. No account, no API key.",
            ro: "Avertizările ANM pentru județul și locația ta, inclusiv nowcasting verificat la 2 minute. O avertizare doar pentru munte nu mai alarmează pe cine stă la câmpie. Fără cont, fără cheie API." },
    chips: [["Nowcasting", "Nowcasting"], ["Yellow / orange / red", "Galben / portocaliu / roșu"], ["Mountain zones", "Zone de munte"]],
    example: [
      [["Active code", "Cod activ"], ["YELLOW", "GALBEN"], "warn"],
      [["Phenomenon", "Fenomen"], ["Strong wind", "Vânt puternic"]],
      [["Interval", "Interval"], ["Dec 16, 10:00 – Dec 17, 08:00", "16 dec 10:00 – 17 dec 08:00"]],
      [["Nowcasting", "Nowcasting"], ["none", "niciunul"]]
    ],
    links: [
      [{ en: "Open in Marketplace", ro: "Deschide în Marketplace" }, "https://my.home-assistant.io/redirect/hacs_repository/?owner=RazvanR1&repository=ANM-Avertizari&category=integration"],
      [{ en: "GitHub", ro: "GitHub" }, "https://github.com/RazvanR1/ANM-Avertizari"]
    ]
  },
  {
    id: "goviro", cat: "android", name: "Goviro", icon: "brand/goviro.png", accent: "#c6e32a", repo: "RazvanR1/goviro", version: "5.1",
    kind: { en: "Android app", ro: "Aplicație Android" },
    tag: { en: "Cycling, running and walking, with offline maps.", ro: "Bicicletă, alergare și mers, cu hărți offline." },
    desc: { en: "An Android app for cycling, running and walking: bike lanes, routes, GPS navigation and ride recording, with maps that work without internet. In Romanian, English and Hungarian, on Android 8 or newer. It also connects to Home Assistant through the Goviro integration.",
            ro: "Aplicație Android pentru bicicletă, alergare și mers: piste de biciclete, trasee, navigație cu GPS și înregistrarea turelor, cu hărți care merg și fără internet. În română, engleză și maghiară, pe Android 8 sau mai nou. Se leagă și de Home Assistant prin integrarea Goviro." },
    chips: [["Offline maps", "Hărți offline"], ["GPS navigation", "Navigație GPS"], ["Bike lanes", "Piste de biciclete"], ["Home Assistant", "Home Assistant"]],
    shot: "shots/goviro.jpg",
    links: [
      [{ en: "Website", ro: "Site" }, "/goviro/"],
      [{ en: "Download APK (20 MB)", ro: "Descarcă APK (20 MB)" }, "https://github.com/RazvanR1/goviro/raw/main/goviro-5.1.apk"],
      [{ en: "GitHub", ro: "GitHub" }, "https://github.com/RazvanR1/goviro"],
      [{ en: "Home Assistant integration", ro: "Integrarea Home Assistant" }, "https://my.home-assistant.io/redirect/hacs_repository/?owner=RazvanR1&repository=goviro-home-assistant&category=integration"]
    ]
  }
];
