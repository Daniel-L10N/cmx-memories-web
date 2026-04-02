import type { Memory, MemoryInput, MemoryType, HealthStatus } from '@/types';

// Usar el proxy de Next.js con el prefijo correcto
const API_BASE = '/cmx-memories/api/proxy';

async function fetchAPI<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`API Error ${response.status}: ${error}`);
  }

  if (response.status === 204) {
    return {} as T;
  }

  return response.json();
}

export const api = {
  memories: {
    list: (params?: { type?: string; limit?: number }) => {
      const query = new URLSearchParams();
      if (params?.type) query.set('type', params.type);
      if (params?.limit) query.set('limit', String(params.limit));
      const qs = query.toString();
      return fetchAPI<{ memories: Memory[]; total: number }>(`/api/memories${qs ? '?' + qs : ''}`);
    },
    get: (id: string) => fetchAPI<Memory>(`/api/memories/${id}`),
    create: (data: MemoryInput) =>
      fetchAPI<Memory>('/api/memories', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    update: (id: string, data: MemoryInput) =>
      fetchAPI<Memory>(`/api/memories/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      }),
    delete: (id: string) =>
      fetchAPI<void>(`/api/memories/${id}`, { method: 'DELETE' }),
    search: (query: string, params?: { type?: string; limit?: number }) => {
      const searchParams = new URLSearchParams({ q: query });
      if (params?.type) searchParams.set('type', params.type);
      if (params?.limit) searchParams.set('limit', String(params.limit));
      return fetchAPI<Memory[]>(`/api/memories/search?${searchParams.toString()}`);
    },
  },
  types: {
    list: () => fetchAPI<MemoryType[]>('/api/types'),
  },
  health: () => fetchAPI<HealthStatus>('/health'),
};
