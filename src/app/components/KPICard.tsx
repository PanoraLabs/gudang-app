"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface KPICardProps {
  icon: LucideIcon;
  value: string;
  label: string;
  subtext: string;
  subtextColor?: "teal" | "amber" | "green" | "red" | "flare" | "warning";
  valueColor?: "teal" | "amber" | "green" | "purple" | "flare";
  onClick?: () => void;
}

const colorClasses = {
  teal: "text-teal",
  amber: "text-amber",
  green: "text-green",
  red: "text-red",
  purple: "text-purple",
  flare: "text-flare",
  warning: "text-warning",
};

export default function KPICard({
  icon: Icon,
  value,
  label,
  subtext,
  subtextColor = "green",
  valueColor = "teal",
  onClick,
}: KPICardProps) {
  return (
    <motion.div
      onClick={onClick}
      className="bg-surface/80 backdrop-blur-sm border border-border/70 rounded-xl p-3.5 cursor-pointer tap-active touch-target flex flex-col justify-center"
      whileTap={{ scale: 0.97 }}
    >
      <div className="mb-1.5">
        <Icon size={20} className={colorClasses[valueColor]} strokeWidth={1.8} />
      </div>
      <div className={`font-heading text-[22px] font-bold leading-tight mb-0.5 ${colorClasses[valueColor]}`}>
        {value}
      </div>
      <div className="text-[10px] text-text-muted lowercase leading-tight">{label}</div>
      <div className={`text-[9px] mt-1 leading-tight ${colorClasses[subtextColor]}`}>
        {subtext}
      </div>
    </motion.div>
  );
}
