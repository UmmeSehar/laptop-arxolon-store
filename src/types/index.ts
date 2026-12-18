export interface ProductSpecs {
  cpu?: string;
  ram?: string;
  storage?: string;
  display?: string;
  gpu?: string;
  os?: string;
  battery?: string;
  weight?: string;
  keyboard?: string;
  ports?: string;
  warranty?: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  /** Original (list) price in PKR */
  price: number;
  /** Discount percentage, 0–90 */
  discount: number;
  /** Units in stock */
  stock: number;
  image: string;
  description: string;
  specs: ProductSpecs;
  featured?: boolean;
  deal?: boolean;
  rating?: number;
  reviews?: number;
  createdAt: number;
  updatedAt: number;
}

export type OrderStatus =
  | "Pending"
  | "Confirmed"
  | "Packed"
  | "Shipped"
  | "Delivered"
  | "Cancelled";

export const ORDER_STATUSES: OrderStatus[] = [
  "Pending",
  "Confirmed",
  "Packed",
  "Shipped",
  "Delivered",
  "Cancelled",
];

export interface OrderItem {
  productId: string;
  name: string;
  image: string;
  price: number;
  salePrice: number;
  qty: number;
}

export interface CustomerInfo {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
}

export type PaymentMethod = "cod" | "bank" | "jazzcash";

export interface Order {
  id: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  customer: CustomerInfo;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  notes?: string;
  createdAt: number;
  updatedAt: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  passwordHash: string;
  createdAt: number;
}

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  phone: string;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  body: string;
  read: boolean;
  createdAt: number;
}

export interface Settings {
  storeName: string;
  tagline: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  hours: string;
  deliveryFee: number;
  freeDeliveryOver: number;
  adminPassword: string;
  bankTitle: string;
  bankAccount: string;
  jazzcashNumber: string;
}
