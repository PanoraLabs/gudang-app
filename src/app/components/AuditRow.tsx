"use client";

import { motion } from "framer-motion";

interface AuditRowProps {
  type: "purple" | "teal" | "amber" | "green" | "red";
  title: string;
  timestamp: string;
  hash: string;
}

const typeColors = {
  purple: "bg-purple",
  teal: "bg-teal",
  amber: "bg-amber",
  green: "bg-green",
  red: "bg-red",
};

export default function AuditRow({ type, title, timestamp, hash }: AuditRowProps) {
  return (
    <motion.div
      className="px-3.5 py-2.5 border-b border-border/60 last:border-b-0 flex items-center gap-2.5"
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${typeColors[type]}`} />
      <div className="flex-1 min-w-0">
        <div className="text-[11px] font-semibold truncate lowercase leading-tight">{title}</div>
        <div className="text-[9px] text-text-muted font-mono tracking-wide mt-0.5">
          {timestamp}
        </div>
      </div>
      <div className="font-mono text-[9px] text-purple flex-shrink-0">{hash}</div>
    </motion.div>
  );
}
