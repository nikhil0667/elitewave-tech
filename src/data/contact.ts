export interface ContactChannel {
  id: string;
  title: string;
  description: string;
  link: string;
  iconName: string;
  hoverBorderClass: string;
  glowClass: string;
  themeColor: string;
}

export const CONTACT_DATA = {
  badge: "Consultation Pipeline",
  title: "Let's Build Something Amazing Together",
  subtitle: "Ready to scale your corporate website or deploy custom mobile features? Drop us a prompt — we'll assemble an estimate package inside 24 hours.",
  channels: [
    {
      id: "whatsapp",
      title: "WhatsApp Live Chat",
      description: "Instant technical consultations & updates",
      link: "https://wa.me/919537243915",
      iconName: "MessageSquare",
      hoverBorderClass: "hover:border-green-300 dark:hover:border-green-500",
      glowClass: "hover:shadow-green-500/5",
      themeColor: "green"
    },
    {
      id: "email",
      title: "Direct Engineering Email",
      description: "nikhilkhambhayta@gmail.com",
      link: "mailto:nikhilkhambhayta@gmail.com",
      iconName: "Mail",
      hoverBorderClass: "hover:border-indigo-300 dark:hover:border-indigo-500",
      glowClass: "hover:shadow-indigo-500/5",
      themeColor: "indigo"
    },
    {
      id: "linkedin",
      title: "EliteWave LinkedIn Page",
      description: "Explore corporate press & network news",
      link: "https://www.linkedin.com/in/nikhil-khambhayta-9441ew",
      iconName: "Linkedin",
      hoverBorderClass: "hover:border-[#0077B5]",
      glowClass: "hover:shadow-blue-500/5",
      themeColor: "linkedin"
    }
  ] as ContactChannel[],
  terminalDetails: {
    title: "EW DEVELOPMENT TERMINAL",
    details: [
      { label: "Working Hours", value: "09:00 AM - 07:00 PM (IST)" },
      { label: "Operations Zone", value: "Mumbai & Pune Hubs, India" },
      { label: "Average Response SLA", value: "< 120 Minutes", highlighted: true }
    ]
  },
  form: {
    title: "Direct Inquiry Intake",
    serviceOptions: [
      "Business Website Development",
      "E-Commerce Storefront",
      "Mobile Application (Flutter)",
      "ERP System Dashboard",
      "API Gateway Backend",
      "QR Attendance Suite"
    ]
  }
};
