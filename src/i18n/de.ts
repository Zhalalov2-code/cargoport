import type { Dictionary } from "./types";

const dict: Dictionary = {
  meta: {
    title: "CargoPort — Cargo aus Hamburg in die ganze Welt",
    description:
      "CargoPort ist ein Cargo-Unternehmen mit Sitz in Hamburg. Wir holen Ihre Fracht von jeder Adresse ab und liefern sie per See- oder Luftfracht in ganz Europa und weltweit. Zollabwicklung und Door-to-Door-Lieferung inklusive.",
  },
  nav: {
    links: [
      { label: "Leistungen", href: "#services" },
      { label: "Ziele", href: "#globe" },
      { label: "Flotte", href: "#slides" },
      { label: "Ablauf", href: "#process" },
      { label: "Kontakt", href: "#contact" },
    ],
    cta: "Cargo anfragen",
    menuLabel: "Menü",
  },
  hero: {
    badge: "Cargo aus Hamburg — wir holen ab und liefern weltweit",
    headlines: [
      { lead: "Nennen Sie die Adresse — ", accent: "wir sind schon unterwegs" },
      { lead: "Per Seefracht aus Hamburg — ", accent: "in die ganze Welt" },
      { lead: "Luftfracht in 2–5 Tagen — ", accent: "wohin auch immer" },
      { lead: "Wir holen ab — ", accent: "ob Lager oder Privathaus" },
    ],
    paragraph:
      "CargoPort ist ein Cargo-Unternehmen mit Sitz in Hamburg. Wir holen Ihre Fracht von jeder Adresse in Europa und weltweit ab, übernehmen die Dokumente und liefern zuverlässig an die Zieladresse — per Seefracht oder Luftfracht, ohne unnötige Rückfragen und versteckte Kosten.",
    ctaPrimary: "Abholung beauftragen",
    ctaSecondary: "Netzwerk ansehen →",
    stats: [
      { value: "Hamburg", label: "unser Standort in Deutschland" },
      { value: "2 Wege", label: "See und Luft — in die ganze Welt" },
      { value: "24/7", label: "erreichbar, Ihre Fracht im Blick" },
    ],
  },
  marquee: {
    caption: "Partner im Hamburger Hafen und führende Fluggesellschaften Europas",
    partners: [
      "AeroFreight",
      "OceanLine",
      "TransGlobal",
      "PolarCargo",
      "NovaPort",
      "SkyBridge",
      "TerraHaul",
      "OrbitLogix",
    ],
  },
  services: {
    eyebrow: "Cargo-Leistungen",
    title: "Wie transportiert wird — ",
    titleAccent: "entscheiden wir",
    subtitle:
      "Sie nennen zwei Adressen — Abholung und Zustellung. Wir wählen die Route über See oder Luft und übernehmen den Rest: von der Abholung bis zu den Zolldokumenten.",
    items: [
      {
        title: "Seefracht",
        desc: "Günstig für große und schwere Sendungen: Wir bündeln Ihre Fracht im Hamburger Hafen und verschicken sie per Container in die ganze Welt.",
        tag: "FCL / LCL",
        features: [
          "Eigenes Lager im Hamburger Hafen",
          "Sammel- oder Komplettcontainer",
          "Günstiger als Luftfracht bei großen Mengen",
        ],
      },
      {
        title: "Luftfracht",
        desc: "Wenn Geschwindigkeit zählt — wir bringen Ihre Fracht in die Luft und liefern über europäische Drehkreuze in wenigen Tagen.",
        tag: "2–5 Tage",
        features: [
          "Priorität an Drehkreuz-Flughäfen",
          "Eilige und empfindliche Fracht",
          "Der schnellste Weg weltweit",
        ],
      },
      {
        title: "Abholung & Zustellung „Tür zu Tür“",
        desc: "Nennen Sie einfach die Adresse von Absender und Empfänger — wir holen die Fracht selbst ab und bringen sie genau dorthin, wo sie hin soll.",
        tag: "Tür-zu-Tür",
        features: [
          "Abholung von jeder Adresse",
          "Lieferung direkt zum Empfänger",
          "Ein Ansprechpartner für die gesamte Route",
        ],
      },
    ],
  },
  globe: {
    eyebrow: "Liefergebiete",
    title: "Von Hamburg — ",
    titleAccent: "auf die ganze Welt",
    paragraph:
      "Drehen Sie den Globus — und sehen Sie, wie CargoPort Fracht von Hamburg aus in die ganze Welt lenkt. Jeder leuchtende Punkt ist ein Hafen, ein Flughafen oder eine Adresse, an die wir bereits Cargo geliefert haben.",
    points: [
      "Standort Hamburg — das Tor Europas für See- und Luftfracht",
      "Schwerpunkt Europa — aber wir holen Fracht überall auf der Welt ab",
      "Disposition rund um die Uhr auf Deutsch, Englisch und Russisch",
    ],
    stats: [
      { value: "Europa", label: "Schwerpunkt unserer Lieferungen" },
      { value: "24/7", label: "immer erreichbar für Sie" },
    ],
  },
  slides: {
    eyebrow: "So reist Ihre Fracht",
    title: "Transport, der ",
    titleAccent: "niemals stillsteht",
    items: [
      {
        tag: "Seefracht",
        title: "Container aus dem Hamburger Hafen in die ganze Welt",
        desc: "Günstig für große Sendungen: Wir bündeln die Fracht im Hafen und verschicken sie per Container auf jeden Kontinent.",
      },
      {
        tag: "Luftfracht",
        title: "Frachtflüge in jede Richtung der Welt",
        desc: "Wenn es um Tage statt Wochen geht — bringen wir Ihre Fracht über europäische Drehkreuze in die Luft.",
      },
      {
        tag: "Abholung",
        title: "Abholung direkt vor Ort — Lager oder Privathaus",
        desc: "Unsere Fahrer-Partner sind rund um die Uhr erreichbar und holen die Fracht dort ab, wo es Ihnen passt.",
      },
    ],
    prevLabel: "Zurück",
    nextLabel: "Weiter",
    slideLabel: "Folie {n}",
  },
  process: {
    eyebrow: "So funktioniert's",
    title: "Nur vier Schritte ",
    titleAccent: "von Adresse zu Adresse",
    steps: [
      {
        n: "01",
        title: "Zwei Adressen und Anfrage",
        desc: "Schreiben Sie uns einfach: woher die Fracht abgeholt und wohin sie geliefert werden soll. Wir berechnen Preis und Laufzeit innerhalb weniger Minuten.",
      },
      {
        n: "02",
        title: "Wir wählen die Route",
        desc: "Wir entscheiden, was günstiger ist — per Seefracht über Hamburg oder per Flugzeug —, unter Berücksichtigung von Zeit, Budget und Zollanforderungen.",
      },
      {
        n: "03",
        title: "Wir holen die Fracht ab",
        desc: "Unser Fahrer oder Partner holt die Fracht direkt an der angegebenen Adresse ab — Lager, Geschäft oder Privathaus.",
      },
      {
        n: "04",
        title: "Wir liefern zum Empfänger",
        desc: "Wir übernehmen Dokumente, Versicherung und Zoll und liefern die Fracht genau an die von Ihnen genannte Adresse.",
      },
    ],
  },
  contacts: {
    eyebrow: "Kontakt",
    title: "Erreichbar aus Hamburg — ",
    titleAccent: "schreiben oder anrufen",
    paragraph:
      "Wir antworten innerhalb eines Werktages und berechnen die Route für Ihre Fracht — per Telefon, E-Mail oder Messenger.",
    details: [
      { label: "Adresse", value: "Hamburg, Musterstraße 1, 20095" },
      { label: "Telefon", value: "+49 40 000 00 00" },
      { label: "E-Mail", value: "info@cargoport.de" },
      { label: "Öffnungszeiten", value: "Mo–Fr 9:00–18:00 Uhr (MEZ) · Disposition 24/7" },
    ],
    messengersLabel: "Messenger",
    messengers: [
      { label: "WhatsApp", href: "https://wa.me/49151000000" },
      { label: "Telegram", href: "https://t.me/cargoport" },
    ],
    form: {
      name: "Ihr Name",
      email: "Ihre E-Mail",
      message: "Woher und wohin? Beschreiben Sie Ihre Fracht.",
      submit: "Nachricht senden",
      disclaimer:
        "Mit dem Absenden des Formulars stimmen Sie der Verarbeitung Ihrer Daten zu, damit wir Sie bezüglich Ihrer Lieferung kontaktieren können.",
    },
  },
  footer: {
    tagline:
      "Cargo-Unternehmen aus Hamburg. Wir holen Ihre Fracht von jeder Adresse ab und liefern sie per See- oder Luftfracht in die ganze Welt.",
    servicesTitle: "Leistungen",
    services: ["Seefracht", "Luftfracht", "Abholung vor Ort"],
    navTitle: "Navigation",
    nav: [
      { label: "Leistungen", href: "#services" },
      { label: "Ziele", href: "#globe" },
      { label: "Flotte", href: "#slides" },
      { label: "Ablauf", href: "#process" },
    ],
    legalTitle: "Rechtliches",
    legal: [
      { label: "Impressum", href: "/impressum" },
      { label: "Datenschutz", href: "/datenschutz" },
      { label: "Kontakt", href: "#contact" },
    ],
    copyright: "© 2026 CargoPort. Hamburg, Deutschland. Alle Rechte vorbehalten.",
    cookieSettings: "Cookie-Einstellungen",
  },
  cookie: {
    message:
      "Wir verwenden Cookies, um diese Website bereitzustellen und zu verbessern. Technisch notwendige Cookies sind immer aktiv; optionale Cookies nur mit Ihrer Zustimmung.",
    acceptAll: "Alle akzeptieren",
    reject: "Nur notwendige",
    settings: "Einstellungen",
    privacyLink: "Datenschutz",
  },
  legalPages: {
    backHome: "← Zurück zur Startseite",
    impressum: {
      title: "Impressum",
      sections: [
        {
          heading: "Angaben gemäß § 5 TMG",
          body: [
            "[BITTE AUSFÜLLEN: Vollständiger Firmenname, z. B. CargoPort GmbH]",
            "[BITTE AUSFÜLLEN: Straße und Hausnummer]",
            "Hamburg, Musterstraße 1, 20095, Deutschland",
          ],
        },
        {
          heading: "Vertreten durch",
          body: ["[BITTE AUSFÜLLEN: Name des Geschäftsführers / der Geschäftsführerin]"],
        },
        {
          heading: "Kontakt",
          body: [
            "Telefon: +49 40 000 00 00",
            "E-Mail: info@cargoport.de",
          ],
        },
        {
          heading: "Registereintrag",
          body: [
            "Eintragung im Handelsregister.",
            "Registergericht: [BITTE AUSFÜLLEN]",
            "Registernummer: [BITTE AUSFÜLLEN, z. B. HRB 000000]",
          ],
        },
        {
          heading: "Umsatzsteuer-ID",
          body: [
            "Umsatzsteuer-Identifikationsnummer gemäß §27a Umsatzsteuergesetz: [BITTE AUSFÜLLEN, z. B. DE000000000]",
          ],
        },
        {
          heading: "Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV",
          body: ["[BITTE AUSFÜLLEN: Name und Anschrift wie oben]"],
        },
        {
          heading: "EU-Streitschlichtung",
          body: [
            "Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: https://ec.europa.eu/consumers/odr/. Unsere E-Mail-Adresse finden Sie oben im Impressum.",
            "Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.",
          ],
        },
        {
          heading: "Haftung für Inhalte",
          body: [
            "Als Diensteanbieter sind wir gemäß § 7 Abs. 1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.",
          ],
        },
        {
          heading: "Haftung für Links",
          body: [
            "Unser Angebot enthält gegebenenfalls Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.",
          ],
        },
      ],
    },
    datenschutz: {
      title: "Datenschutzerklärung",
      sections: [
        {
          heading: "1. Verantwortlicher",
          body: [
            "Verantwortlich für die Datenverarbeitung auf dieser Website ist:",
            "[BITTE AUSFÜLLEN: Firmenname], Hamburg, Musterstraße 1, 20095, Deutschland",
            "E-Mail: info@cargoport.de · Telefon: +49 40 000 00 00",
          ],
        },
        {
          heading: "2. Allgemeines zur Datenverarbeitung",
          body: [
            "Wir verarbeiten personenbezogene Daten unserer Nutzer grundsätzlich nur, soweit dies zur Bereitstellung einer funktionsfähigen Website sowie unserer Inhalte und Leistungen erforderlich ist.",
            "Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 DSGVO — insbesondere zur Erfüllung vertraglicher bzw. vorvertraglicher Maßnahmen (lit. b) oder auf Basis Ihrer Einwilligung (lit. a).",
          ],
        },
        {
          heading: "3. Ihre Rechte",
          body: [
            "Sie haben jederzeit das Recht auf Auskunft über Ihre bei uns gespeicherten personenbezogenen Daten, deren Herkunft und Empfänger sowie den Zweck der Verarbeitung.",
            "Ihnen steht außerdem ein Recht auf Berichtigung, Sperrung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch gegen die Verarbeitung zu.",
            "Zudem haben Sie das Recht, sich bei einer Datenschutz-Aufsichtsbehörde über die Verarbeitung Ihrer personenbezogenen Daten zu beschweren.",
          ],
        },
        {
          heading: "4. Erhebung von Daten beim Besuch der Website",
          body: [
            "Beim Aufruf dieser Website erhebt unser Hosting-Anbieter automatisch Informationen in sogenannten Server-Logfiles, die Ihr Browser übermittelt (z. B. IP-Adresse, Datum und Uhrzeit der Anfrage, Browsertyp, verwendetes Betriebssystem).",
            "Diese Daten sind nicht bestimmten Personen zuordenbar und werden ausschließlich zur Sicherstellung eines störungsfreien Betriebs der Website sowie zur Verbesserung unseres Angebots ausgewertet.",
          ],
        },
        {
          heading: "5. Cookies und lokaler Speicher",
          body: [
            "Diese Website verwendet keine Cookies zu Tracking- oder Marketingzwecken. Ihre Entscheidung im Cookie-Banner wird technisch im lokalen Speicher (Local Storage) Ihres Browsers hinterlegt, damit der Hinweis nicht bei jedem Besuch erneut erscheint.",
            "Sollten künftig Analyse- oder Marketing-Cookies eingesetzt werden, erfolgt dies ausschließlich mit Ihrer vorherigen, im Cookie-Banner erteilten Einwilligung; diese Datenschutzerklärung wird in diesem Fall entsprechend aktualisiert.",
          ],
        },
        {
          heading: "6. Kontaktformular",
          body: [
            "Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert.",
            "Diese Daten geben wir nicht ohne Ihre Einwilligung weiter. Die Verarbeitung der in das Kontaktformular eingegebenen Daten erfolgt auf Grundlage Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO).",
          ],
        },
        {
          heading: "7. Schriftarten (Web Fonts)",
          body: [
            "Diese Website nutzt zur einheitlichen Darstellung von Schriftarten sogenannte Web Fonts. Die verwendeten Schriftarten werden beim Erstellen der Website lokal eingebunden (Self-Hosting) — es findet keine Verbindung zu Servern des Schriftartenanbieters beim Aufruf der Seite statt.",
          ],
        },
        {
          heading: "8. SSL-/TLS-Verschlüsselung",
          body: [
            "Diese Seite nutzt aus Sicherheitsgründen eine SSL-/TLS-Verschlüsselung zur Übertragung vertraulicher Inhalte, wie zum Beispiel Anfragen, die Sie an uns als Seitenbetreiber senden.",
          ],
        },
        {
          heading: "9. Änderung dieser Datenschutzerklärung",
          body: [
            "Wir behalten uns vor, diese Datenschutzerklärung anzupassen, damit sie stets den aktuellen rechtlichen Anforderungen entspricht oder um Änderungen unserer Leistungen umzusetzen.",
          ],
        },
        {
          heading: "Hinweis",
          body: [
            "Dies ist eine allgemeine Vorlage und ersetzt keine individuelle Rechtsberatung. Bitte lassen Sie diese Seite vor Veröffentlichung von einem Rechtsanwalt bzw. Datenschutzbeauftragten prüfen und ergänzen Sie die mit [BITTE AUSFÜLLEN] markierten Angaben.",
          ],
        },
      ],
    },
  },
};

export default dict;
