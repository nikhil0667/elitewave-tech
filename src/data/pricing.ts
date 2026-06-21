import { PricingPlan } from "../types";

export const PRICING_SECTION = {
  badge: "Transparent Tiers",
  title: "Fair Pricing Options Tailored to Your Growth",
  subtitle: "Choose a tier that matches your roadmap, or contact us directly for bespoke enterprise software estimations."
};

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter Website",
    price: "₹7,999",
    description: "Perfect for startups and local businesses wanting a high-converting, pristine web interface.",
    features: [
      "Custom responsive interface design",
      "Standard validation Contact form",
      "Core on-page SEO tagging setup",
      "1 Revision cycle",
      "Free 3-Month maintenance phase",
      "Domain and server deployment support"
    ],
    cta: "Get Started"
  },
  {
    id: "business",
    name: "Business Website",
    price: "₹19,999",
    isPopular: true,
    description: "Best for growing organizations demanding strong performance, search dominance, and design customization.",
    features: [
      "Fully bespoke professional corporate interface",
      "Intermediate SEO optimization setup",
      "Performance asset optimization & lazy loading",
      "3 Comprehensive revision cycles",
      "Interactive widgets & dynamic visual grids",
      "Free 6-Month maintenance phase",
      "WhatsApp & Social media custom integration"
    ],
    cta: "Select Most Popular"
  },
  {
    id: "custom",
    name: "Custom Software",
    price: "Custom Quote",
    description: "Heavy-duty enterprise-grade web apps, cross-platform Flutter mobile applications, and backend systems.",
    features: [
      "Tailor-made ERP & operations modules",
      "Bespoke Flutter native iOS & Android applications",
      "Dynamic REST API development & token gateways",
      "Workforce dynamic QR Attendance integration",
      "Infinite scalability cloud hosting clusters",
      "Dedicated account engineer & SLA support",
      "Permanent modular codebase ownership"
    ],
    cta: "Get Custom Quote"
  }
];
