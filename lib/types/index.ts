import { PIZZA_CONFIG } from '@/lib/constants';

// Re-export all types for easier imports
export type { ProductType } from '@/types/ProductType';
export type { CategoryType } from '@/types/CategoryType';
export type { ButtonUIType } from '@/types/ButtonUIType';

// Additional common types
export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface ErrorResponse {
  message: string;
  error: string;
  statusCode: number;
}

// Size and Type enums for better type safety
export enum PizzaSize {
  SMALL = 0,
  MEDIUM = 1,
  LARGE = 2,
}

export enum PizzaType {
  THIN = 0,
  TRADITIONAL = 1,
}

// Use constants for pizza configuration
export const PIZZA_SIZES = PIZZA_CONFIG.SIZES;
export const PIZZA_TYPES = PIZZA_CONFIG.TYPES;
