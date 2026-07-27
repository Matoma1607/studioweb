export type ServiceCategory = 'web' | 'ecommerce' | 'design' | 'seo' | 'app' | 'maintenance';

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  badge?: string;
  features: string[];
  deliverables: string[];
  techStack: string[];
  priceStart: string;
  deliveryTime: string;
  category: ServiceCategory;
}

export interface PortfolioProject {
  id: string;
  title: string;
  subtitle?: string;
  category: ServiceCategory;
  categoryLabel: string;
  image: string;
  description: string;
  liveUrl: string;
  features?: string[];
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
  projectType: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}
