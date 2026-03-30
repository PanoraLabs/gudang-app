"use client";

import { motion } from "framer-motion";

interface FilterChipProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
}

export default function FilterChip({ label, isActive, onClick }: FilterChipProps) {
  return (
    <motion.button
      onClick={onClick}
      className={`flex-shrink-0 px-3.5 py-1.5 border rounded-full text-[10px] font-semibold whitespace-nowrap transition-colors lowercase min-h-[32px] ${
        isActive
          ? "bg-flare-dim border-flare/40 text-flare"
          : "border-border/70 text-text-muted hover:border-border"
      }`}
      whileTap={{ scale: 0.95 }}
    >
      {label}
    </motion.button>
  );
}
