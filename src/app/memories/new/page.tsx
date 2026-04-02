"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCreateMemory } from "@/hooks/useMemories";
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

export default function NewMemoryPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [type, setType] = useState("memory");
  const [project, setProject] = useState("");

  const { data: types } = useTypes();
  const createMutation = useCreateMemory();

  const availableTypes = types?.map((t) => t.name) || DEFAULT_TYPES;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const metadata = project ? { project } : undefined;

    await createMutation.mutateAsync({
      title: title.trim(),
      content: content.trim(),
      type,
      metadata,
    });

    router.push("/memories");
  };

  return (
    <Container maxWidth="md">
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

        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Nueva Memoria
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
              disabled={createMutation.isPending}
            >
              Guardar
            </Button>
            <Button component={Link} href="/memories" variant="outlined">
              Cancelar
            </Button>
          </Box>
        </Box>
      </Box>
    </Container>
  );
}
