import type { Dictionary } from "./types";

const dict: Dictionary = {
  meta: {
    title: "CargoPort — Cargo from Any City in Europe to Anywhere in the World",
    description:
      "CargoPort is a cargo logistics company based in Vilnius. We pick up your freight from any address in Europe and deliver it by sea or air to any city in the world. Customs handling and door-to-door delivery included.",
    keywords: [
      "cargo logistics Vilnius",
      "freight forwarding Lithuania",
      "sea freight Europe",
      "air cargo shipping",
      "door-to-door cargo delivery",
      "customs clearance Lithuania",
      "international freight forwarder",
      "MB Cargoport",
    ],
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
  marquee: {
    caption: "Partners at major ports and airports across Europe",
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
    eyebrow: "Our Philosophy",
    title: "Good logistics is invisible — ",
    titleAccent: "it just works",
    paragraph:
      "That's our mission: we treat every shipment like it's our own — no endless back-and-forth, no fine print, no surprises on arrival. CargoPort is built on three principles we hold ourselves to, every single day.",
    pillars: [
      {
        title: "FAST",
        desc: "We choose the fastest route that makes sense — by sea or air — and give you timelines you can actually plan around.",
      },
      {
        title: "SAFE",
        desc: "Insured, fully documented, and trackable in real time — your cargo is covered from the first mile to the last.",
      },
      {
        title: "WORLDWIDE",
        desc: "From Vilnius, we reach virtually every major port and airport on the planet — no unnecessary middlemen along the way.",
      },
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
        desc: "Cost-effective for large, heavy shipments: we consolidate your cargo with our partner network at major European ports and ship it by container anywhere in the world.",
        tag: "FCL / LCL",
        features: [
          "Partner network at Europe's major ports",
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
          "Pickup from any address in Europe",
          "Delivery straight to the recipient",
          "One point of contact for the whole route",
        ],
      },
    ],
  },
  globe: {
    eyebrow: "Delivery Network",
    title: "From Vilnius — ",
    titleAccent: "to anywhere on the planet",
    paragraph:
      "Spin the globe — and see how CargoPort routes cargo from any city in Europe to anywhere in the world. Every glowing point is a port, an airport, or an address we've already delivered cargo to.",
    points: [
      "Headquartered in Vilnius — we collect cargo from any city in Europe",
      "Focused on Europe, but we'll pick up cargo anywhere in the world",
      "24/7 dispatch support in Lithuanian, English, and Russian",
    ],
    stats: [
      { value: "Europe", label: "our main pickup focus" },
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
        title: "Containers from Europe's ports to the world",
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
        desc: "We decide what's more cost-effective — by sea or by air — factoring in timing, budget, and customs requirements.",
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
    title: "Reachable from Vilnius — ",
    titleAccent: "write or call",
    paragraph:
      "We'll reply within one business day and calculate the route for your cargo — by phone, email, or messenger.",
    details: [
      { label: "Address", value: "Kauno g. 32B-48, LT-03202 Vilnius" },
      { label: "Phone", value: "+49 (0) 170 11 02 651" },
      { label: "Email", value: "info@cargo-port.net" },
      { label: "Business Hours", value: "Mon–Fri 9:00 AM–6:00 PM (EET)" },
    ],
    form: {
      name: "Your name",
      company: "Company name (optional)",
      email: "Your email",
      message: "From where to where? Describe your cargo.",
      submit: "Send message",
      sending: "Sending…",
      success: "Thanks! Your message has been sent — we'll get back to you within one business day.",
      error: "Something went wrong. Please try again or email us directly.",
      disclaimer:
        "By submitting this form, you consent to the processing of your data so we can contact you regarding your shipment.",
    },
  },
  footer: {
    tagline:
      "Cargo logistics company based in Vilnius. We pick up your freight from any address in Europe and deliver it by sea or air anywhere in the world.",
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
    copyright: "© 2026 CargoPort. Vilnius, Lithuania. All rights reserved.",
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
      title: "Legal Notice",
      sections: [
        {
          heading: "Company details",
          body: [
            "MB Cargoport",
            "Kauno g. 32B-48",
            "LT-03202 Vilnius, Lithuania",
          ],
        },
        {
          heading: "Represented by",
          body: ["Pavel Kinsfator"],
        },
        {
          heading: "Contact",
          body: ["Mobile: +49 (0) 170 11 02 651", "Email: info@cargo-port.net"],
        },
        {
          heading: "Responsible for content",
          body: ["Pavel Kinsfator, Kauno g. 32B-48, LT-03202 Vilnius, Lithuania"],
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
            "As a service provider, we are responsible for our own content on these pages in accordance with general law. However, we are not obliged to monitor transmitted or stored third-party information, nor to actively search for circumstances that indicate illegal activity.",
          ],
        },
        {
          heading: "Liability for links",
          body: [
            "Our site may contain links to external third-party websites over whose content we have no control. The respective provider or operator of the linked pages is always responsible for their content.",
          ],
        },
        {
          heading: "Notice on visual media and AI",
          body: [
            "The background video in the hero area and individual graphical assets on this website serve as symbolic illustrations and were partly created using artificial intelligence (AI) or licensed media. They do not constitute a literal depiction of our premises, specific fleet assets, or actual operations.",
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
            "MB Cargoport, Kauno g. 32B-48, LT-03202 Vilnius, Lithuania",
            "Email: info@cargo-port.net · Mobile: +49 (0) 170 11 02 651",
          ],
        },
        {
          heading: "2. General information on data processing",
          body: [
            "We process personal data of our users only to the extent necessary to provide a functioning website along with our content and services.",
            "Processing is based on Art. 6(1) of the GDPR (EU 2016/679) — in particular for the performance of a contract or pre-contractual measures (point b), or on the basis of your consent (point a).",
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
            "We do not share this data without your consent. Processing of data entered into the contact form is based on your consent (Art. 6(1)(a) GDPR).",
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
