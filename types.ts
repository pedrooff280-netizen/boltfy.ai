
export interface PricingPlan {
  name: string;
  price: string;
  originalPrice?: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  link: string;
  isPopular?: boolean;
  paymentLabel?: string;
}

export interface Feature {
  title: string;
  description: string;
  imageUrl: string;
  imageClass?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
