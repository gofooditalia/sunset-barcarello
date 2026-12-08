/**
 * Dati del locale: unico punto da aggiornare con le informazioni reali del cliente.
 * I campi vuoti ("" o false) nascondono automaticamente le sezioni/pulsanti corrispondenti.
 */
export const site = {
  name: "Sunset Barcarello",
  shortName: "Sunset",
  tagline: "Pizzeria, ristorante e apericena sul mare",
  description:
    "Sunset Barcarello - Pizzeria, ristorante e apericena sul mare a Barcarello, Palermo. Aperti tutto l'anno a cena: specialità di pesce, pizza e cocktail davanti al tramonto più bello della costa.",
  address: {
    street: "Via Barcarello, 35",
    city: "Palermo",
    zip: "90147",
    lat: 38.206468,
    lng: 13.2825593,
    // Nome della scheda Google del locale: usato per mappa e link, così Google mostra
    // la scheda vera (nome, stelle, indicazioni) invece di un segnaposto anonimo su coordinate.
    mapsQuery: "Sunset apericena pizzeria, Via Barcarello 35, Palermo",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Sunset%20apericena%20pizzeria%2C%20Via%20Barcarello%2035%2C%20Palermo",
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Sunset%20apericena%20pizzeria%2C%20Via%20Barcarello%2035%2C%20Palermo",
  },
  legal: {
    companyName: "Sunset di Troia Matteo",
    vatNumber: "06904650824",
  },
  phone: "366 332 9565",
  whatsapp: "393663329565", // stesso numero, raggiungibile su WhatsApp: usato anche dal modulo prenotazioni
  email: "",            // TODO
  // Confermato dal titolare (5/10/2026): aperto tutto l'anno, solo a cena, chiuso il martedì.
  // Apertura alle 17:30 come da scheda Google.
  openingNotice: "Aperti tutto l'anno, a cena",
  // Giorni settimanali di chiusura (0 = domenica ... 2 = martedì): usati dal modulo prenotazioni.
  closedWeekdays: [2],
  hours: [
    { days: "Mercoledì – Lunedì", time: "Dalle 17:30" },
    { days: "Martedì", time: "Chiuso" },
  ],
  social: {
    instagram: "https://www.instagram.com/sunsetapericenapizzeria_/",
    facebook: "https://www.facebook.com/share/14iR9v2dhEE/", // link di condivisione: sostituire con l'URL della pagina se disponibile
  },
  menuUrl: "https://www.gofoodmenu.it/sunset-barcarello",
  hasGallery: true,     // foto in public/images/gallery/ (provvisorie, da sostituire dopo lo shooting)
  rating: {
    value: 4.3,
    count: 315,
    url: "https://www.google.com/maps/place/sunset+apericena+pizzeria/@38.206468,13.2825593,18z",
  },
};

/**
 * Le feste sul sito: sezione "Feste" nella home (una scheda per ogni voce di festiveMenus, che sparisce
 * da sola dopo il suo `until`), richiamo nella testata e neve leggera sulla testata fino a `snowUntil`.
 * Finite le feste non serve toccare niente: sezione, richiamo e neve spariscono da soli.
 */
export const festive = {
  sectionId: "feste",
  badge: "Natale 2026 al Sunset",
  title: "Le feste al Sunset 🎄",
  description:
    "Le feste sono più belle a tavola, davanti al mare. Ecco i menu che abbiamo preparato per l'Immacolata, il Natale e il Capodanno: prenota per tempo il tuo tavolo.",
  heroCtaLabel: "🎄 Scopri i menu delle feste",
  snow: true, // false spegne subito la neve
  snowUntil: "2027-01-07T00:00:00+01:00",
};

/**
 * Menu delle feste a tutto schermo sulla home (Immacolata, Natale, Capodanno...).
 * Compare tra `from` e `until` (ora di Roma, con offset) e sparisce da solo, anche a pagina aperta:
 * non serve ripubblicare il sito per toglierlo. Chiuso dal visitatore, non ricompare nella stessa visita.
 * `date` apre quel giorno nel modulo prenotazioni anche se è di chiusura (martedì), con gli orari di `times`.
 * Le stesse voci sono le schede della sezione "Feste", visibili fino a `until`.
 */
