"use client";

import Link from "next/link";
import {
  Card,
  CardContent,
  Typography,
  Chip,
  Box,
  Skeleton,
} from "@mui/material";
import { formatDate, extractContentPreview } from "@/lib/utils";
import type { Memory } from "@/types";
import { Calendar } from "lucide-react";

interface MemoryCardProps {
  memory: Memory;
}

export function MemoryCard({ memory }: MemoryCardProps) {
  const preview = extractContentPreview(memory.content, 140);

  return (
    <Card
      component={Link}
      href={`/memories/${memory.id}`}
      sx={{
        height: "100%",
        textDecoration: "none",
        transition: "all 0.2s",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: 4,
        },
      }}
    >
      <CardContent>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
          <Typography
            variant="h6"
            component="h3"
            sx={{
              fontWeight: 600,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              flex: 1,
              mr: 1,
            }}
          >
            {memory.title}
          </Typography>
          <Chip label={memory.type} size="small" color="primary" variant="outlined" />
        </Box>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mb: 2,
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {preview}
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Calendar size={14} style={{ opacity: 0.5 }} />
          <Typography variant="caption" color="text.secondary">
            {formatDate(memory.created_at)}
          </Typography>
          {memory.metadata && (memory.metadata as Record<string, string>).project && (
            <Chip
              label={(memory.metadata as Record<string, string>).project}
              size="small"
              sx={{ ml: "auto" }}
            />
          )}
        </Box>
      </CardContent>
    </Card>
  );
}

export function MemoryCardSkeleton() {
  return (
    <Card>
      <CardContent>
        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
          <Skeleton variant="text" width="70%" height={32} />
          <Skeleton variant="rounded" width={60} height={24} />
        </Box>
        <Skeleton variant="text" width="100%" />
        <Skeleton variant="text" width="85%" />
        <Skeleton variant="text" width="60%" />
        <Box sx={{ display: "flex", gap: 1, mt: 2 }}>
          <Skeleton variant="text" width={80} />
        </Box>
      </CardContent>
    </Card>
  );
}
