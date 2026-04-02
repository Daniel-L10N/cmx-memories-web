"use client";

import { Grid } from "@mui/material";
import { MemoryCard, MemoryCardSkeleton } from "./MemoryCard";
import type { Memory } from "@/types";
import { Box, Typography } from "@mui/material";
import { FileText } from "lucide-react";

interface MemoryListProps {
  memories: Memory[];
  isLoading?: boolean;
  emptyMessage?: string;
}

export function MemoryList({ memories, isLoading, emptyMessage = "No hay memorias" }: MemoryListProps) {
  if (isLoading) {
    return (
      <Grid container spacing={3}>
        {Array.from({ length: 6 }).map((_, i) => (
          <Grid key={i} xs={12} sm={6} md={4}>
            <MemoryCardSkeleton />
          </Grid>
        ))}
      </Grid>
    );
  }

  if (memories.length === 0) {
    return (
      <Box
        sx={{
          textAlign: "center",
          py: 8,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 2,
        }}
      >
        <FileText size={48} style={{ opacity: 0.3 }} />
        <Typography color="text.secondary">{emptyMessage}</Typography>
      </Box>
    );
  }

  return (
    <Grid container spacing={3}>
      {memories.map((memory) => (
        <Grid key={memory.id} xs={12} sm={6} md={4}>
          <MemoryCard memory={memory} />
        </Grid>
      ))}
    </Grid>
  );
}
