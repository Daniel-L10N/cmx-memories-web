'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { TypeFilter } from '@/components/filters/TypeFilter';
import { MemoryList } from '@/components/memories/MemoryList';
import { useMemories } from '@/hooks/useMemories';
import { useTypes } from '@/hooks/useTypes';
import { useSearch } from '@/hooks/useSearch';
import { Button, Box, Container, Typography, TextField, InputAdornment, Skeleton } from '@mui/material';
import { Plus, Filter, Search } from 'lucide-react';
import Link from 'next/link';

function MemoriesContent() {
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const searchParams = useSearchParams();

  const initialSearch = searchParams.get('search') || '';
  const { query, results, isLoading: searchLoading, onSearch, isSearching } = useSearch();

  useEffect(() => {
    if (initialSearch) {
      onSearch(initialSearch);
    }
  }, [initialSearch, onSearch]);

  const { data: memories, isLoading: memoriesLoading } = useMemories(
    selectedType ? { type: selectedType } : undefined
  );
  const { data: types } = useTypes();

  const displayMemories = isSearching ? results : memories || [];
  const isLoading = isSearching ? searchLoading : memoriesLoading;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      onSearch(searchInput.trim());
    }
  };

  return (
    <Container maxWidth='lg'>
      <Box sx={{ mb: 4 }}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'stretch', sm: 'center' },
            gap: 2,
            mb: 3,
          }}
        >
          <Box>
            <Typography variant='h4' fontWeight='bold' gutterBottom>
              {isSearching ? 'Resultados de búsqueda' : 'Memorias'}
            </Typography>
            <Typography variant='body2' color='text.secondary'>
              {isSearching
                ? `${results.length} resultados para "${query}"`
                : `${displayMemories.length} memorias`}
            </Typography>
          </Box>
          <Button
            component={Link}
            href='/memories/new'
            variant='contained'
            startIcon={<Plus size={20} />}
          >
            Nueva Memoria
          </Button>
        </Box>

        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <TextField
            placeholder='Buscar memorias...'
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch(e)}
            size='small'
            InputProps={{
              startAdornment: (
                <InputAdornment position='start'>
                  <Search size={20} />
                </InputAdornment>
              ),
            }}
            sx={{ minWidth: 250 }}
          />
          <Button
            variant='outlined'
            startIcon={<Filter size={18} />}
            onClick={() => setShowFilters(!showFilters)}
          >
            Filtros
          </Button>
        </Box>
      </Box>

      {showFilters && (
        <Box sx={{ mb: 3 }}>
          <TypeFilter
            types={types || []}
            selectedType={selectedType}
            onSelect={setSelectedType}
          />
        </Box>
      )}

      {isLoading ? (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {[1, 2, 3, 4, 5].map((i) => (
            <Skeleton key={i} variant='rectangular' height={80} />
          ))}
        </Box>
      ) : displayMemories.length > 0 ? (
        <MemoryList memories={displayMemories} />
      ) : (
        <Box
          sx={{
            textAlign: 'center',
            py: 8,
            bgcolor: 'background.paper',
            borderRadius: 2,
          }}
        >
          <Search size={48} style={{ opacity: 0.3, marginBottom: 16 }} />
          <Typography color='text.secondary' gutterBottom>
            {isSearching ? 'No se encontraron resultados' : 'No hay memorias'}
          </Typography>
          {!isSearching && (
            <Button
              component={Link}
              href='/memories/new'
              variant='contained'
              startIcon={<Plus size={20} />}
              sx={{ mt: 2 }}
            >
              Crear primera memoria
            </Button>
          )}
        </Box>
      )}
    </Container>
  );
}

export default function MemoriesPage() {
  return (
    <Suspense fallback={<Box sx={{ p: 3 }}><Skeleton variant='rectangular' height={400} /></Box>}>
      <MemoriesContent />
    </Suspense>
  );
}
