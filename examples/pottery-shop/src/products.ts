export const KINDS = ['Mugs', 'Bowls', 'Vases', 'Table'] as const;

export interface Product {
  id: string;
  name: string;
  price: number;
  rating: string;
  kind: (typeof KINDS)[number];
}

export const PRODUCTS: Product[] = [
  { id: 'mug', name: 'Everyday mug', price: 28, rating: '4.9', kind: 'Mugs' },
  { id: 'teapot', name: 'Stoneware teapot', price: 86, rating: '4.8', kind: 'Table' },
  { id: 'bowls', name: 'Nesting bowls', price: 62, rating: '4.9', kind: 'Bowls' },
  { id: 'planter', name: 'Dipped planter', price: 38, rating: '4.7', kind: 'Vases' },
  { id: 'moon', name: 'Moon jar', price: 120, rating: '5.0', kind: 'Vases' },
  { id: 'pitcher', name: 'Dipped pitcher', price: 54, rating: '4.8', kind: 'Table' },
  { id: 'vase', name: 'Bud vase', price: 34, rating: '4.9', kind: 'Vases' },
  { id: 'plates', name: 'Dinner plates', price: 72, rating: '4.8', kind: 'Table' },
];
