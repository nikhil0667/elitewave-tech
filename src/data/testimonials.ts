import { Testimonial } from "../types";

export const TESTIMONIALS_SECTION = {
  badge: "Client Testimonials",
  title: "What Our Partners Say About Us",
  subtitle: "We build long-term relationships with startup founders and enterprise CTOs by delivering on our promises."
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    clientName: "Parth Patel",
    role: "Managing Director",
    company: "Ved Enterprise",
    text: "EliteWave Tech designed and launched our custom portal that perfectly aligns with our manufacturing catalog. The responsive styling operates flawlessly across phone displays and desktop monitors, and the custom SEO framework generated high-converting leads within the very first month of deployment. Truly exceptional agency workmanship!",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80"
  },
  {
    id: "test-2",
    clientName: "Rajesh Virani",
    role: "Founder & CTO",
    company: "RV Vinus",
    text: "Our enterprise inventory management was a mess before EliteWave Tech stepped in. They engineered a high-throughput backend with custom dashboard visuals, automated invoices, and seamless JWT credential logins. The system handles thousands of SKU changes daily without a single millisecond lag. We recommend their team and system support completely.",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80"
  },
  {
    id: "test-3",
    clientName: "Sanjay Mehta",
    role: "Operations Chief",
    company: "QR Attendance clients",
    text: "The cloud QR attendance software saved us over 20 hours a week in paperwork. Employees scan dynamic markers from their Flutter applications, and geolocation tracking keeps our logs authentic. Best investment we've ever made.",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&h=120&q=80"
  }
];
