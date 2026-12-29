import { apiClient } from '@/lib/api/client';
import { ProductType } from '@/types/ProductType';

export class ProductService {
  private static readonly BASE_PATH = '/products';

  /**
   * Get all products
   */
  static async getProducts(): Promise<ProductType[]> {
    return apiClient.get<ProductType[]>(this.BASE_PATH);
  }

  /**
   * Get products by category
   */
  static async getProductsByCategory(categoryId: string | number): Promise<ProductType[]> {
    return apiClient.get<ProductType[]>(`${this.BASE_PATH}?categoryId=${categoryId}`);
  }

  /**
   * Get product by ID
   */
  static async getProductById(id: string | number): Promise<ProductType> {
    return apiClient.get<ProductType>(`${this.BASE_PATH}/${id}`);
  }

  /**
   * Create new product (admin only)
   */
  static async createProduct(product: Omit<ProductType, 'id'>): Promise<ProductType> {
    return apiClient.post<ProductType>(this.BASE_PATH, product);
  }

  /**
   * Update product (admin only)
   */
  static async updateProduct(id: string | number, product: Partial<ProductType>): Promise<ProductType> {
    return apiClient.put<ProductType>(`${this.BASE_PATH}/${id}`, product);
  }

  /**
   * Delete product (admin only)
   */
  static async deleteProduct(id: string | number): Promise<void> {
    return apiClient.delete<void>(`${this.BASE_PATH}/${id}`);
  }
}

export default ProductService;
