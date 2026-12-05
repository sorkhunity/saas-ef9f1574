export type UserRole = 'haj_reza' | 'sarah';

export interface InventoryItem {
  id: string;
  title: string;
  category: 'rebar' | 'beam' | 'sheet' | 'profile';
  categoryLabel: string;
  factory: string;
  standard: string;
  size: string;
  thicknessOrSize: string;
  weightKg: number;
  pricePerKg: number;
  previousPricePerKg?: number;
  location: string;
  vendorId: string;
  vendorName: string;
  isVerified: boolean;
  inStock: boolean;
  minOrderTons: number;
  updatedAt: string;
  image: string;
  description: string;
}

export interface VendorStall {
  id: string;
  name: string;
  ownerName: string;
  location: string;
  established: string;
  rating: number;
  totalDeals: number;
  panoramicImage: string;
  badge: 'gold' | 'bronze' | 'verified';
  phone: string;
  description: string;
}

export type Stall = VendorStall;
export type Product = InventoryItem;

export interface LeadInquiry {
  id: string;
  itemId: string;
  itemTitle: string;
  buyerName: string;
  buyerPhone: string;
  tonnage: number;
  status: 'pending' | 'connected' | 'completed';
  createdAt: string;
}

export interface SubscriptionPlan {
  id: 'bronze' | 'gold';
  name: string;
  priceToman: number;
  priceFormatted: string;
  features: string[];
  recommendedFor: string;
}
