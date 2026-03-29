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
    <div className="px-5 py-5 flex items-center justify-between">
      <div>
        <div className="font-mono text-[9px] tracking-[0.22em] uppercase text-text-muted mb-1">
          {eyebrow}
        </div>
        <div className="font-heading text-2xl font-bold leading-tight lowercase">
          {title}
          {highlight && <span className="text-flare"> {highlight}</span>}
        </div>
      </div>
      {actionLabel && (
        <motion.button
          onClick={onAction}
          className={`px-4 py-2 border rounded-lg text-[11px] font-bold tracking-wider ${actionStyles[actionVariant]}`}
          whileTap={{ scale: 0.97 }}
        >
          {actionLabel}
        </motion.button>
      )}
    </div>
  );
}
