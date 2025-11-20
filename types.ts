export enum ProductCategory {
  SPORTSWEAR = 'Sportswear',
  SUPPLEMENTS = 'Supplements',
  CREATINE = 'Creatine',
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: ProductCategory;
  image: string;
  description: string;
  rating: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export type Language = 'en' | 'ar';
