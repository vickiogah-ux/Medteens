export type Currency = 'NGN' | 'USD';

export type ProductCategory = 'all' | 'balms' | 'bundles' | 'samples';

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  size: string;
  category: Exclude<ProductCategory, 'all'>;
  priceNGN: number;
  priceUSD: number;
  compareAtNGN?: number;
  compareAtUSD?: number;
  badge?: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  imagePosition?: string;
  keyBenefits: string[];
  howToUse: string;
  ingredients: string[];
  inStock: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface PromoCode {
  code: string;
  discountPercent: number;
  label: string;
}

export interface OrderRecord {
  reference: string;
  createdAt: string;
  customerName: string;
  email: string;
  phone: string;
  deliveryMethod: 'delivery' | 'campus-pickup';
  address: string;
  paymentMethod: 'pay-on-delivery' | 'bank-transfer' | 'card';
  items: Array<{
    name: string;
    size: string;
    quantity: number;
    unitPrice: number;
  }>;
  currency: Currency;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  promoCode?: string;
}
