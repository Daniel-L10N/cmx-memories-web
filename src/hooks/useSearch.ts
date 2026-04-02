import { useState, useCallback, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import type { Memory } from '@/types';

export function useSearch() {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');

  // Debounce de 300ms
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  const { data, isLoading, error } = useQuery<Memory[]>({
    queryKey: ['search', debouncedQuery],
    queryFn: () => api.memories.search(debouncedQuery),
    enabled: debouncedQuery.length > 0,
  });

  const handleSearch = useCallback((value: string) => {
    setQuery(value);
  }, []);

  return {
    query,
    results: data || [],
    isLoading,
    error,
    isSearching: debouncedQuery.length > 0,
    onSearch: handleSearch,
  };
}