export const festiveMenus = [
  {
    // Dal post del locale (TikTok, 17/11/2026). Aperti a pranzo e a cena (Giorgio, 08/12/2026).
    id: "immacolata-2026",
    date: "2026-12-08",
    dateLabel: "Martedì 8 dicembre",
    title: "Menu dell'Immacolata",
    when: "A pranzo e a cena",
    courses: [
      { label: "Antipasti", items: ["Insalata di mare", "Baccalà fritto con crema di patate", "Zuppa di cozze", "Ostrica"] },
      { label: "Primi", items: ["Risotto con zucchine, fiori di zucca e gamberi", "Busiata con pesce spada e melanzane"] },
      { label: "Secondo", items: ["Frittura mista di pesce"] },
      { label: "Dolce", items: ["Cassatella con la ricotta"] },
    ],
    drinks: "Acqua, Coca-Cola e vino inclusi",
    price: "40 €",
    priceNote: "a persona",
    times: ["12:30", "13:00", "13:30", "14:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00", "22:30", "23:00"],
    from: "2026-12-08T00:00:00+01:00",
    until: "2026-12-09T00:00:00+01:00",
  },
  {
    // Dal post del locale (TikTok, 17/11/2026); "Ravioli di cernia con gambero rosso" e pranzo e cena confermati da Giorgio (08/12/2026).
    // Compare da subito dopo l'Immacolata fino alla fine di Natale, per far prenotare per tempo.
    id: "natale-2026",
    date: "2026-12-25",
    dateLabel: "Venerdì 25 dicembre",
    title: "Menu di Natale",
    when: "A pranzo e a cena",
    courses: [
      { label: "Antipasti", items: ["Insalata di mare", "Polpette di sarde alla siciliana", "Polipetti alla luciana", "Cozze scoppiate", "Ostrica"] },
      { label: "Primi", items: ["Risotto ai frutti di mare", "Ravioli di cernia con gambero rosso"] },
      { label: "Secondo", items: ["Baccalà alla siciliana"] },
      { label: "Dolce", items: ["Cassata al forno"] },
    ],
    drinks: "Acqua, Coca-Cola e vino inclusi",
    price: "50 €",
    priceNote: "a persona",
    times: ["12:30", "13:00", "13:30", "14:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00", "22:30", "23:00"],
    from: "2026-12-09T00:00:00+01:00",
    until: "2026-12-26T00:00:00+01:00",
  },
  {
    // Dal post del locale (TikTok, 17/11/2026); prezzo (coperto nella foto) e orario confermati da Giorgio (08/12/2026).
    // Compare insieme al menu di Natale, per far prenotare il cenone per tempo.
    id: "capodanno-2026",
    date: "2026-12-31",
    dateLabel: "Giovedì 31 dicembre",
    title: "Cenone di Capodanno",
    when: "Dalle 20:00",
    courses: [
      { label: "Antipasti", items: ["Insalata di mare", "Tris di fumé", "Baccalà fritto", "Zuppa di cozze", "Ostrica"] },
      { label: "Primi", items: ["Risotto con gambero rosso e finocchietto", "Calamarata ai frutti di mare"] },
      { label: "Secondo", items: ["Frittura di calamari e gambero rosso"] },
      { label: "Dolci", items: ["Tiramisù", "Panettone, pandoro e cassata siciliana"] },
    ],
    drinks: "Bollicine per tutti, acqua e Coca-Cola incluse",
    price: "60 €",
    priceNote: "a persona",
    times: ["20:00", "20:30", "21:00"],
    from: "2026-12-09T00:00:00+01:00",
    until: "2027-01-01T00:00:00+01:00",
  },
];

/** Le anime del locale, mostrate nella sezione menu/highlights. Basate sul menu digitale GO!Food reale. */
export const highlights = [
  {
    name: "Crudo & Mare",
    description:
      "Tartare di gambero, scampi e salmone, ostriche, gambero rosso di Mazara e il piatto crudité: il meglio del pescato, servito crudo e freschissimo.",
  },
  {
    name: "Pizzeria",
    description:
      "Pizze classiche e proposte della casa, cotte al momento: la base di sempre, per chi cerca la pizza vera davanti al mare.",
  },
  {
    name: "Apericena",
    description:
      "Formula apericena pesce, carne e salumi: taglieri e portate pensate per la tavolata, dall'aperitivo fino a cena.",
  },
  {
    name: "Cocktail & Tramonto",
    description:
      "Cocktail bar con vista sul tramonto di Barcarello: il momento migliore della giornata, in un bicchiere.",
  },
];

/** Estratti brevi da recensioni Google pubbliche, con attribuzione. */
export const reviews = [
  {
    text: "Pizza davvero ottima, impasto leggero e ingredienti di qualità.",
    author: "Maurizio T.",
    source: "Google",
  },
  {
    text: "Esperienza super positiva, ottimo cibo, personale cordiale e professionale.",
    author: "Matteo M.",
    source: "Google",
  },
  {
    text: "La pizza è leggera, ben lievitata e con ingredienti di altissima qualità.",
    author: "Recensione Google",
    source: "Google",
  },
];
