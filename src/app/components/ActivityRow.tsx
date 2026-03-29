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
      className="bg-surface border border-border rounded-xl p-3 flex items-center gap-3 cursor-pointer tap-active"
      whileTap={{ scale: 0.99 }}
    >
      {/* Icon */}
      <div
        className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${bgColors[iconBg]}`}
      >
        <Icon size={18} className={iconColors[iconBg]} />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="text-xs font-semibold truncate lowercase">{title}</div>
        <div className="text-[10px] text-text-muted truncate">{subtitle}</div>
      </div>

      {/* Value & Time */}
      <div className="text-right flex-shrink-0">
        <div className={`font-heading text-sm font-bold ${valueColors[valueColor]}`}>
          {value}
        </div>
        <div className="text-[9px] text-text-faint font-mono mt-0.5">{time}</div>
      </div>
    </motion.div>
  );
}
