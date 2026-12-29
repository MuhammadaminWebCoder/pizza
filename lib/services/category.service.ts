import { apiClient } from '@/lib/api/client';
import { CategoryType } from '@/types/CategoryType';

export class CategoryService {
  private static readonly BASE_PATH = '/categories';

  /**
   * Get all categories
   */
  static async getCategories(): Promise<CategoryType[]> {
    return apiClient.get<CategoryType[]>(this.BASE_PATH);
  }

  /**
   * Get category by ID
   */
  static async getCategoryById(id: string | number): Promise<CategoryType> {
    return apiClient.get<CategoryType>(`${this.BASE_PATH}/${id}`);
  }

  /**
   * Create new category (admin only)
   */
  static async createCategory(category: Omit<CategoryType, 'id'>): Promise<CategoryType> {
    return apiClient.post<CategoryType>(this.BASE_PATH, category);
  }

  /**
   * Update category (admin only)
   */
  static async updateCategory(id: string | number, category: Partial<CategoryType>): Promise<CategoryType> {
    return apiClient.put<CategoryType>(`${this.BASE_PATH}/${id}`, category);
  }

  /**
   * Delete category (admin only)
   */
  static async deleteCategory(id: string | number): Promise<void> {
    return apiClient.delete<void>(`${this.BASE_PATH}/${id}`);
  }
}

export default CategoryService;
