"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface KPICardProps {
  icon: LucideIcon;
  value: string;
  label: string;
  subtext: string;
  subtextColor?: "cyan" | "amber" | "green" | "red";
  valueColor?: "cyan" | "amber" | "green" | "purple";
  onClick?: () => void;
}

const colorClasses = {
  cyan: "text-cyan",
  amber: "text-amber",
  green: "text-green",
  red: "text-red",
  purple: "text-purple",
};

export default function KPICard({
  icon: Icon,
  value,
  label,
  subtext,
  subtextColor = "green",
  valueColor = "cyan",
  onClick,
}: KPICardProps) {
  return (
    <motion.div
      onClick={onClick}
      className="bg-surface2 border border-border rounded-xl p-4 cursor-pointer tap-active"
      whileTap={{ scale: 0.98 }}
      whileHover={{ borderColor: "rgba(100, 180, 255, 0.28)" }}
    >
      <div className="text-xl mb-2">
        <Icon size={24} className={colorClasses[valueColor]} />
      </div>
      <div className={`font-heading text-[26px] font-bold leading-none mb-0.5 ${colorClasses[valueColor]}`}>
        {value}
      </div>
      <div className="text-[11px] text-text-muted">{label}</div>
      <div className={`text-[10px] mt-0.5 ${colorClasses[subtextColor]}`}>
        {subtext}
      </div>
    </motion.div>
  );
}
