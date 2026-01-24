export interface Product {
  id: string;
  name: string;
  category: string;
  priceRange: string;
  image: string;
  description: string;
  features: string[];
  specs: {
    size: string;
    thickness: string;
    material: string;
    finish: string;
    weight: string;
  };
  applications: string[];
}

export interface Category {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  text: string;
}

export interface Project {
  id: number;
  title: string;
  location: string;
  image: string;
  category: string;
  images?: string[];
}