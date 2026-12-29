import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { CategoryService } from '@/lib/services';
import { CategoryType } from '@/types/CategoryType';

export const useCategories = (): UseQueryResult<CategoryType[], Error> => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: () => CategoryService.getCategories(),
    staleTime: 10 * 60 * 1000, // 10 minutes
    gcTime: 15 * 60 * 1000, // 15 minutes
  });
};

export const useCategory = (id: string | number): UseQueryResult<CategoryType, Error> => {
  return useQuery({
    queryKey: ['categories', id],
    queryFn: () => CategoryService.getCategoryById(id),
    enabled: !!id,
    staleTime: 10 * 60 * 1000,
    gcTime: 15 * 60 * 1000,
  });
};
