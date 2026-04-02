"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { useMemory, useDeleteMemory } from "@/hooks/useMemories";
import { formatDateTime } from "@/lib/utils";
import {
  Container,
  Box,
  Typography,
  Chip,
  Button,
  Card,
  CardContent,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Skeleton,
  Breadcrumbs,
  Divider,
  Alert,
} from "@mui/material";
import {
  ArrowLeft,
  Trash2,
  Edit,
  Calendar,
  FolderOpen,
} from "lucide-react";

export default function MemoryDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const { data: memory, isLoading, error } = useMemory(id);
  const deleteMutation = useDeleteMemory();

  const handleDelete = async () => {
    await deleteMutation.mutateAsync(id);
    router.push("/memories");
  };

  if (isLoading) {
    return (
      <Container maxWidth="lg">
        <Box sx={{ py: 3 }}>
          <Skeleton variant="text" width={120} sx={{ mb: 3 }} />
          <Skeleton variant="text" width="60%" height={48} sx={{ mb: 2 }} />
          <Skeleton variant="text" width={200} sx={{ mb: 4 }} />
          <Box sx={{ display: "flex", gap: 2, mb: 4 }}>
            <Skeleton variant="rounded" width={100} height={36} />
            <Skeleton variant="rounded" width={100} height={36} />
          </Box>
          <Card>
            <CardContent>
              <Skeleton variant="text" />
              <Skeleton variant="text" />
              <Skeleton variant="text" width="80%" />
            </CardContent>
          </Card>
        </Box>
      </Container>
    );
  }

  if (error || !memory) {
    return (
      <Container maxWidth="lg">
        <Box sx={{ py: 8, textAlign: "center" }}>
          <Alert severity="error" sx={{ mb: 2 }}>
            Memoria no encontrada
          </Alert>
          <Button component={Link} href="/memories" variant="outlined">
            Volver
          </Button>
        </Box>
      </Container>
    );
  }

  const metadata = memory.metadata as Record<string, string> | undefined;
  const project = metadata?.project;

  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 3 }}>
        <Breadcrumbs sx={{ mb: 3 }}>
          <Button
            component={Link}
            href="/memories"
            startIcon={<ArrowLeft size={18} />}
            size="small"
          >
            Memorias
          </Button>
        </Breadcrumbs>

        <Box sx={{ mb: 4 }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2, flexWrap: "wrap", gap: 2 }}>
            <Typography variant="h4" fontWeight="bold">
              {memory.title}
            </Typography>
            <Chip label={memory.type} color="primary" variant="outlined" />
          </Box>

          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3, color: "text.secondary" }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <Calendar size={16} />
              <Typography variant="body2">Creada: {formatDateTime(memory.created_at)}</Typography>
            </Box>
            {memory.updated_at !== memory.created_at && (
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                <Calendar size={16} />
                <Typography variant="body2">Actualizada: {formatDateTime(memory.updated_at)}</Typography>
              </Box>
            )}
            {project && (
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                <FolderOpen size={16} />
                <Typography variant="body2">{project}</Typography>
              </Box>
            )}
          </Box>
        </Box>

        <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
          <Button
            component={Link}
            href={`/memories/${id}/edit`}
            variant="outlined"
            startIcon={<Edit size={18} />}
          >
            Editar
          </Button>
          <Button
            variant="outlined"
            color="error"
            startIcon={<Trash2 size={18} />}
            onClick={() => setDeleteDialogOpen(true)}
          >
            Eliminar
          </Button>
        </Box>

        <Divider sx={{ mb: 3 }} />

        <Card>
          <CardContent>
            <Box
              sx={{
                "& h1, & h2, & h3, & h4, & h5, & h6": { mt: 3, mb: 2, fontWeight: 600 },
                "& p": { mb: 2 },
                "& ul, & ol": { pl: 3, mb: 2 },
                "& code": { bgcolor: "action.hover", px: 0.5, borderRadius: 1 },
                "& pre": { bgcolor: "action.hover", p: 2, borderRadius: 1, overflowX: "auto" },
              }}
            >
              <ReactMarkdown>{memory.content}</ReactMarkdown>
            </Box>
          </CardContent>
        </Card>
      </Box>

      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Eliminar memoria?</DialogTitle>
        <DialogContent>
          <Typography>
            Esta accion no se puede deshacer. La memoria &quot;{memory.title}&quot; sera eliminada permanentemente.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancelar</Button>
          <Button
            onClick={handleDelete}
            color="error"
            variant="contained"
            disabled={deleteMutation.isPending}
          >
            Eliminar
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}
