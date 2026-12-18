export type CategoryId =
  | 'mens-fashion'
  | 'womens-fashion'
  | 'electronics'
  | 'mobiles'
  | 'shoes'
  | 'watches'
  | 'home-appliances'
  | 'accessories'
  | 'kitchen-dining'
  | 'personal-care'
  | 'groceries-pantry'
  | 'office-stationery';

export interface Category {
  id: CategoryId;
  name: string;
  slug: string;
  description: string;
  image: string;
  featuredCount?: number;
  accentTag: string;
}

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verified: boolean;
}

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  categoryId: CategoryId;
  categoryName: string;
  price: number;
  originalPrice: number;
  discountPercent: number;
  rating: number;
  reviewCount: number;
  description: string;
  highlights: string[];
  images: string[];
  colors: ProductColor[];
  sizes: string[];
  stock: number;
  isFeatured?: boolean;
  isTrending?: boolean;
  isSpecialOffer?: boolean;
  isDailyEssential?: boolean;
  badge?: string;
  reviews: ProductReview[];
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  brand: string;
  price: number;
  originalPrice: number;
  image: string;
  color?: string;
  size?: string;
  quantity: number;
}

export type OrderStatus =
  | 'Order Placed'
  | 'Packed'
  | 'Shipped'
  | 'Out for Delivery'
  | 'Delivered'
  | 'Cancelled';

export interface ShippingAddress {
  fullName: string;
  email: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export type PaymentMethod = 'card' | 'upi' | 'netbanking' | 'cod';

export interface OrderItem {
  productId: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  color?: string;
  size?: string;
}

export interface Order {
  id: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  paymentMethod: PaymentMethod;
  address: ShippingAddress;
  status: OrderStatus;
  createdAt: string;
  estimatedDelivery: string;
  trackingNumber: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'customer' | 'admin';
  joinedAt: string;
  status: 'Active' | 'Inactive';
  avatar?: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type: 'success' | 'info' | 'error';
}
