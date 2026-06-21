export interface TechGroup {
  group: string;
  items: string[];
}

export interface ValueCard {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export const ABOUT_DATA = {
  badge: "Corporate Dossier",
  title: "We Build Reliable Code That Empowers Your Modern Enterprise",
  subtitle: "EliteWave Tech is a core software development company focused on creating high-quality websites, mobile applications, ERP systems, and scalable software solutions.",
  valueCards: [
    {
      id: "who-we-are",
      title: "Who We Are",
      description: "We are an engineering-driven agency. Our principal developers understand that premium digital platforms must be fast, highly responsive, secure, and built specifically for your localized workflows. We handle everything from system discovery sessions up to multi-server container deployment.",
      iconName: "Award"
    },
    {
      id: "mission",
      title: "Our Mission",
      description: "Empowering businesses through cutting-edge technology. Our goal is to replace clunky legacy procedures and slow websites with modern, robust, API-first solutions that elevate work speeds, protect data, and translate visits straight into custom client leads.",
      iconName: "HeartHandshake"
    },
    {
      id: "vision",
      title: "Our Vision",
      description: "Becoming a trusted global technology partner. EliteWave Tech aims to establish the benchmark for structural engineering standards, proving that bespoke software agency care can be accessible, highly reliable, and optimized for start-up organizations.",
      iconName: "Eye"
    }
  ] as ValueCard[],
  techSection: {
    badge: "CODE INTEGRITY STANDARDS",
    title: "Our Production Technology Stack",
    description: "We compose code solely using frameworks that are highly maintained, fully typified, and approved for severe concurrent load standards.",
    checkText: "Zero deprecated dependencies"
  },
  techStacks: [
    { group: "Backend Frameworks", items: ["Java", "Spring Boot", "Node.js", "Express"] },
    { group: "Web Frontends", items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
    { group: "Mobile Engines", items: ["Flutter", "Dart", "Android Native"] },
    { group: "Databases & Storage", items: ["MySQL", "PostgreSQL", "Mongoose DB", "Redis"] },
  ] as TechGroup[]
};
