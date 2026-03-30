"use client";

import { motion } from "framer-motion";
import StatusBadge from "./StatusBadge";
import ProgressBar from "./ProgressBar";

interface StockCardProps {
  emoji: string;
  name: string;
  slot: string;
  date: string;
  status: "optimal" | "baru" | "perhatian" | "kritis";
  stockVolume: string;
  moisture: string;
  moistureStatus: "good" | "warning" | "bad";
  value: string;
  fillPercentage: number;
  fillColor?: "teal" | "amber" | "green" | "red" | "flare";
}

const statusMap: Record<string, { text: string; type: "optimal" | "baru" | "perhatian" | "kritis" }> = {
  optimal: { text: "optimal", type: "optimal" },
  baru: { text: "baru masuk", type: "baru" },
  perhatian: { text: "perhatian", type: "perhatian" },
  kritis: { text: "kritis", type: "kritis" },
};

const moistureColorMap: Record<string, "green" | "amber" | "red"> = {
  good: "green",
  warning: "amber",
  bad: "red",
};

const colorClasses = {
  teal: "text-teal",
  amber: "text-amber",
  green: "text-green",
  red: "text-red",
  flare: "text-flare",
};

export default function StockCard({
  emoji,
  name,
  slot,
  date,
  status,
  stockVolume,
  moisture,
  moistureStatus,
  value,
  fillPercentage,
  fillColor = "teal",
}: StockCardProps) {
  const statusInfo = statusMap[status];

  return (
    <motion.div
      className="bg-surface/90 backdrop-blur-sm border border-border/70 rounded-xl overflow-hidden cursor-pointer tap-active"
      whileTap={{ scale: 0.98 }}
    >
      {/* Header */}
      <div className="p-3.5 flex items-center gap-3">
        <span className="text-[26px]">{emoji}</span>
        <div className="flex-1 min-w-0">
          <div className="font-heading text-base font-bold lowercase truncate">{name}</div>
          <div className="text-[11px] text-text-muted mt-0.5">
            {slot} · {date}
          </div>
        </div>
        <StatusBadge type={statusInfo.type}>{statusInfo.text}</StatusBadge>
      </div>

      {/* Progress Bar */}
      <div className="px-3.5 mb-1">
        <ProgressBar
          percentage={fillPercentage}
          color={fillColor}
          height="sm"
        />
      </div>

      {/* Footer Stats */}
      <div className="px-3.5 py-2.5 flex justify-between">
        <div className="flex-1">
          <div className="text-[9px] text-text-faint font-mono tracking-wide uppercase mb-0.5">
            stok
          </div>
          <div className="font-heading text-sm font-bold text-teal">
            {stockVolume}
          </div>
        </div>
        <div className="flex-1 text-center">
          <div className="text-[9px] text-text-faint font-mono tracking-wide uppercase mb-0.5">
            kadar air
          </div>
          <div
            className={`font-heading text-sm font-bold text-${moistureColorMap[moistureStatus]}`}
          >
            {moisture}
          </div>
        </div>
        <div className="flex-1 text-right">
          <div className="text-[9px] text-text-faint font-mono tracking-wide uppercase mb-0.5">
            nilai
          </div>
          <div className="font-heading text-sm font-bold text-amber">
            {value}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
