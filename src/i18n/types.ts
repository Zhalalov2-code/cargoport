export type NavLink = { label: string; href: string };
export type Stat = { value: string; label: string };
export type ServiceItem = {
  title: string;
  desc: string;
  tag: string;
  features: string[];
};
export type SlideItem = { tag: string; title: string; desc: string };
export type ProcessStep = { n: string; title: string; desc: string };
export type ContactDetail = { label: string; value: string };
export type Messenger = { label: string; href: string };
export type LegalSection = { heading: string; body: string[] };

export type Dictionary = {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    links: NavLink[];
    cta: string;
    menuLabel: string;
  };
  hero: {
    badge: string;
    headlines: { lead: string; accent: string }[];
    paragraph: string;
    ctaPrimary: string;
    ctaSecondary: string;
    stats: Stat[];
  };
  marquee: {
    caption: string;
    partners: string[];
  };
  services: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    items: ServiceItem[];
  };
  globe: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    paragraph: string;
    points: string[];
    stats: Stat[];
  };
  slides: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    items: SlideItem[];
    prevLabel: string;
    nextLabel: string;
    slideLabel: string; // шаблон, "{n}" заменяется на номер слайда
  };
  process: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    steps: ProcessStep[];
  };
  contacts: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    paragraph: string;
    details: ContactDetail[];
    messengersLabel: string;
    messengers: Messenger[];
    form: {
      name: string;
      email: string;
      message: string;
      submit: string;
      disclaimer: string;
    };
  };
  footer: {
    tagline: string;
    servicesTitle: string;
    services: string[];
    navTitle: string;
    nav: NavLink[];
    legalTitle: string;
    legal: NavLink[];
    copyright: string;
    cookieSettings: string;
  };
  cookie: {
    message: string;
    acceptAll: string;
    reject: string;
    settings: string;
    privacyLink: string;
  };
  legalPages: {
    impressum: {
      title: string;
      sections: LegalSection[];
    };
    datenschutz: {
      title: string;
      sections: LegalSection[];
    };
    backHome: string;
  };
};
