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
  aktif: { text: "Aktif", type: "aktif" },
  dijaminkan: { text: "Dijaminkan", type: "dijaminkan" },
  pending: { text: "Pending", type: "pending" },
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
      className="bg-gradient-to-br from-surface2 to-[#0f1620] border border-border rounded-card overflow-hidden cursor-pointer tap-active"
      whileTap={{ scale: 0.99 }}
      whileHover={{ borderColor: "rgba(155, 114, 232, 0.4)" }}
    >
      {/* Top Section */}
      <div className="p-4 flex items-start gap-3.5">
        <div className="w-11 h-11 rounded-xl bg-purple-dim border border-purple/25 flex items-center justify-center text-[22px] flex-shrink-0">
          {emoji}
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-mono text-[10px] tracking-widest text-purple mb-1">
            # {id}
          </div>
          <div className="font-heading text-lg font-bold truncate">{name}</div>
          <div className="text-[11px] text-text-muted">
            Petani: {petani} · {slot}
          </div>
        </div>
        <StatusBadge type={statusInfo.type}>{statusInfo.text}</StatusBadge>
      </div>

      {/* Grid Stats */}
      <div className="px-4 pb-3.5 grid grid-cols-3 gap-3">
        <div>
          <div className="text-[9px] text-text-faint font-mono tracking-widest uppercase mb-0.5">
            Volume
          </div>
          <div className="font-heading text-sm font-bold text-cyan">{volume}</div>
        </div>
        <div>
          <div className="text-[9px] text-text-faint font-mono tracking-widest uppercase mb-0.5">
            Nilai Agunan
          </div>
          <div className="font-heading text-sm font-bold text-amber">
            {collateralValue}
          </div>
        </div>
        <div>
          <div className="text-[9px] text-text-faint font-mono tracking-widest uppercase mb-0.5">
            Harga/kg
          </div>
          <div className="font-heading text-sm font-bold text-green">
            {pricePerKg}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-border flex justify-between items-center">
        <div className="font-mono text-[9px] text-text-muted">
          {loanInfo ? (
            <span>{loanInfo}</span>
          ) : (
            <span>
              Tx: <span className="text-purple">{txHash}</span>
            </span>
          )}
        </div>
        {actionLabel && (
          <motion.button
            onClick={(e) => {
              e.stopPropagation();
              onAction?.();
            }}
            className={`px-3.5 py-1.5 rounded-md text-[11px] font-bold border ${getActionStyle()}`}
            whileTap={{ scale: 0.95 }}
          >
            {actionLabel}
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
