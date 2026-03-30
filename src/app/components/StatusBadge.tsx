"use client";

import { motion } from "framer-motion";

type BadgeType = "optimal" | "baru" | "perhatian" | "kritis" | "aktif" | "dijaminkan" | "pending";

interface StatusBadgeProps {
  type: BadgeType;
  children: React.ReactNode;
}

const badgeStyles: Record<BadgeType, { bg: string; color: string; border: string }> = {
  optimal: {
    bg: "bg-green-dim",
    color: "text-green",
    border: "border-green/30",
  },
  baru: {
    bg: "bg-teal-dim",
    color: "text-teal",
    border: "border-teal/30",
  },
  perhatian: {
    bg: "bg-amber-dim",
    color: "text-amber",
    border: "border-amber/30",
  },
  kritis: {
    bg: "bg-red-dim",
    color: "text-red",
    border: "border-red/30",
  },
  aktif: {
    bg: "bg-green-dim",
    color: "text-green",
    border: "border-green/30",
  },
  dijaminkan: {
    bg: "bg-purple-dim",
    color: "text-purple",
    border: "border-purple/30",
  },
  pending: {
    bg: "bg-amber-dim",
    color: "text-amber",
    border: "border-amber/30",
  },
};

export default function StatusBadge({ type, children }: StatusBadgeProps) {
  const style = badgeStyles[type];

  return (
    <motion.span
      className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-full font-mono text-[8px] tracking-wide uppercase font-medium border whitespace-nowrap ${style.bg} ${style.color} ${style.border}`}
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.2 }}
    >
      {children}
    </motion.span>
  );
}
