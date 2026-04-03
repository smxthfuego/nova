export interface ProductVariant {
  id: string;
  colorName: string;
  image: string;
  images?: string[];
}

export interface Product {
  id: string;
  name: string;
  slug?: string;
  category: string;
  priceRange: string;
  image: string;
  colorName?: string;
  variants?: ProductVariant[];
  description: string;
  features: string[];
  specs: {
    size: string;
    patternSize?: string;
    thickness: string;
    material: string;
    finish: string;
    weight: string;
  };
  applications: string[];
  extraImages?: string[];
}

export interface Category {
  id: string;
  title: string;
  description: string;
  image: string;
  hideFromSidebar?: boolean;
  hideFromHome?: boolean;
  totalImages?: number;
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
  thumbnail?: string;
  category: string;
  images?: string[];
}