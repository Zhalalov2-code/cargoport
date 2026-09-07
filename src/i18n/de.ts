import type { Dictionary } from "./types";

const dict: Dictionary = {
  meta: {
    title: "CargoPort — Frachttransport von jeder Stadt Europas in die ganze Welt",
    description:
      "CargoPort ist ein Logistikunternehmen mit Sitz in Vilnius. Wir holen Ihre Fracht von jeder Adresse in Europa ab und liefern sie per See- oder Luftfracht in jede Stadt der Welt. Zollabwicklung und Door-to-Door-Lieferung inklusive.",
    keywords: [
      "Frachtlogistik Vilnius",
      "Spedition Litauen",
      "Seefracht Europa",
      "Luftfracht Versand",
      "Door-to-Door Frachtlieferung",
      "Zollabfertigung Litauen",
      "internationaler Spediteur",
      "MB Cargoport",
    ],
  },
  nav: {
    links: [
      { label: "Leistungen", href: "#services" },
      { label: "Ziele", href: "#globe" },
      { label: "Fuhrpark", href: "#slides" },
      { label: "Ablauf", href: "#process" },
      { label: "Kontakt", href: "#contact" },
    ],
    cta: "Fracht anfragen",
    menuLabel: "Menü",
  },
  marquee: {
    caption: "Partner an den größten Häfen und Flughäfen Europas",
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
  philosophy: {
    eyebrow: "Unsere Philosophie",
    title: "Gute Logistik ist unsichtbar — ",
    titleAccent: "sie funktioniert einfach",
    paragraph:
      "Das ist unsere Mission: Wir behandeln jede Sendung wie unsere eigene — ohne endloses Hin und Her, ohne Kleingedrucktes, ohne Überraschungen bei der Ankunft. CargoPort baut auf drei Prinzipien auf, denen wir uns jeden Tag verpflichten.",
    pillars: [
      {
        title: "FAST",
        desc: "Wir wählen die schnellste sinnvolle Route — per See oder Luft — und nennen Ihnen Termine, auf die Sie sich wirklich verlassen können.",
      },
      {
        title: "SAFE",
        desc: "Versichert, lückenlos dokumentiert und in Echtzeit nachverfolgbar — Ihre Fracht ist vom ersten bis zum letzten Kilometer abgesichert.",
      },
      {
        title: "WORLDWIDE",
        desc: "Von Vilnius aus erreichen wir praktisch jeden großen Hafen und Flughafen der Welt — ohne unnötige Zwischenhändler.",
      },
    ],
  },
  services: {
    eyebrow: "Frachtleistungen",
    title: "Wie es reist — ",
    titleAccent: "entscheiden wir",
    subtitle:
      "Sie nennen uns zwei Adressen — Abholung und Lieferung. Wir wählen die Route per See oder Luft und kümmern uns um alles Weitere: von der Abholung bis zu den Zolldokumenten.",
    items: [
      {
        title: "Seefracht",
        desc: "Kosteneffizient für große, schwere Sendungen: Wir konsolidieren Ihre Fracht über unser Partnernetzwerk an den großen europäischen Häfen und verschicken sie per Container in jeden Winkel der Welt.",
        tag: "FCL / LCL",
        features: [
          "Partnernetzwerk an Europas großen Häfen",
          "Sammel- oder Vollcontainer",
          "Günstiger als Luftfracht bei großen Volumen",
        ],
      },
      {
        title: "Luftfracht",
        desc: "Wenn es auf Geschwindigkeit ankommt — wir bringen Ihre Fracht in die Luft und liefern sie über europäische Drehkreuze innerhalb weniger Tage.",
        tag: "2–5 Tage",
        features: [
          "Priorität an Drehkreuz-Flughäfen",
          "Dringende und empfindliche Fracht",
          "Der schnellste Weg überallhin",
        ],
      },
      {
        title: "Abholung & Lieferung „Door to Door“",
        desc: "Nennen Sie uns einfach die Adresse von Absender und Empfänger — wir holen die Fracht selbst ab und bringen sie genau dorthin, wo sie hin muss.",
        tag: "Door-to-Door",
        features: [
          "Abholung von jeder Adresse in Europa",
          "Lieferung direkt an den Empfänger",
          "Ein Ansprechpartner für die gesamte Route",
        ],
      },
    ],
  },
  globe: {
    eyebrow: "Liefernetzwerk",
    title: "Von Vilnius aus — ",
    titleAccent: "in jeden Winkel der Welt",
    paragraph:
      "Drehen Sie den Globus — und sehen Sie, wie CargoPort Fracht von jeder Stadt Europas in die ganze Welt leitet. Jeder leuchtende Punkt ist ein Hafen, ein Flughafen oder eine Adresse, an die wir bereits Fracht geliefert haben.",
    points: [
      "Hauptsitz in Vilnius — wir holen Fracht aus jeder Stadt Europas ab",
      "Schwerpunkt Europa, aber wir holen Fracht überall auf der Welt ab",
      "24/7-Disposition auf Litauisch, Englisch und Russisch",
    ],
    stats: [
      { value: "Europa", label: "unser Hauptfokus bei der Abholung" },
      { value: "24/7", label: "für Sie immer erreichbar" },
    ],
  },
  slides: {
    eyebrow: "So reist Ihre Fracht",
    title: "Transport, der ",
    titleAccent: "nie stillsteht",
    items: [
      {
        tag: "Seefracht",
        title: "Container von Europas Häfen in die ganze Welt",
        desc: "Kosteneffizient für große Sendungen: Wir konsolidieren Fracht im Hafen und verschicken sie per Container auf jeden Kontinent.",
      },
      {
        tag: "Luftfracht",
        title: "Frachtflüge in jeden Winkel der Welt",
        desc: "Wenn es auf Tage statt Wochen ankommt — wir bringen Ihre Fracht über europäische Drehkreuze in die Luft.",
      },
      {
        tag: "Abholung",
        title: "Wir holen vor Ort ab — Lager oder Privathaushalt",
        desc: "Unsere Fahrer-Partner sind 24/7 verfügbar und holen die Fracht dort ab, wo es Ihnen passt.",
      },
    ],
    prevLabel: "Zurück",
    nextLabel: "Weiter",
    slideLabel: "Folie {n}",
  },
  process: {
    eyebrow: "So bestellen Sie",
    title: "Nur vier Schritte ",
    titleAccent: "von Adresse zu Adresse",
    steps: [
      {
        n: "01",
        title: "Zwei Adressen und eine Anfrage",
        desc: "Sagen Sie uns einfach: wo die Fracht abgeholt und wo sie geliefert werden soll. Kosten und Zeitrahmen berechnen wir innerhalb weniger Minuten.",
      },
      {
        n: "02",
        title: "Wir planen die Route",
        desc: "Wir entscheiden, was kosteneffizienter ist — per See oder Luft —, unter Berücksichtigung von Zeit, Budget und Zollanforderungen.",
      },
      {
        n: "03",
        title: "Wir holen die Fracht ab",
        desc: "Unser Fahrer oder Partner holt die Fracht direkt an der von Ihnen genannten Adresse ab — Lager, Geschäft oder Privathaushalt.",
      },
      {
        n: "04",
        title: "Wir liefern an den Empfänger",
        desc: "Wir kümmern uns um Papiere, Versicherung und Zoll und liefern die Fracht genau an die von Ihnen angegebene Adresse.",
      },
    ],
  },
  contacts: {
    eyebrow: "Kontakt",
    title: "Erreichbar von Vilnius aus — ",
    titleAccent: "schreiben oder anrufen",
    paragraph:
      "Wir antworten innerhalb eines Werktags und berechnen die Route für Ihre Fracht — per Telefon, E-Mail oder Messenger.",
    details: [
      { label: "Adresse", value: "Kauno g. 32B-48, LT-03202 Vilnius" },
      { label: "Telefon", value: "+49 (0) 170 11 02 651" },
      { label: "E-Mail", value: "info@cargo-port.net" },
      { label: "Geschäftszeiten", value: "Mo–Fr 9:00–18:00 Uhr (EET)" },
    ],
    form: {
      name: "Ihr Name",
      company: "Firmenname (optional)",
      email: "Ihre E-Mail",
      message: "Von wo nach wo? Beschreiben Sie Ihre Fracht.",
      submit: "Nachricht senden",
      sending: "Wird gesendet…",
      success: "Danke! Ihre Nachricht wurde gesendet — wir melden uns innerhalb eines Werktags.",
      error: "Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut oder schreiben Sie uns direkt eine E-Mail.",
      disclaimer:
        "Mit dem Absenden dieses Formulars stimmen Sie der Verarbeitung Ihrer Daten zu, damit wir Sie bezüglich Ihrer Sendung kontaktieren können.",
    },
  },
  footer: {
    tagline:
      "Frachtlogistikunternehmen mit Sitz in Vilnius. Wir holen Ihre Fracht von jeder Adresse in Europa ab und liefern sie per See- oder Luftfracht in die ganze Welt.",
    servicesTitle: "Leistungen",
    services: ["Seefracht", "Luftfracht", "Abholung vor Ort"],
    navTitle: "Navigation",
    nav: [
      { label: "Leistungen", href: "#services" },
      { label: "Ziele", href: "#globe" },
      { label: "Fuhrpark", href: "#slides" },
      { label: "Ablauf", href: "#process" },
    ],
    legalTitle: "Rechtliches",
    legal: [
      { label: "Impressum", href: "/impressum" },
      { label: "Datenschutz", href: "/datenschutz" },
      { label: "Kontakt", href: "#contact" },
    ],
    copyright: "© 2026 CargoPort. Vilnius, Litauen. Alle Rechte vorbehalten.",
    cookieSettings: "Cookie-Einstellungen",
  },
  cookie: {
    message:
      "Wir verwenden Cookies, um diese Website bereitzustellen und zu verbessern. Notwendige Cookies sind immer aktiv; optionale Cookies nur mit Ihrer Zustimmung.",
    acceptAll: "Alle akzeptieren",
    reject: "Nur notwendige",
    settings: "Einstellungen",
    privacyLink: "Datenschutzerklärung",
  },
  legalPages: {
    backHome: "← Zurück zur Startseite",
    impressum: {
      title: "Impressum",
      sections: [
        {
          heading: "Angaben zum Unternehmen",
          body: [
            "MB Cargoport",
            "Kauno g. 32B-48",
            "LT-03202 Vilnius, Litauen",
          ],
        },
        {
          heading: "Vertreten durch",
          body: ["Pavel Kinsfator"],
        },
        {
          heading: "Kontakt",
          body: ["Mobil: +49 (0) 170 11 02 651", "E-Mail: info@cargo-port.net"],
        },
        {
          heading: "Verantwortlich für den Inhalt",
          body: ["Pavel Kinsfator, Kauno g. 32B-48, LT-03202 Vilnius, Litauen"],
        },
        {
          heading: "EU-Streitschlichtung",
          body: [
            "Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: https://ec.europa.eu/consumers/odr/. Unsere E-Mail-Adresse finden Sie oben.",
            "Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.",
          ],
        },
        {
          heading: "Haftung für Inhalte",
          body: [
            "Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Wir sind jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.",
          ],
        },
        {
          heading: "Haftung für Links",
          body: [
            "Unsere Seite kann Links zu externen Websites Dritter enthalten, auf deren Inhalte wir keinen Einfluss haben. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber verantwortlich.",
          ],
        },
        {
          heading: "Hinweise zu Bild- und Videomaterial",
          body: [
            "Das im Kopfbereich eingebundene Hintergrundvideo sowie einzelne grafische Darstellungen auf dieser Website dienen als symbolische Illustrationen und wurden teilweise mithilfe künstlicher Intelligenz (KI) oder lizenzierter Medien erstellt. Sie stellen keine tatsächliche Abbildung unserer Betriebsstätte, spezifischer Fahrzeuge oder realer Transportvorgänge dar.",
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
            "MB Cargoport, Kauno g. 32B-48, LT-03202 Vilnius, Litauen",
            "E-Mail: info@cargo-port.net · Mobil: +49 (0) 170 11 02 651",
          ],
        },
        {
          heading: "2. Allgemeine Hinweise zur Datenverarbeitung",
          body: [
            "Wir verarbeiten personenbezogene Daten unserer Nutzer nur, soweit dies zur Bereitstellung einer funktionsfähigen Website sowie unserer Inhalte und Leistungen erforderlich ist.",
            "Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 DSGVO (EU 2016/679) — insbesondere zur Erfüllung eines Vertrags oder vorvertraglicher Maßnahmen (Buchstabe b) oder auf Grundlage Ihrer Einwilligung (Buchstabe a).",
          ],
        },
        {
          heading: "3. Ihre Rechte",
          body: [
            "Sie haben jederzeit das Recht, Auskunft über Ihre bei uns gespeicherten personenbezogenen Daten, deren Herkunft und Empfänger sowie den Zweck der Verarbeitung zu erhalten.",
            "Ihnen steht außerdem ein Recht auf Berichtigung, Einschränkung, Löschung, Datenübertragbarkeit sowie ein Widerspruchsrecht gegen die Verarbeitung Ihrer Daten zu.",
            "Ferner haben Sie das Recht, sich bei einer Datenschutz-Aufsichtsbehörde über die Verarbeitung Ihrer personenbezogenen Daten durch uns zu beschweren.",
          ],
        },
        {
          heading: "4. Beim Besuch der Website erhobene Daten",
          body: [
            "Beim Aufruf dieser Website erhebt unser Hosting-Anbieter automatisch Informationen in sogenannten Server-Logfiles, die Ihr Browser übermittelt (z. B. IP-Adresse, Datum und Uhrzeit der Anfrage, Browsertyp, verwendetes Betriebssystem).",
            "Diese Daten lassen sich nicht bestimmten Personen zuordnen und werden ausschließlich zur Sicherstellung eines störungsfreien Betriebs der Website sowie zur Verbesserung unseres Angebots genutzt.",
          ],
        },
        {
          heading: "5. Cookies und lokaler Speicher",
          body: [
            "Diese Website verwendet keine Cookies zu Tracking- oder Marketingzwecken. Ihre Auswahl im Cookie-Banner wird technisch im Local Storage Ihres Browsers gespeichert, damit der Hinweis nicht bei jedem Besuch erneut erscheint.",
            "Sollten künftig Analyse- oder Marketing-Cookies eingeführt werden, geschieht dies nur mit Ihrer vorherigen Einwilligung über den Cookie-Banner; diese Datenschutzerklärung wird entsprechend aktualisiert.",
          ],
        },
        {
          heading: "6. Kontaktformular",
          body: [
            "Wenn Sie uns über das Kontaktformular Anfragen zukommen lassen, werden Ihre dort angegebenen Daten, einschließlich der Kontaktdaten, bei uns gespeichert, um Ihre Anfrage zu bearbeiten und für den Fall von Anschlussfragen.",
            "Diese Daten geben wir nicht ohne Ihre Einwilligung weiter. Die Verarbeitung der in das Kontaktformular eingegebenen Daten erfolgt auf Grundlage Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO).",
          ],
        },
        {
          heading: "7. Web Fonts",
          body: [
            "Diese Website verwendet Web Fonts für eine einheitliche Darstellung von Schriftarten. Die verwendeten Schriftarten werden selbst gehostet und beim Build eingebunden — beim Aufruf der Seite findet keine Verbindung zu Servern eines Schriftartenanbieters statt.",
          ],
        },
        {
          heading: "8. SSL-/TLS-Verschlüsselung",
          body: [
            "Aus Sicherheitsgründen nutzt diese Seite eine SSL-/TLS-Verschlüsselung, um die Übertragung vertraulicher Inhalte, wie zum Beispiel Anfragen, die Sie uns senden, zu schützen.",
          ],
        },
        {
          heading: "9. Änderungen dieser Datenschutzerklärung",
          body: [
            "Wir behalten uns vor, diese Datenschutzerklärung anzupassen, damit sie stets den aktuellen rechtlichen Anforderungen entspricht, oder um Änderungen unserer Leistungen widerzuspiegeln.",
          ],
        },
        {
          heading: "Hinweis",
          body: [
            "Dies ist eine allgemeine Vorlage und ersetzt keine individuelle Rechtsberatung. Bitte lassen Sie diese Seite vor der Veröffentlichung von einem Anwalt oder Datenschutzbeauftragten prüfen und alle mit [BITTE AUSFÜLLEN] gekennzeichneten Felder vervollständigen.",
          ],
        },
      ],
    },
  },
};

export default dict;
