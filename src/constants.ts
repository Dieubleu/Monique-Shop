export type Category = 'all' | 'candle' | 'mist' | 'soap' | 'handsanitizer' | 'car' | 'body' | 'lip';

export interface Product {
  id: string;
  name: string;
  brand: string;
  description: string;
  type: string;
  category: Category;
  price: number;
  badge?: string;
  badgeColor?: 'pink' | 'gold' | 'platinum';
  gradient: string;
}

export const PRODUCTS: Product[] = [
  // Existing B&BW Products with updated prices
  {
    id: '1',
    name: 'Mahogany Teakwood Intense',
    brand: 'White Barn · Bath & Body Works',
    description: 'Intense Rich Mahogany · Dark Oak · Frosted Lavender',
    type: '3-Wick Candle',
    category: 'candle',
    price: 3000,
    badge: 'Popular',
    badgeColor: 'gold',
    gradient: 'linear-gradient(135deg,#1a1a1a,#2d2d2d)'
  },
  {
    id: '2',
    name: 'Strawberry Pound Cake',
    brand: 'White Barn · Bath & Body Works',
    description: 'Fresh Strawberries · Golden Shortcake · Whipped Cream',
    type: '3-Wick Candle',
    category: 'candle',
    price: 3000,
    gradient: 'linear-gradient(135deg,#e8b4c0,#f5d0d8)'
  },
  {
    id: '3',
    name: 'Rose',
    brand: 'Bath & Body Works',
    description: 'Exclusively fragranced soy wax blend candle',
    type: '3-Wick Candle',
    category: 'candle',
    price: 3000,
    gradient: 'linear-gradient(135deg,#f0c8c8,#e89898)'
  },
  {
    id: '4',
    name: 'A Thousand Wishes',
    brand: 'Bath & Body Works',
    description: 'Exclusively fragranced soy wax blend candle',
    type: 'Single-Wick Candle',
    category: 'candle',
    price: 2000,
    gradient: 'linear-gradient(135deg,#d8c0e8,#c0a0d8)'
  },
  {
    id: '5',
    name: 'Strawberry Peach Sunset',
    brand: 'Bath & Body Works',
    description: 'Exclusively fragranced soy wax blend candle',
    type: '3-Wick Candle',
    category: 'candle',
    price: 3000,
    gradient: 'linear-gradient(135deg,#f5e0d0,#e8c8b0)'
  },
  {
    id: '6',
    name: 'Inspire Love',
    brand: 'Aromatherapy · Bath & Body Works',
    description: 'Rose + Vanilla · Exclusively fragranced soy wax blend',
    type: 'Single-Wick Candle',
    category: 'candle',
    price: 2000,
    gradient: 'linear-gradient(135deg,#e0c8e0,#d0b0d0)'
  },
  {
    id: '7',
    name: 'Platinum Candle',
    brand: 'Platinum · Bath & Body Works',
    description: 'Exclusively fragranced soy wax blend candle',
    type: '3-Wick Candle',
    category: 'candle',
    price: 3000,
    badge: 'Platinum',
    badgeColor: 'platinum',
    gradient: 'linear-gradient(135deg,#c8d8c8,#a8c0a8)'
  },
  {
    id: '8',
    name: 'Platinum Fine Fragrance Mist',
    brand: 'Platinum · Bath & Body Works',
    description: '8 fl oz · Fine fragrance mist',
    type: 'Body Mist',
    category: 'mist',
    price: 1800,
    badge: 'New',
    badgeColor: 'platinum',
    gradient: 'linear-gradient(135deg,#c8c8e0,#a8a8d8)'
  },
  {
    id: '9',
    name: 'Gingham Fresh Mist',
    brand: 'Bath & Body Works',
    description: '8 fl oz / 236 mL · Fine fragrance mist',
    type: 'Body Mist',
    category: 'mist',
    price: 1800,
    gradient: 'linear-gradient(135deg,#c8e8c0,#a0d098)'
  },
  {
    id: '10',
    name: 'Champagne Toast Mist',
    brand: 'Bath & Body Works',
    description: '8 fl oz / 236 mL · Fine fragrance mist for body & hair',
    type: 'Body & Hair Mist',
    category: 'mist',
    price: 1800,
    gradient: 'linear-gradient(135deg,#f5e8c0,#e0c888)'
  },
  {
    id: '11',
    name: 'Touch of Gold Mist',
    brand: 'Bath & Body Works',
    description: '8 fl oz / 236 mL · Fine fragrance mist',
    type: 'Body Mist',
    category: 'mist',
    price: 1800,
    gradient: 'linear-gradient(135deg,#e8e0c8,#d8c8a0)'
  },
  {
    id: '12',
    name: "'Tis the Season Soap",
    brand: 'Bath & Body Works',
    description: '8 fl oz / 236 mL · Made without sulfates, parabens & dyes',
    type: 'Hand Soap',
    category: 'soap',
    price: 1200,
    gradient: 'linear-gradient(135deg,#f5c8c8,#e89898)'
  },
  {
    id: '13',
    name: "Mrs. Claus' Cocktail Soap",
    brand: 'Bath & Body Works',
    description: '8 fl oz / 236 mL · Made without sulfates, parabens & dyes',
    type: 'Hand Soap',
    category: 'soap',
    price: 1200,
    gradient: 'linear-gradient(135deg,#f5d0d8,#e8b0c0)'
  },
  {
    id: '14',
    name: 'Strawberry Pound Cake PocketBac',
    brand: 'White Barn · Bath & Body Works',
    description: '1 fl oz / 29 mL · Anti-bacterial hand gel',
    type: 'PocketBac',
    category: 'handsanitizer',
    price: 500, // Estimated as not in list
    gradient: 'linear-gradient(135deg,#f5c0c8,#e89098)'
  },
  {
    id: '15',
    name: 'Fresh Rainfall PocketBac',
    brand: 'Bath & Body Works',
    description: '1 fl oz / 29 mL · Anti-bacterial hand gel',
    type: 'PocketBac',
    category: 'handsanitizer',
    price: 500, // Estimated as not in list
    gradient: 'linear-gradient(135deg,#c0d8f0,#90b8e8)'
  },
  {
    id: '16',
    name: 'Pineapple Mango PocketBac',
    brand: 'Bath & Body Works',
    description: '1 fl oz / 29 mL · Anti-bacterial hand gel',
    type: 'PocketBac',
    category: 'handsanitizer',
    price: 500, // Estimated as not in list
    gradient: 'linear-gradient(135deg,#f5e0c0,#e8c090)'
  },
  {
    id: '19',
    name: 'Tiki Beach Car Refill',
    brand: 'White Barn · Bath & Body Works',
    description: '0.2 fl oz / 6 mL · Fruity + Bright',
    type: 'Car Fragrance',
    category: 'car',
    price: 1000,
    gradient: 'linear-gradient(135deg,#c8e8e0,#98d0c8)'
  },
  {
    id: '20',
    name: 'Noir Car Refill',
    brand: 'White Barn · Bath & Body Works',
    description: '0.2 fl oz / 6 mL · Warm + Woody',
    type: 'Car Fragrance',
    category: 'car',
    price: 1000,
    gradient: 'linear-gradient(135deg,#1a1a2a,#2a2a3a)'
  },
  // New Products from User List
  {
    id: '22',
    name: 'EOS Body Wash',
    brand: 'EOS',
    description: 'Luxurious lather and long-lasting fragrance',
    type: 'Body Wash',
    category: 'body',
    price: 2200,
    gradient: 'linear-gradient(135deg,#f9d7e7,#f5c2d7)'
  },
  {
    id: '23',
    name: 'Cocoa Butter Body Lotion',
    brand: 'Palmer\'s',
    description: 'Deeply moisturizing for smooth, soft skin',
    type: 'Body Lotion',
    category: 'body',
    price: 1800,
    gradient: 'linear-gradient(135deg,#e6ccb2,#ddb892)'
  },
  {
    id: '24',
    name: 'Cocoa Butter Fade Cream',
    brand: 'Palmer\'s',
    description: 'Visibly reduces skin discoloration and marks',
    type: 'Fade Cream',
    category: 'body',
    price: 1800,
    gradient: 'linear-gradient(135deg,#f5ebe0,#d5bdaf)'
  },
  {
    id: '25',
    name: 'Cocoa Butter Moisturizer',
    brand: 'Palmer\'s',
    description: 'Rich moisturizing cream for daily hydration',
    type: 'Moisturizer',
    category: 'body',
    price: 1800,
    gradient: 'linear-gradient(135deg,#ede0d4,#e6ccb2)'
  },
  {
    id: '26',
    name: 'Dove Lotion',
    brand: 'Dove',
    description: 'Deeply nourishing for 24-hour softness',
    type: 'Lotion',
    category: 'body',
    price: 1000,
    gradient: 'linear-gradient(135deg,#ffffff,#f2f2f2)'
  },
  {
    id: '27',
    name: 'Dove Body Scrub',
    brand: 'Dove',
    description: 'Exfoliate and restore skin with crushed macadamia',
    type: 'Body Scrub',
    category: 'body',
    price: 2000,
    gradient: 'linear-gradient(135deg,#e3f2fd,#bbdefb)'
  },
  {
    id: '28',
    name: 'EOS Body Lotion',
    brand: 'EOS',
    description: 'Shea Better 24H moisture body lotion',
    type: 'Body Lotion',
    category: 'body',
    price: 2200,
    gradient: 'linear-gradient(135deg,#fce4ec,#f8bbd0)'
  },
  {
    id: '29',
    name: 'EOS Body Mist',
    brand: 'EOS',
    description: 'Refreshing and long-lasting scent',
    type: 'Body Mist',
    category: 'mist',
    price: 3000,
    gradient: 'linear-gradient(135deg,#f3e5f5,#e1bee7)'
  },
  {
    id: '30',
    name: 'EOS Super Balm',
    brand: 'EOS',
    description: 'Deep treatment for dry skin areas',
    type: 'Super Balm',
    category: 'body',
    price: 1500,
    gradient: 'linear-gradient(135deg,#fff3e0,#ffe0b2)'
  },
  {
    id: '31',
    name: 'Dove Body Wash',
    brand: 'Dove',
    description: 'Instant softness and lasting care',
    type: 'Body Wash',
    category: 'body',
    price: 3000,
    gradient: 'linear-gradient(135deg,#e8f5e9,#c8e6c9)'
  },
  {
    id: '32',
    name: 'EOS Lip Balm',
    brand: 'EOS',
    description: 'Organic and smooth lip hydration',
    type: 'Lip Balm',
    category: 'lip',
    price: 1300,
    gradient: 'linear-gradient(135deg,#fff8e1,#ffecb3)'
  }
];

export const GIFT_SETS = [
  {
    name: 'Mahogany Duo',
    tag: 'For Him / Unisex',
    items: 'Mahogany Teakwood Intense Candle + Platinum Fine Fragrance Mist',
    gradient: 'linear-gradient(135deg,#1a1a1a,#2d2d2d)'
  },
  {
    name: 'Strawberry Dream',
    tag: 'Sweet Treat',
    items: 'Strawberry Pound Cake Candle + PocketBac + Hand Soap',
    gradient: 'linear-gradient(135deg,#f5c8d0,#e89098)'
  }
];

export const DELIVERY_AREAS = [
  'Portmore',
  'Spanish Town',
  'Bog Walk',
  'Linstead'
];
