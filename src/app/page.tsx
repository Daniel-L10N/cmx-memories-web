'use client';

import Link from 'next/link';
import { useMemories } from '@/hooks/useMemories';
import { useTypes } from '@/hooks/useTypes';
import { formatDate } from '@/lib/utils';
import {
  Box,
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Chip,
  Skeleton,
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
} from '@mui/material';
import {
  ScrollText,
  Tag,
  Clock,
  TrendingUp,
  Plus,
  ArrowRight,
  FileText,
  Brain,
} from 'lucide-react';

export default function DashboardPage() {
  const { data: memories, isLoading } = useMemories();
  const { data: types } = useTypes();

  const totalMemories = memories?.length || 0;
  const typeDistribution: Record<string, number> = {};
  memories?.forEach((mem) => {
    typeDistribution[mem.type] = (typeDistribution[mem.type] || 0) + 1;
  });

  const recentMemories = memories?.slice(0, 6) || [];

  const StatCard = ({
    icon: Icon,
    title,
    value,
    bgColor,
  }: {
    icon: typeof ScrollText;
    title: string;
    value: string | number;
    bgColor: string;
  }) => (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              bgcolor: bgColor,
              color: 'primary.main',
            }}
          >
            <Icon size={24} />
          </Box>
          <Box>
            <Typography variant='body2' color='text.secondary'>
              {title}
            </Typography>
            <Typography variant='h5' fontWeight='bold'>
              {value}
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );

  return (
    <Container maxWidth='lg'>
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Box>
            <Typography variant='h4' fontWeight='bold' gutterBottom>
              Dashboard
            </Typography>
            <Typography variant='body1' color='text.secondary'>
              Resumen de tu sistema de memorias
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
      </Box>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard icon={ScrollText} title='Total Memorias' value={totalMemories} bgColor='primary.light' />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={Tag}
            title='Tipos'
            value={types?.length || Object.keys(typeDistribution).length}
            bgColor='secondary.light'
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={Clock}
            title='Ultima Actividad'
            value={memories?.[0] ? formatDate(memories[0].created_at) : 'N/A'}
            bgColor='success.light'
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={TrendingUp}
            title='Mas Usado'
            value={Object.entries(typeDistribution).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A'}
            bgColor='warning.light'
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant='h6' fontWeight='bold' gutterBottom>
                Distribucion por Tipo
              </Typography>
              {isLoading ? (
                <Skeleton variant='rectangular' height={100} />
              ) : Object.keys(typeDistribution).length > 0 ? (
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 2 }}>
                  {Object.entries(typeDistribution)
                    .sort((a, b) => b[1] - a[1])
                    .map(([type, count]) => (
                      <Chip
                        key={type}
                        label={`${type}: ${count}`}
                        color='primary'
                        variant='outlined'
                        size='small'
                      />
                    ))}
                </Box>
              ) : (
                <Typography color='text.secondary'>Sin datos</Typography>
              )}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant='h6' fontWeight='bold'>
                  Memorias Recientes
                </Typography>
                <Button
                  component={Link}
                  href='/memories'
                  endIcon={<ArrowRight size={18} />}
                  size='small'
                >
                  Ver todas
                </Button>
              </Box>
              <Divider sx={{ mb: 2 }} />
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <Skeleton key={i} variant='rectangular' height={60} sx={{ mb: 1 }} />
                ))
              ) : recentMemories.length > 0 ? (
                <List disablePadding>
                  {recentMemories.map((mem) => (
                    <ListItem
                      key={mem.id}
                      component={Link}
                      href={`/memories/${mem.id}`}
                      sx={{
                        px: 0,
                        borderRadius: 1,
                        '&:hover': { bgcolor: 'action.hover' },
                        textDecoration: 'none',
                        color: 'inherit',
                      }}
                    >
                      <ListItemIcon sx={{ minWidth: 40 }}>
                        <FileText size={20} />
                      </ListItemIcon>
                      <ListItemText
                        primary={mem.title}
                        secondary={formatDate(mem.created_at)}
                        primaryTypographyProps={{ fontWeight: 500 }}
                      />
                      <Chip label={mem.type} size='small' variant='outlined' />
                    </ListItem>
                  ))}
                </List>
              ) : (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <Brain size={48} style={{ opacity: 0.3, marginBottom: 16 }} />
                  <Typography color='text.secondary'>
                    No hay memorias aun. Crea la primera!
                  </Typography>
                  <Button
                    component={Link}
                    href='/memories/new'
                    variant='contained'
                    startIcon={<Plus size={20} />}
                    sx={{ mt: 2 }}
                  >
                    Crear Memoria
                  </Button>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
}
