export type Category = 'Performance' | 'Lifestyle' | 'Luxury' | 'Limited Edition';

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  category: Category;
  color: string;
  size: number[];
  image: string;
  description: string;
  rating: number;
  isNew?: boolean;
}

export interface CartItem extends Product {
  selectedSize: number;
  quantity: number;
}

export interface Filters {
  categories: Category[];
  brands: string[];
  priceRange: [number, number];
  search: string;
}
