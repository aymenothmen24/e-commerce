// ===== AUTH =====
export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  userId: number;
  email: string;
  fullName: string;
  roles: string[];
}
export interface LoginRequest { email: string; password: string; }
export interface RegisterRequest {
  firstName: string; lastName: string;
  email: string; password: string; phone?: string;
}




// ===== CATEGORY =====
export interface Category {
  id: number; name: string; slug: string;
  description?: string; imageUrl?: string;
  subcategories?: Category[];
}





// ===== PRODUCT =====
export interface Product {
  id: number; name: string; description: string;
  price: number; discountPrice?: number; effectivePrice: number;
  stock: number; 
  averageRating: number; reviewCount: number;
  category: Category; images?: string;
  createdAt: string;
}





// ===== CART =====
export interface Cart {
  id: number; items: CartItem[]; totalPrice: number; totalItems: number;
}
export interface CartItem {
  id: number; productId: number; productName: string;
  productImage?: string; quantity: number; unitPrice: number;
  subtotal: number; availableStock: number;
}





// ===== ORDER =====
export type OrderStatus =
  'PENDING'|'CONFIRMED'|'PROCESSING'|'SHIPPED'|'DELIVERED'|'CANCELLED'|'REFUNDED';

export interface Order {
  id: number; orderNumber: string; status: OrderStatus;
  subtotal: number; discountAmount: number; shippingCost: number; totalAmount: number; items: OrderItem[]; shippingAddress: string;
  paymentMethod: string; paymentStatus: string; trackingNumber?: string; createdAt: string;
    clientName?: string;phone:String // ✅ add this

}
export interface OrderItem {
  productId: number; productName: string; productImage?: string;
  quantity: number; priceAtOrder: number; subtotal: number;
}





// ===== PAGINATION =====
export interface PageResponse<T> {
  content: T[]; page: number; size: number;
  totalElements: number; totalPages: number; last: boolean;
}





// ===== DASHBOARD =====
export interface DashboardStats {
  totalUsers: number;
  totalProducts: number;
  totalOrders: number;
  pendingOrders: number;
  totalRevenue: number;
  monthRevenue: number;
  lowStockProducts: number;
  // Charts
  revenueLabels: string[];
  revenueData: number[];
  newClients: number;
  returningClients: number;
  deliveredOrders: number;
  cancelledOrders: number;
}