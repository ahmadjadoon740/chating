
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  rating: number;
  reviewCount: number;
  stockStatus: 'In Stock' | 'Low Stock' | 'Out of Stock';
  specifications: Record<string, string>;
  isNew?: boolean;
  onSale?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}

export enum Category {
  LAPTOPS = 'Laptops',
  SMARTPHONES = 'Smartphones',
  AUDIO = 'Audio',
  WEARABLES = 'Wearables',
  HOME = 'Smart Home'
}
