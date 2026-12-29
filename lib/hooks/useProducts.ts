import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { ProductService } from '@/lib/services';
import { ProductType } from '@/types/ProductType';

export const useProducts = (): UseQueryResult<ProductType[], Error> => {
  return useQuery({
    queryKey: ['products'],
    queryFn: ProductService.getProducts,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (updated from cacheTime)
  });
};

export const useProductsByCategory = (categoryId: string | number | null): UseQueryResult<ProductType[], Error> => {
  return useQuery({
    queryKey: ['products', 'category', categoryId],
    queryFn: () => categoryId ? ProductService.getProductsByCategory(categoryId) : ProductService.getProducts(),
    enabled: true, // Always enabled - let the queryFn handle the logic
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000, // Updated from cacheTime to gcTime
  });
};

export const useProduct = (id: string | number): UseQueryResult<ProductType, Error> => {
  return useQuery({
    queryKey: ['products', id],
    queryFn: () => ProductService.getProductById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000, // Updated from cacheTime to gcTime
  });
};
