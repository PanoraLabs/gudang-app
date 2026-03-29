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
      className="bg-surface border border-border rounded-xl p-4 cursor-pointer tap-active"
      whileTap={{ scale: 0.98 }}
    >
      <div className="text-xl mb-2">
        <Icon size={24} className={colorClasses[valueColor]} />
      </div>
      <div className={`font-heading text-[26px] font-bold leading-none mb-0.5 ${colorClasses[valueColor]}`}>
        {value}
      </div>
      <div className="text-[11px] text-text-muted lowercase">{label}</div>
      <div className={`text-[10px] mt-0.5 ${colorClasses[subtextColor]}`}>
        {subtext}
      </div>
    </motion.div>
  );
}
