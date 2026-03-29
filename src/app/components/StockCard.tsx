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
  fillColor?: "cyan" | "amber" | "green" | "red";
}

const statusMap: Record<string, { text: string; type: "optimal" | "baru" | "perhatian" | "kritis" }> = {
  optimal: { text: "Optimal", type: "optimal" },
  baru: { text: "Baru Masuk", type: "baru" },
  perhatian: { text: "Perhatian", type: "perhatian" },
  kritis: { text: "Kritis", type: "kritis" },
};

const moistureColorMap: Record<string, "green" | "amber" | "red"> = {
  good: "green",
  warning: "amber",
  bad: "red",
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
  fillColor = "cyan",
}: StockCardProps) {
  const statusInfo = statusMap[status];

  return (
    <motion.div
      className="bg-surface2 border border-border rounded-card overflow-hidden cursor-pointer tap-active"
      whileTap={{ scale: 0.99 }}
      whileHover={{ borderColor: "rgba(100, 180, 255, 0.28)" }}
    >
      {/* Header */}
      <div className="p-4 flex items-center gap-3">
        <span className="text-[28px]">{emoji}</span>
        <div className="flex-1">
          <div className="font-heading text-[17px] font-bold">{name}</div>
          <div className="text-[11px] text-text-muted mt-0.5">
            {slot} · {date}
          </div>
        </div>
        <StatusBadge type={statusInfo.type}>{statusInfo.text}</StatusBadge>
      </div>

      {/* Progress Bar */}
      <div className="px-4 mb-0.5">
        <ProgressBar
          percentage={fillPercentage}
          color={fillColor}
          height="sm"
        />
      </div>

      {/* Footer Stats */}
      <div className="px-4 py-3 flex justify-between">
        <div>
          <div className="text-[9px] text-text-faint font-mono tracking-widest uppercase mb-0.5">
            Stok
          </div>
          <div className="font-heading text-[15px] font-bold text-cyan">
            {stockVolume}
          </div>
        </div>
        <div>
          <div className="text-[9px] text-text-faint font-mono tracking-widest uppercase mb-0.5">
            Kadar Air
          </div>
          <div
            className={`font-heading text-[15px] font-bold text-${moistureColorMap[moistureStatus]}`}
          >
            {moisture}
          </div>
        </div>
        <div>
          <div className="text-[9px] text-text-faint font-mono tracking-widest uppercase mb-0.5">
            Nilai
          </div>
          <div className="font-heading text-[15px] font-bold text-amber">
            {value}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
