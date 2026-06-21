import { Project } from "../types";

export const PORTFOLIO_SECTION = {
  badge: "Showcase Projects",
  title: "Bespoke Solutions Engineered for Real Business Workloads",
  subtitle: "Explore our recently completed corporate platforms, database dashboards, and Flutter app environments."
};

export const PORTFOLIO_CATEGORIES = ["All", "Business Website", "ERP & Backend System", "SaaS Platform", "Web Application"];

export const PORTFOLIO: Project[] = [
  {
    id: "ved-enterprise",
    title: "Ved Enterprise",
    category: "Business Website",
    description: "High-performance corporate web solution with advanced responsive design patterns and global SEO optimization workflows.",
    longDescription: "Ved Enterprise required a high-visibility marketing platform capable of presenting custom manufacturing catalogs. We designed a pristine corporate website integrating lazy-load asset queues, semantic SEO markers, and high-conversion visual pipelines that translated to a 45% increase in native organic inquiries.",
    tech: ["React", "Tailwind CSS", "Vite", "SEO Stack", "Framer Motion"],
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "rv-vinus",
    title: "RV Vinus",
    category: "ERP & Backend System",
    description: "Secure, real-time administrative panels, role-based controls, inventory databases, and product lifecycle management.",
    longDescription: "Built from scratch, the RV Vinus operations hub features structured client dashboards, automatic invoice generator layers, secure JWT administrator token pipelines, and real-time telemetry metrics tracking inventory movements, shipping records, and revenue analytics within a single visual grid.",
    tech: ["Spring Boot", "MySQL", "React", "REST APIs", "Tailwind CSS"],
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "qr-attendance-proj",
    title: "QR Attendance System",
    category: "SaaS Platform",
    description: "Corporate workforce tracking system implementing dynamic scanning patterns and instant web-based reporting pipelines.",
    longDescription: "Developed to replace outdated manual attendance logs, this digital terminal enables administrators to expose encrypted, time-sensitive QR codes on displays. Employees scan via customized Flutter mobile apps, verifying attendance with integrated geo-fencing protections to prevent proxy recording.",
    tech: ["Flutter", "REST APIs", "Node.js", "MongoDB", "Real-Time Stats"],
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "lms-platform",
    title: "LMS Platform",
    category: "Web Application",
    description: "Interactive e-learning portal with student registration gates, visual course progression, and content streaming workflows.",
    longDescription: "The LMS platform manages virtual lesson flows, course content modules, secure media delivery layers, and instant quiz scoring records. Built to optimize user performance, it provides high-contrast typography, interactive charts, and elegant progress indicators to maximize training engagement.",
    tech: ["Next.js", "React", "Spring Boot", "MySQL", "Tailwind CSS"],
    imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80"
  }
];
