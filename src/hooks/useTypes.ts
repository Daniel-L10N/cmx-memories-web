import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';

export function useTypes() {
  return useQuery({
    queryKey: ['types'],
    queryFn: () => api.types.list(),
  });
}
