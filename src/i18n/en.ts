import type { Dictionary } from "./types";

const dict: Dictionary = {
  meta: {
    title: "CargoPort — Cargo from Hamburg to Anywhere in the World",
    description:
      "CargoPort is a cargo company based in Hamburg. We pick up your freight from any address and deliver it by sea or air across Europe and worldwide. Customs handling and door-to-door delivery included.",
  },
  nav: {
    links: [
      { label: "Services", href: "#services" },
      { label: "Destinations", href: "#globe" },
      { label: "Fleet", href: "#slides" },
      { label: "Process", href: "#process" },
      { label: "Contact", href: "#contact" },
    ],
    cta: "Request Cargo",
    menuLabel: "Menu",
  },
  hero: {
    badge: "Cargo from Hamburg — we pick up and deliver anywhere",
    headlines: [
      { lead: "Name the address — ", accent: "we're already on our way" },
      { lead: "By sea from Hamburg — ", accent: "to anywhere in the world" },
      { lead: "Air cargo in 2–5 days — ", accent: "wherever you need" },
      { lead: "We'll pick it up — ", accent: "warehouse or private home" },
    ],
    paragraph:
      "CargoPort is a cargo company based in Hamburg. We pick up your freight from any address in Europe and worldwide, handle the paperwork, and deliver it reliably to the recipient's address — by sea or air, without unnecessary back-and-forth or hidden fees.",
    ctaPrimary: "Request pickup",
    ctaSecondary: "View network →",
    stats: [
      { value: "Hamburg", label: "our home base in Germany" },
      { value: "2 modes", label: "sea and air — to anywhere" },
      { value: "24/7", label: "reachable, your cargo tracked" },
    ],
  },
  marquee: {
    caption: "Partners at the Port of Hamburg and Europe's leading air carriers",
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
    eyebrow: "Cargo Services",
    title: "How it travels — ",
    titleAccent: "we decide",
    subtitle:
      "You give us two addresses — pickup and delivery. We choose the route by sea or air and handle everything else: from pickup to customs paperwork.",
    items: [
      {
        title: "Ocean Cargo",
        desc: "Cost-effective for large, heavy shipments: we consolidate your cargo at the Port of Hamburg and ship it by container anywhere in the world.",
        tag: "FCL / LCL",
        features: [
          "Our own warehouse at the Port of Hamburg",
          "Shared or full container",
          "Cheaper than air freight for large volumes",
        ],
      },
      {
        title: "Air Cargo",
        desc: "When speed matters — we get your cargo airborne and deliver it via European hubs within days.",
        tag: "2–5 days",
        features: [
          "Priority at hub airports",
          "Urgent and fragile cargo",
          "The fastest way anywhere",
        ],
      },
      {
        title: 'Pickup & Delivery "Door to Door"',
        desc: "Just give us the sender's and recipient's address — we'll pick up the cargo ourselves and bring it exactly where it needs to go.",
        tag: "Door-to-door",
        features: [
          "Pickup from any address",
          "Delivery straight to the recipient",
          "One point of contact for the whole route",
        ],
      },
    ],
  },
  globe: {
    eyebrow: "Delivery Network",
    title: "From Hamburg — ",
    titleAccent: "to anywhere on the planet",
    paragraph:
      "Spin the globe — and see how CargoPort routes cargo from Hamburg all over the world. Every glowing point is a port, an airport, or an address we've already delivered cargo to.",
    points: [
      "Based in Hamburg — Europe's gateway for sea and air cargo",
      "Focused on Europe, but we'll collect cargo anywhere in the world",
      "24/7 dispatch support in German, English, and Russian",
    ],
    stats: [
      { value: "Europe", label: "our main delivery focus" },
      { value: "24/7", label: "always reachable for you" },
    ],
  },
  slides: {
    eyebrow: "How Your Cargo Travels",
    title: "Transport that ",
    titleAccent: "never stands still",
    items: [
      {
        tag: "Ocean Cargo",
        title: "Containers from the Port of Hamburg to the world",
        desc: "Cost-effective for large shipments: we consolidate cargo at the port and ship it by container to any continent.",
      },
      {
        tag: "Air Cargo",
        title: "Cargo flights to anywhere in the world",
        desc: "When it comes down to days, not weeks — we get your cargo airborne via European hubs.",
      },
      {
        tag: "Pickup",
        title: "We pick up on-site — warehouse or private home",
        desc: "Our driver partners are available 24/7 and will collect the cargo wherever suits you.",
      },
    ],
    prevLabel: "Previous",
    nextLabel: "Next",
    slideLabel: "Slide {n}",
  },
  process: {
    eyebrow: "How to Order",
    title: "Just four steps ",
    titleAccent: "from address to address",
    steps: [
      {
        n: "01",
        title: "Two addresses and a request",
        desc: "Just tell us: where to pick up the cargo and where to deliver it. We'll calculate the cost and timeline within minutes.",
      },
      {
        n: "02",
        title: "We plan the route",
        desc: "We decide what's more cost-effective — by sea via Hamburg or by air — factoring in timing, budget, and customs requirements.",
      },
      {
        n: "03",
        title: "We collect the cargo",
        desc: "Our driver or partner picks up the cargo directly at the address you gave us — warehouse, shop, or private home.",
      },
      {
        n: "04",
        title: "We deliver to the recipient",
        desc: "We take care of paperwork, insurance, and customs, and deliver the cargo exactly to the address you specified.",
      },
    ],
  },
  contacts: {
    eyebrow: "Contact",
    title: "Reachable from Hamburg — ",
    titleAccent: "write or call",
    paragraph:
      "We'll reply within one business day and calculate the route for your cargo — by phone, email, or messenger.",
    details: [
      { label: "Address", value: "Hamburg, Musterstraße 1, 20095" },
      { label: "Phone", value: "+49 40 000 00 00" },
      { label: "Email", value: "info@cargoport.de" },
      { label: "Business Hours", value: "Mon–Fri 9:00 AM–6:00 PM (CET) · Dispatch 24/7" },
    ],
    messengersLabel: "Messengers",
    messengers: [
      { label: "WhatsApp", href: "https://wa.me/49151000000" },
      { label: "Telegram", href: "https://t.me/cargoport" },
    ],
    form: {
      name: "Your name",
      email: "Your email",
      message: "From where to where? Describe your cargo.",
      submit: "Send message",
      disclaimer:
        "By submitting this form, you consent to the processing of your data so we can contact you regarding your shipment.",
    },
  },
  footer: {
    tagline:
      "Cargo company based in Hamburg. We pick up your freight from any address and deliver it by sea or air anywhere in the world.",
    servicesTitle: "Services",
    services: ["Ocean Cargo", "Air Cargo", "Address Pickup"],
    navTitle: "Navigation",
    nav: [
      { label: "Services", href: "#services" },
      { label: "Destinations", href: "#globe" },
      { label: "Fleet", href: "#slides" },
      { label: "Process", href: "#process" },
    ],
    legalTitle: "Legal",
    legal: [
      { label: "Legal Notice", href: "/impressum" },
      { label: "Privacy Policy", href: "/datenschutz" },
      { label: "Contact", href: "#contact" },
    ],
    copyright: "© 2026 CargoPort. Hamburg, Germany. All rights reserved.",
    cookieSettings: "Cookie settings",
  },
  cookie: {
    message:
      "We use cookies to provide and improve this website. Essential cookies are always active; optional cookies only with your consent.",
    acceptAll: "Accept all",
    reject: "Essential only",
    settings: "Settings",
    privacyLink: "Privacy Policy",
  },
  legalPages: {
    backHome: "← Back to homepage",
    impressum: {
      title: "Legal Notice (Impressum)",
      sections: [
        {
          heading: "Information pursuant to § 5 TMG",
          body: [
            "[PLEASE FILL IN: Full legal company name, e.g. CargoPort GmbH]",
            "[PLEASE FILL IN: Street and house number]",
            "Hamburg, Musterstraße 1, 20095, Germany",
          ],
        },
        {
          heading: "Represented by",
          body: ["[PLEASE FILL IN: Name of managing director]"],
        },
        {
          heading: "Contact",
          body: ["Phone: +49 40 000 00 00", "Email: info@cargoport.de"],
        },
        {
          heading: "Commercial register",
          body: [
            "Entered in the commercial register.",
            "Register court: [PLEASE FILL IN]",
            "Register number: [PLEASE FILL IN, e.g. HRB 000000]",
          ],
        },
        {
          heading: "VAT ID",
          body: [
            "VAT identification number pursuant to §27a of the German VAT Act: [PLEASE FILL IN, e.g. DE000000000]",
          ],
        },
        {
          heading: "Responsible for content pursuant to § 55 (2) RStV",
          body: ["[PLEASE FILL IN: Name and address as above]"],
        },
        {
          heading: "EU dispute resolution",
          body: [
            "The European Commission provides a platform for online dispute resolution (ODR): https://ec.europa.eu/consumers/odr/. Our email address can be found above.",
            "We are not willing or obliged to participate in dispute resolution proceedings before a consumer arbitration board.",
          ],
        },
        {
          heading: "Liability for content",
          body: [
            "As a service provider, we are responsible for our own content on these pages in accordance with general law pursuant to § 7 (1) TMG. However, pursuant to §§ 8 to 10 TMG, we are not obliged to monitor transmitted or stored third-party information or to investigate circumstances that indicate illegal activity.",
          ],
        },
        {
          heading: "Liability for links",
          body: [
            "Our site may contain links to external third-party websites over whose content we have no control. The respective provider or operator of the linked pages is always responsible for their content.",
          ],
        },
      ],
    },
    datenschutz: {
      title: "Privacy Policy",
      sections: [
        {
          heading: "1. Data controller",
          body: [
            "The party responsible for data processing on this website is:",
            "[PLEASE FILL IN: Company name], Hamburg, Musterstraße 1, 20095, Germany",
            "Email: info@cargoport.de · Phone: +49 40 000 00 00",
          ],
        },
        {
          heading: "2. General information on data processing",
          body: [
            "We process personal data of our users only to the extent necessary to provide a functioning website along with our content and services.",
            "Processing is based on Art. 6 (1) GDPR — in particular for the performance of a contract or pre-contractual measures (lit. b), or on the basis of your consent (lit. a).",
          ],
        },
        {
          heading: "3. Your rights",
          body: [
            "You have the right at any time to request information about your personal data stored by us, its origin and recipients, and the purpose of processing.",
            "You also have the right to rectification, restriction, erasure, data portability, and to object to the processing of your data.",
            "You further have the right to lodge a complaint with a data protection supervisory authority regarding our processing of your personal data.",
          ],
        },
        {
          heading: "4. Data collected when visiting the website",
          body: [
            "When you access this website, our hosting provider automatically collects information in so-called server log files transmitted by your browser (e.g. IP address, date and time of the request, browser type, operating system used).",
            "This data cannot be attributed to specific individuals and is used exclusively to ensure smooth operation of the website and to improve our offering.",
          ],
        },
        {
          heading: "5. Cookies and local storage",
          body: [
            "This website does not use cookies for tracking or marketing purposes. Your choice in the cookie banner is stored technically in your browser's local storage so the notice does not reappear on every visit.",
            "Should analytics or marketing cookies be introduced in the future, this will only happen with your prior consent given via the cookie banner; this privacy policy will be updated accordingly.",
          ],
        },
        {
          heading: "6. Contact form",
          body: [
            "If you send us inquiries via the contact form, the information you provide, including the contact details given there, will be stored by us in order to process your request and in case of follow-up questions.",
            "We do not share this data without your consent. Processing of data entered into the contact form is based on your consent (Art. 6 (1)(a) GDPR).",
          ],
        },
        {
          heading: "7. Web fonts",
          body: [
            "This website uses web fonts for a consistent display of typefaces. The fonts used are self-hosted and bundled at build time — no connection to a font provider's servers is made when the page is loaded.",
          ],
        },
        {
          heading: "8. SSL/TLS encryption",
          body: [
            "For security reasons, this site uses SSL/TLS encryption to protect the transmission of confidential content, such as inquiries you send to us as the site operator.",
          ],
        },
        {
          heading: "9. Changes to this privacy policy",
          body: [
            "We reserve the right to amend this privacy policy to ensure it always complies with current legal requirements, or to reflect changes to our services.",
          ],
        },
        {
          heading: "Note",
          body: [
            "This is a general template and does not replace individual legal advice. Please have this page reviewed and completed by a lawyer or data protection officer before publishing, filling in all fields marked [PLEASE FILL IN].",
          ],
        },
      ],
    },
  },
};

export default dict;
