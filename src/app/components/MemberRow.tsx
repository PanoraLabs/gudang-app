"use client";

import { motion } from "framer-motion";

interface MemberRowProps {
  initial: string;
  name: string;
  location: string;
  landSize: string;
  info: string;
  harvest: string;
  kycStatus: "verified" | "pending" | "unverified";
  gradient: "teal" | "green" | "amber" | "purple" | "red" | "flare";
}

const statusConfig = {
  verified: { text: "KYC ✓", color: "text-green" },
  pending: { text: "Pending", color: "text-amber" },
  unverified: { text: "KYC ✗", color: "text-red" },
};

const gradientClasses: Record<string, string> = {
  teal: "bg-teal",
  green: "bg-green",
  amber: "bg-amber",
  purple: "bg-purple",
  red: "bg-red",
  flare: "bg-flare",
};

export default function MemberRow({
  initial,
  name,
  location,
  landSize,
  info,
  harvest,
  kycStatus,
  gradient,
}: MemberRowProps) {
  const status = statusConfig[kycStatus];

  return (
    <motion.div
      className="bg-surface/80 backdrop-blur-sm border border-border/70 rounded-xl p-3 flex items-center gap-3 cursor-pointer tap-active touch-target"
      whileTap={{ scale: 0.98 }}
    >
      {/* Avatar */}
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center font-heading text-base font-bold text-white flex-shrink-0 shadow-sm ${gradientClasses[gradient]}`}
      >
        {initial}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="text-[13px] font-semibold truncate leading-tight">{name}</div>
        <div className="text-[11px] text-text-muted truncate mt-0.5">
          {location} · {landSize} · {info}
        </div>
      </div>

      {/* Right Side */}
      <div className="text-right flex-shrink-0 min-w-[50px]">
        <div className="font-heading text-sm font-bold text-teal">
          {harvest}
        </div>
        <div className={`text-[10px] mt-0.5 ${status.color}`}>{status.text}</div>
      </div>
    </motion.div>
  );
}
