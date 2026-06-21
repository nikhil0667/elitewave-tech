export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string; // lucide-react icon name mapper
  bullets: string[];
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  tech: string[];
  category: string;
  imageUrl: string;
}

export interface ProcessStep {
  stepNumber: number;
  title: string;
  description: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  role: string;
  company: string;
  text: string;
  rating: number;
  avatarUrl: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period?: string;
  isPopular?: boolean;
  features: string[];
  cta: string;
  description: string;
}
