export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  category: 'performance' | 'lifestyle' | 'luxury';
  image: string;
  colors: string[];
  sizes: number[];
  description: string;
  featured?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Air VaporMax Plus',
    brand: 'Nike',
    price: 210,
    category: 'performance',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800',
    colors: ['Red', 'Black'],
    sizes: [7, 8, 9, 10, 11, 12],
    description: 'The Nike Air VaporMax Plus looks to the past and propels you into the future.',
    featured: true
  },
  {
    id: '2',
    name: 'Ultraboost Light',
    brand: 'Adidas',
    price: 190,
    category: 'performance',
    image: 'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&q=80&w=800',
    colors: ['White', 'Grey'],
    sizes: [8, 9, 10, 11],
    description: 'The lightest Ultraboost ever, designed for maximum energy return.'
  },
  {
    id: '3',
    name: 'Chuck 70 Vintage',
    brand: 'Converse',
    price: 85,
    category: 'lifestyle',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=800',
    colors: ['Parchment', 'Black', 'Olive'],
    sizes: [6, 7, 8, 9, 10, 11, 12, 13],
    description: 'A modern ode to the classic high-top from the 1970s.'
  },
  {
    id: '4',
    name: '990v6 Made in USA',
    brand: 'New Balance',
    price: 200,
    category: 'lifestyle',
    image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=800',
    colors: ['Grey', 'Navy'],
    sizes: [7, 8, 9, 10, 11, 12],
    description: 'The latest evolution in the iconic 990 series, merging style and function.',
    featured: true
  },
  {
    id: '5',
    name: 'Cloudnova Form',
    brand: 'On',
    price: 150,
    category: 'performance',
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=800',
    colors: ['White', 'Denim'],
    sizes: [8, 9, 10, 11],
    description: 'Everyday performance sneakers with CloudTec® cushioning.'
  },
  {
    id: '6',
    name: 'Ace Embroidered Sneaker',
    brand: 'Gucci',
    price: 750,
    category: 'luxury',
    image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=800',
    colors: ['White/Green'],
    sizes: [7, 8, 9, 10],
    description: 'A classic low-top sneaker featuring iconic Gucci symbols.'
  },
  {
    id: '7',
    name: 'Dunk Low Retro',
    brand: 'Nike',
    price: 115,
    category: 'lifestyle',
    image: 'https://images.unsplash.com/photo-1552346154-21d328109917?auto=format&fit=crop&q=80&w=800',
    colors: ['Black/White', 'Varsity Royal'],
    sizes: [7, 8, 9, 10, 11, 12],
    description: 'From the hardwood to the street, the Nike Dunk Low is a certified icon.'
  },
  {
    id: '8',
    name: 'Samba OG',
    brand: 'Adidas',
    price: 100,
    category: 'lifestyle',
    image: 'https://images.unsplash.com/photo-1628253747716-0c4f5c90f75c?auto=format&fit=crop&q=80&w=800',
    colors: ['White', 'Black'],
    sizes: [5, 6, 7, 8, 9, 10, 11, 12],
    description: 'Born on the pitch, the Samba is a timeless icon of street style.'
  }
];
