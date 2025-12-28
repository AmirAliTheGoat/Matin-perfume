export interface Product {
  id: number;
  name: string;
  notes: string;
  image: string;
  price?: string;
}

export interface Testimonial {
  id: number;
  user: string;
  comment: string;
  image?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
}
