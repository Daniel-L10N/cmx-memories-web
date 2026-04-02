"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useMemory, useUpdateMemory } from "@/hooks/useMemories";
import { useTypes } from "@/hooks/useTypes";
import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Breadcrumbs,
  Skeleton,
} from "@mui/material";
import { ArrowLeft, Save } from "lucide-react";

const DEFAULT_TYPES = [
  "memory",
  "idea",
  "task",
  "note",
  "decision",
  "bugfix",
  "architecture",
  "config",
  "discovery",
  "preference",
  "goal",
];

export default function EditMemoryPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const { data: memory, isLoading: memoryLoading } = useMemory(id);
  const { data: types } = useTypes();
  const updateMutation = useUpdateMemory();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [type, setType] = useState("memory");
  const [project, setProject] = useState("");

  const availableTypes = types?.map((t) => t.name) || DEFAULT_TYPES;

  useEffect(() => {
    if (memory) {
      setTitle(memory.title);
      setContent(memory.content);
      setType(memory.type);
      setProject((memory.metadata?.project as string) || "");
    }
  }, [memory]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const metadata = project ? { project } : undefined;

    await updateMutation.mutateAsync({
      id,
      data: {
        title: title.trim(),
        content: content.trim(),
        type,
        metadata,
      },
    });

    router.push(`/memories/${id}`);
  };

  if (memoryLoading) {
    return (
      <Container maxWidth="md">
        <Box sx={{ py: 3 }}>
          <Skeleton variant="text" width={120} sx={{ mb: 3 }} />
          <Skeleton variant="text" width={200} height={48} sx={{ mb: 2 }} />
          <Skeleton variant="rounded" height={60} sx={{ mb: 2 }} />
          <Skeleton variant="rounded" height={60} sx={{ mb: 2 }} />
          <Skeleton variant="rounded" height={200} sx={{ mb: 2 }} />
          <Skeleton variant="rounded" height={60} />
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="md">
      <Box sx={{ py: 3 }}>
        <Breadcrumbs sx={{ mb: 3 }}>
          <Button
            component={Link}
            href={`/memories/${id}`}
            startIcon={<ArrowLeft size={18} />}
            size="small"
          >
            Volver
          </Button>
        </Breadcrumbs>

        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Editar Memoria
        </Typography>

        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3 }}>
          <TextField
            label="Título"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Título de la memoria"
            required
            fullWidth
            sx={{ mb: 3 }}
          />

          <FormControl fullWidth sx={{ mb: 3 }}>
            <InputLabel>Tipo</InputLabel>
            <Select
              value={type}
              label="Tipo"
              onChange={(e) => setType(e.target.value)}
            >
              {availableTypes.map((t) => (
                <MenuItem key={t} value={t}>
                  {t}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <TextField
            label="Contenido"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Contenido de la memoria (soporta Markdown)..."
            required
            fullWidth
            multiline
            rows={10}
            sx={{ mb: 3 }}
          />

          <TextField
            label="Proyecto (opcional)"
            value={project}
            onChange={(e) => setProject(e.target.value)}
            placeholder="Nombre del proyecto"
            fullWidth
            sx={{ mb: 3 }}
          />

          <Box sx={{ display: "flex", gap: 2, mt: 4 }}>
            <Button
              type="submit"
              variant="contained"
              startIcon={<Save size={20} />}
              disabled={updateMutation.isPending}
            >
              Guardar Cambios
            </Button>
            <Button component={Link} href={`/memories/${id}`} variant="outlined">
              Cancelar
            </Button>
          </Box>
        </Box>
      </Box>
    </Container>
  );
}
