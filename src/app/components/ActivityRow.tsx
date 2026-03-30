"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface ActivityRowProps {
  icon: LucideIcon;
  iconBg: "teal" | "amber" | "green" | "red" | "purple" | "flare" | "warning";
  title: string;
  subtitle: string;
  value: string;
  valueColor: "teal" | "amber" | "green" | "red" | "purple" | "flare" | "warning";
  time: string;
}

const bgColors = {
  teal: "bg-teal-dim",
  amber: "bg-amber-dim",
  green: "bg-green-dim",
  red: "bg-red-dim",
  purple: "bg-purple-dim",
  flare: "bg-flare-dim",
  warning: "bg-warning-dim",
};

const iconColors = {
  teal: "text-teal",
  amber: "text-amber",
  green: "text-green",
  red: "text-red",
  purple: "text-purple",
  flare: "text-flare",
  warning: "text-warning",
};

const valueColors = {
  teal: "text-teal",
  amber: "text-amber",
  green: "text-green",
  red: "text-red",
  purple: "text-purple",
  flare: "text-flare",
  warning: "text-warning",
};

export default function ActivityRow({
  icon: Icon,
  iconBg,
  title,
  subtitle,
  value,
  valueColor,
  time,
}: ActivityRowProps) {
  return (
    <motion.div
      className="bg-surface/80 backdrop-blur-sm border border-border/70 rounded-xl p-3 flex items-center gap-3 cursor-pointer tap-active touch-target"
      whileTap={{ scale: 0.98 }}
    >
      {/* Icon */}
      <div
        className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${bgColors[iconBg]}`}
      >
        <Icon size={18} className={iconColors[iconBg]} strokeWidth={1.8} />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="text-[12px] font-semibold truncate lowercase leading-tight">{title}</div>
        <div className="text-[10px] text-text-muted truncate mt-0.5">{subtitle}</div>
      </div>

      {/* Value & Time */}
      <div className="text-right flex-shrink-0 min-w-[60px]">
        <div className={`font-heading text-sm font-bold leading-tight ${valueColors[valueColor]}`}>
          {value}
        </div>
        <div className="text-[9px] text-text-faint font-mono mt-1">{time}</div>
      </div>
    </motion.div>
  );
}
