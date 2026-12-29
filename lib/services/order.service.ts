import { apiClient } from '@/lib/api/client';
import { ProductType } from '@/types/ProductType';

export interface OrderItem extends ProductType {
  quantity: number;
  sizeId: number;
  typeId: number;
}

export interface Order {
  id: string;
  items: OrderItem[];
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered' | 'cancelled';
  customerInfo: {
    name: string;
    phone: string;
    address: string;
    email?: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface CreateOrderRequest {
  items: OrderItem[];
  customerInfo: {
    name: string;
    phone: string;
    address: string;
    email?: string;
  };
}

export class OrderService {
  private static readonly BASE_PATH = '/orders';

  /**
   * Create new order
   */
  static async createOrder(orderData: CreateOrderRequest): Promise<Order> {
    const now = new Date().toISOString();
    return apiClient.post<Order>(this.BASE_PATH, {
      ...orderData,
      totalPrice: this.calculateOrderTotal(orderData.items),
      status: 'pending',
      createdAt: now,
      updatedAt: now,
    });
  }

  /**
   * Get user orders
   */
  static async getUserOrders(): Promise<Order[]> {
    return apiClient.get<Order[]>(`${this.BASE_PATH}/user`);
  }

  /**
   * Get order by ID
   */
  static async getOrderById(id: string): Promise<Order> {
    return apiClient.get<Order>(`${this.BASE_PATH}/${id}`);
  }

  /**
   * Update order status (admin only)
   */
  static async updateOrderStatus(id: string, status: Order['status']): Promise<Order> {
    return apiClient.patch<Order>(`${this.BASE_PATH}/${id}/status`, { status });
  }

  /**
   * Cancel order
   */
  static async cancelOrder(id: string): Promise<Order> {
    return apiClient.patch<Order>(`${this.BASE_PATH}/${id}/cancel`);
  }

  /**
   * Get all orders (admin only)
   */
  static async getAllOrders(): Promise<Order[]> {
    return apiClient.get<Order[]>(`${this.BASE_PATH}/admin`);
  }

  /**
   * Calculate order total
   */
  static calculateOrderTotal(items: OrderItem[]): number {
    return items.reduce((total, item) => {
      return total + (item.price * item.quantity);
    }, 0);
  }
}

export default OrderService;
