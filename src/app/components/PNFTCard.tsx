"use client";

import { motion } from "framer-motion";
import StatusBadge from "./StatusBadge";

interface PNFTCardProps {
  id: string;
  emoji: string;
  name: string;
  petani: string;
  slot: string;
  status: "aktif" | "dijaminkan" | "pending";
  volume: string;
  collateralValue: string;
  pricePerKg: string;
  txHash?: string;
  loanInfo?: string;
  actionLabel?: string;
  onAction?: () => void;
}

const statusMap: Record<string, { text: string; type: "aktif" | "dijaminkan" | "pending" }> = {
  aktif: { text: "aktif", type: "aktif" },
  dijaminkan: { text: "dijaminkan", type: "dijaminkan" },
  pending: { text: "pending", type: "pending" },
};

export default function PNFTCard({
  id,
  emoji,
  name,
  petani,
  slot,
  status,
  volume,
  collateralValue,
  pricePerKg,
  txHash,
  loanInfo,
  actionLabel,
  onAction,
}: PNFTCardProps) {
  const statusInfo = statusMap[status];

  const getActionStyle = () => {
    switch (status) {
      case "dijaminkan":
        return "bg-purple-dim text-purple border-purple/30";
      case "pending":
        return "bg-green-dim text-green border-green/30";
      default:
        return "bg-amber-dim text-amber border-amber/30";
    }
  };

  return (
    <motion.div
      className="bg-surface/90 backdrop-blur-sm border border-border/70 rounded-xl overflow-hidden cursor-pointer tap-active"
      whileTap={{ scale: 0.98 }}
    >
      {/* Top Section */}
      <div className="p-3.5 flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-purple-dim border border-purple/25 flex items-center justify-center text-[20px] flex-shrink-0">
          {emoji}
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-mono text-[9px] tracking-wide text-purple mb-0.5">
            #{id}
          </div>
          <div className="font-heading text-base font-bold truncate lowercase">{name}</div>
          <div className="text-[11px] text-text-muted mt-0.5">
            petani: {petani} · {slot}
          </div>
        </div>
        <StatusBadge type={statusInfo.type}>{statusInfo.text}</StatusBadge>
      </div>

      {/* Grid Stats */}
      <div className="px-3.5 pb-3 grid grid-cols-3 gap-2">
        <div>
          <div className="text-[8px] text-text-faint font-mono tracking-wide uppercase mb-0.5">
            volume
          </div>
          <div className="font-heading text-sm font-bold text-teal">{volume}</div>
        </div>
        <div>
          <div className="text-[8px] text-text-faint font-mono tracking-wide uppercase mb-0.5">
            nilai agunan
          </div>
          <div className="font-heading text-sm font-bold text-amber">
            {collateralValue}
          </div>
        </div>
        <div>
          <div className="text-[8px] text-text-faint font-mono tracking-wide uppercase mb-0.5">
            harga/kg
          </div>
          <div className="font-heading text-sm font-bold text-green">
            {pricePerKg}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-3.5 py-2.5 border-t border-border/70 flex justify-between items-center">
        <div className="font-mono text-[9px] text-text-muted truncate pr-2">
          {loanInfo ? (
            <span>{loanInfo}</span>
          ) : (
            <span>
              tx: <span className="text-purple">{txHash}</span>
            </span>
          )}
        </div>
        {actionLabel && (
          <motion.button
            onClick={(e) => {
              e.stopPropagation();
              onAction?.();
            }}
            className={`px-3 py-1.5 rounded-md text-[10px] font-bold border flex-shrink-0 ${getActionStyle()}`}
            whileTap={{ scale: 0.95 }}
          >
            {actionLabel}
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
