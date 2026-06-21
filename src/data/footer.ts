export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterSocial {
  name: string;
  url: string;
  iconName: string;
  hoverBgClass: string;
}

export const FOOTER_DATA = {
  cta: {
    title: "Ready to transform your business digitally?",
    subtitle: "Get in touch with EliteWave Tech today and receive a calculated engineered specification.",
    btnText: "Contact EliteWave Tech Today",
    btnHref: "#contact"
  },
  brand: {
    logoText: "EW",
    title: "EliteWave Tech",
    subtitle: "Software Agency",
    description: "Bespoke developer agency constructing responsive corporate web terminals, secure ERP databases, token-validated REST APIs, and native Flutter mobile applications."
  },
  socials: [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/nikhil-khambhayta-9441ew",
      iconName: "Linkedin",
      hoverBgClass: "hover:bg-blue-600 hover:text-white"
    },
    {
      name: "Instagram",
      url: "https://instagram.com",
      iconName: "Instagram",
      hoverBgClass: "hover:bg-pink-600 hover:text-white"
    },
    {
      name: "GitHub",
      url: "https://github.com",
      iconName: "Github",
      hoverBgClass: "hover:bg-gray-100 hover:text-gray-900 dark:hover:bg-white dark:hover:text-slate-900"
    }
  ] as FooterSocial[],
  quickLinks: [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Pricing Plans", href: "#pricing" },
    { label: "About EliteWave", href: "#about" },
    { label: "Contact Studio", href: "#contact" }
  ] as FooterLink[],
  servicesLinks: [
    { label: "Website Development", href: "#services" },
    { label: "Mobile Application Design", href: "#services" },
    { label: "ERP Database Systems", href: "#services" },
    { label: "REST API Gateways", href: "#services" }
  ] as FooterLink[],
  bottom: {
    copyright: "© 2026 EliteWave Tech. All rights reserved. Authorised operations in Mumbai/Pune hubs.",
    scrollTopText: "Scroll to Top"
  }
};
