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
      className={`flex-shrink-0 px-4 py-1.5 border rounded-full text-[11px] font-semibold whitespace-nowrap transition-colors lowercase ${
        isActive
          ? "bg-flare-dim border-flare/40 text-flare"
          : "border-border text-text-muted hover:border-border-active"
      }`}
      whileTap={{ scale: 0.95 }}
    >
      {label}
    </motion.button>
  );
}
