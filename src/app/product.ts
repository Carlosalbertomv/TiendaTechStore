export interface Product {
  id: string;
  name: string;
  category: string;
  brand: string;
  description: string;
  price: number;
  oldPrice?: number;
  image: string;
  badge?: string;
  specs: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}
