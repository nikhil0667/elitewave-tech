import { Service } from "../types";

export const SERVICES_SECTION = {
  badge: "Services Spectrum",
  title: "Tailored Software Solutions for High-Scale Enterprise",
  subtitle: "We engineer systems designed to resolve bottlenecks, scale traffic, and showcase your enterprise works in style."
};

export const SERVICES: Service[] = [
  {
    id: "web-dev",
    title: "Business Website Development",
    description: "Launch your custom corporate space online with responsive design, lightning-fast loader speeds, and built-in search engine optimization.",
    iconName: "Globe",
    bullets: [
      "Custom corporate websites & landers",
      "SEO-ready configuration out of the box",
      "Dynamic interactive UI and responsive grids"
    ]
  },
  {
    id: "ecommerce",
    title: "E-Commerce Development",
    description: "Expand your trade with fully integrated virtual storefronts, seamless electronic checkouts, secure payments, and dynamic catalogs.",
    iconName: "ShoppingBag",
    bullets: [
      "Intuitive product catalog & management",
      "Secure premium gateways integration",
      "Advanced customer checkout user journeys"
    ]
  },
  {
    id: "mobile-apps",
    title: "Mobile App Development",
    description: "Native and cross-platform apps built with Flutter for highly fluid interfaces and high performance on iOS and Android devices.",
    iconName: "Smartphone",
    bullets: [
      "High-fidelity Flutter applications",
      "Native Android & iOS performance layers",
      "Offline local data caching structures"
    ]
  },
  {
    id: "erp",
    title: "ERP Development",
    description: "Centralize your enterprise pipelines, warehouse assets, employee registries, and workflow tools into an interconnected control panel.",
    iconName: "Briefcase",
    bullets: [
      "Advanced Inventory & Asset tracking",
      "Staff attendance & workflow logs",
      "Consolidated analytical financial reports"
    ]
  },
  {
    id: "api",
    title: "API Development",
    description: "Build secure, reliable, and high-throughput server backends and custom REST APIs designed for enterprise scale and rapid integration.",
    iconName: "Cpu",
    bullets: [
      "High-throughput modular REST API endpoints",
      "Advanced multi-token auth configurations",
      "Scalable microservices backend schema"
    ]
  },
  {
    id: "qr-attendance",
    title: "QR Attendance System",
    description: "Take human resource scanning onto the cloud. Generate instant secure QR code passes, live geolocation verification, and real-time report logs.",
    iconName: "QrCode",
    bullets: [
      "Instant secure dynamic QR scanner check-in",
      "Comprehensive CSV exported reports",
      "Real-time administrative dashboards"
    ]
  }
];
