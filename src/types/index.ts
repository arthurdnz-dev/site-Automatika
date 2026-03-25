export interface AutomationService {
  title: string;
  description: string;
  benefits: string[];
  icon: string;
}

export interface Testimonial {
  quote: string;
  result: string;
  business: string;
  author: string;
}

export interface Solution {
  industry: string;
  services: string[];
}