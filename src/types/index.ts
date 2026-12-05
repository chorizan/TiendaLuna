export interface Product {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category: string;
  categorySlug: string;
  collection?: string;
  stock: number;
  sold: number;
  rating: number;
  reviewCount: number;
  colors?: { name: string; hex: string }[];
  sizes?: string[];
  features: string[];
  benefits: string[];
  materials: string[];
  usage: string;
  isNew?: boolean;
  isLimited?: boolean;
  tags: string[];
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  productCount: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  text: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  date: string;
  readTime: string;
}

export interface Promotion {
  id: string;
  title: string;
  subtitle: string;
  discount: string;
  image: string;
  link: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export interface QuoteItem {
  product: Product;
  quantity: number;
  notes?: string;
}

export interface QuoteFormData {
  name: string;
  company?: string;
  email: string;
  whatsapp: string;
  city: string;
  message: string;
  comments?: string;
}
