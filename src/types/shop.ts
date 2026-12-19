export type CollectionFilter =
  | 'all'
  | 'men'
  | 'women'
  | 'winter'
  | 'puffer'
  | 'suede'
  | 'casual'
  | 'new';

export type FeaturedTab = 'newest' | 'bestseller' | 'sale' | 'special';

export type JacketSize = 'S' | 'M' | 'L' | 'XL';

export type PaymentStatus = 'Successful' | 'Pending' | 'Failed' | 'Cancelled';

export interface Product {
  id: string;
  brand: string;
  name: string;
  faName: string;
  price: number;
  originalPrice: number | null;
  colorName: string;
  colorHex: string;
  image: string;
  categories: Exclude<CollectionFilter, 'all'>[];
  featured: FeaturedTab[];
  specs: string;
  desc: string;
  materialTag: string;
}

export interface CartItem {
  id: string;
  name: string;
  faName: string;
  brand: string;
  price: number;
  image: string;
  colorName: string;
  colorHex: string;
  size: JacketSize;
  qty: number;
}

export interface SandboxOrder {
  orderId: string;
  createdAt: string;
  status: PaymentStatus;
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
}
