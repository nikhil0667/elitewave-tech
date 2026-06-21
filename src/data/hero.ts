export interface TrustIndicator {
  id: string;
  text: string;
  desc: string;
}

export interface FloatingBadge {
  id: string;
  title: string;
  desc: string;
  iconName: string;
}

export const HERO_DATA = {
  badgeText: "Next-Gen Software Development Studio",
  titlePart1: "Custom Software, Websites & Mobile Apps That ",
  titleGradient: "Drive Business Growth",
  subtitle: "EliteWave Tech helps startups and businesses build modern websites, scalable applications, ERP systems, and custom digital solutions. Engineered with top tech for performance, speed, and design beauty.",
  ctaPrimary: "Get Free Quote",
  ctaSecondary: "View Portfolio",
  trustIndicators: [
    { id: "resp", text: "Responsive Design", desc: "Pixel-perfect on all screen sizes" },
    { id: "seo", text: "SEO Optimized", desc: "Top search ranking engineering" },
    { id: "fast", text: "Fast Delivery", desc: "Agile, reliable sprint timelines" },
    { id: "supp", text: "Ongoing Support", desc: "Continuous SLA maintenance care" },
  ] as TrustIndicator[],
  floatingBadges: [
    {
      id: "tablet",
      title: "Tablet Optimized",
      desc: "Standard 768px grids ready",
      iconName: "Tablet"
    },
    {
      id: "mobile",
      title: "Mobile Native App",
      desc: "60 FPS highly fluid rendering",
      iconName: "Smartphone"
    }
  ] as FloatingBadge[]
};
