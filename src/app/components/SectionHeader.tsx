"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  actionLabel?: string;
  onAction?: () => void;
  actionVariant?: "teal" | "flare" | "purple";
}

export default function SectionHeader({
  eyebrow,
  title,
  highlight,
  actionLabel,
  onAction,
  actionVariant = "teal",
}: SectionHeaderProps) {
  const actionStyles = {
    teal: "border-border-active bg-teal-dim text-teal",
    flare: "border-flare/30 bg-flare-dim text-flare",
    purple: "border-purple/40 bg-purple-dim text-purple",
  };

  return (
    <div className="px-4 py-4 flex items-start justify-between safe-x">
      <div className="flex-1 pr-3">
        <div className="font-mono text-[9px] tracking-[0.2em] uppercase text-text-muted mb-1">
          {eyebrow}
        </div>
        <div className="font-heading text-xl font-bold leading-tight lowercase">
          {title}
          {highlight && <span className="text-flare"> {highlight}</span>}
        </div>
      </div>
      {actionLabel && (
        <motion.button
          onClick={onAction}
          className={`px-3 py-2 border rounded-lg text-[10px] font-bold tracking-wide whitespace-nowrap min-h-[36px] tap-active ${actionStyles[actionVariant]}`}
          whileTap={{ scale: 0.95 }}
        >
          {actionLabel}
        </motion.button>
      )}
    </div>
  );
}
