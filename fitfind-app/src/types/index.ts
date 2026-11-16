export type ProductCategory = 't-shirts' | 'hoodies' | 'pants' | 'shoes' | 'accessories' | 'jackets';

export type ClothingSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';

export interface Branch {
  id: string;
  storeId: string;
  name: string;
  neighborhood: string;
  city: string;
  address: string;
  distanceKm: number; // simulated from user's current location
  phone: string;
  openingHours: string;
  deliveryAvailable: boolean;
  deliveryFeeEgp: number;
  estimatedDeliveryMins: number;
  pickupAvailable: boolean;
  pickupReadyMins: number;
}

export interface ProductVariant {
  id: string;
  productId: string;
  size: ClothingSize;
  colorName: string;
  colorHex: string;
  sku: string;
  // Branch specific stock: branchId -> quantity
  branchStock: Record<string, number>;
  branchPriceEgp: Record<string, number>; // Allow minor branch price variance or standard
}

export interface Product {
  id: string;
  storeId: string;
  storeName: string;
  storeLogo: string;
  name: string;
  category: ProductCategory;
  brand: string;
  description: string;
  basePriceEgp: number;
  rating: number;
  reviewCount: number;
  imageUrl: string;
  additionalImages?: string[];
  garmentType: 'top' | 'bottom' | 'footwear' | 'outerwear' | 'accessory';
  variants: ProductVariant[];
  viewsCount: number;
  tryOnCount: number;
  tags: string[];
}

export type ReservationStatus = 
  | 'pending'
  | 'confirmed'
  | 'ready_for_pickup'
  | 'collected'
  | 'rejected'
  | 'cancelled'
  | 'expired';

export interface Reservation {
  id: string;
  code: string; // e.g. FF-RES-8492
  productId: string;
  productName: string;
  productImage: string;
  variantId: string;
  size: ClothingSize;
  colorName: string;
  storeId: string;
  storeName: string;
  branchId: string;
  branchName: string;
  branchAddress: string;
  priceEgp: number;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  pickupDate: string;
  pickupTimeSlot: string;
  expiresAt: string;
  status: ReservationStatus;
  createdAt: string;
  qrCodeUrl?: string;
  notes?: string;
}

export type OrderStatus = 
  | 'pending'
  | 'confirmed'
  | 'preparing'
  | 'ready_for_courier'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled'
  | 'failed';

export interface OrderItem {
  productId: string;
  productName: string;
  productImage: string;
  variantId: string;
  size: ClothingSize;
  colorName: string;
  priceEgp: number;
  quantity: number;
  branchId: string;
  branchName: string;
}

export interface Order {
  id: string;
  orderNumber: string; // e.g. FF-ORD-9281
  storeId: string;
  storeName: string;
  items: OrderItem[];
  subtotalEgp: number;
  deliveryFeeEgp: number;
  totalEgp: number;
  customerName: string;
  customerPhone: string;
  deliveryAddress: {
    district: string;
    street: string;
    building: string;
    apartment: string;
    notes?: string;
  };
  paymentMethod: 'cash_on_delivery' | 'card_on_delivery' | 'online_card';
  status: OrderStatus;
  courierName?: string;
  courierPhone?: string;
  estimatedDeliveryTime?: string;
  createdAt: string;
  statusTimeline: {
    status: OrderStatus;
    timestamp: string;
    note?: string;
  }[];
}

export interface DemoRequest {
  id: string;
  businessName: string;
  contactName: string;
  email: string;
  phone: string;
  businessType: string;
  branchCount: number;
  cities: string[];
  existingPosErp: string;
  supportsDelivery: boolean;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
  notes?: string;
  inviteToken?: string;
}

export interface UnmetDemandInsight {
  id: string;
  queryOrItem: string;
  category: ProductCategory;
  size: ClothingSize;
  colorName: string;
  neighborhood: string;
  searchImpressions: number;
  tryOnAttempts: number;
  unmetDemandScore: number; // 0 - 100
  currentStock: number;
  estimatedLostRevenueEgp: number;
  aiRestockRecommendation: string;
  severity: 'high' | 'medium' | 'low';
}

export interface Store {
  id: string;
  name: string;
  tagline: string;
  logo: string;
  ownerEmail: string;
  status: 'active' | 'onboarding' | 'suspended';
  branches: Branch[];
  inventoryIntegration: {
    type: 'pos_api' | 'csv_upload' | 'webhook';
    systemName: string;
    status: 'healthy' | 'warning' | 'disconnected';
    lastSyncAt: string;
    syncMode: 'Real-time Webhook' | 'Scheduled 15m' | 'Manual CSV';
    totalSyncedSkus: number;
  };
}

export interface AppNotification {
  id: string;
  targetRole: 'customer' | 'retailer' | 'admin';
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'alert';
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}

export interface VirtualTryOnModel {
  id: string;
  name: string;
  gender: 'male' | 'female' | 'unisex';
  bodyType: string;
  imageUrl: string;
  height: string;
  standardSize: ClothingSize;
}

