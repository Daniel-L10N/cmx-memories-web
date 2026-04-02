"use client";

import { Chip, Box } from "@mui/material";
import type { MemoryType } from "@/types";

interface TypeFilterProps {
  types: MemoryType[];
  selectedType: string | null;
  onSelect: (type: string | null) => void;
}

export function TypeFilter({ types, selectedType, onSelect }: TypeFilterProps) {
  const availableTypes = types.length > 0
    ? types.map((t) => t.name)
    : ["memory", "idea", "task", "note", "decision", "bugfix", "architecture", "config", "discovery", "preference", "goal"];

  return (
    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
      <Chip
        label="Todos"
        onClick={() => onSelect(null)}
        color={selectedType === null ? "primary" : "default"}
        variant={selectedType === null ? "filled" : "outlined"}
      />
      {availableTypes.map((type) => (
        <Chip
          key={type}
          label={type}
          onClick={() => onSelect(type === selectedType ? null : type)}
          color={selectedType === type ? "primary" : "default"}
          variant={selectedType === type ? "filled" : "outlined"}
          sx={{
            ...(selectedType === type && {
              outline: "2px solid",
              outlineColor: "primary.main",
              outlineOffset: "-2px",
            }),
          }}
        />
      ))}
    </Box>
  );
}
