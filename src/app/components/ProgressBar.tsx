"use client";

import { motion } from "framer-motion";

interface ProgressBarProps {
  percentage: number;
  color?: "cyan" | "amber" | "green" | "red" | "purple";
  height?: "sm" | "md";
  animated?: boolean;
}

const colorGradients: Record<string, string> = {
  cyan: "from-[#2a7ab8] to-cyan",
  amber: "from-[#b87820] to-amber",
  green: "from-[#1f8a4a] to-green",
  red: "bg-red",
  purple: "from-[#6a40c0] to-purple",
};

export default function ProgressBar({
  percentage,
  color = "cyan",
  height = "md",
  animated = true,
}: ProgressBarProps) {
  const heightClass = height === "sm" ? "h-1" : "h-2";
  const gradient = colorGradients[color];

  return (
    <div className={`${heightClass} bg-surface3 rounded-full overflow-hidden`}>
      <motion.div
        className={`h-full rounded-full ${color === "red" ? gradient : `bg-gradient-to-r ${gradient}`}`}
        initial={{ width: 0 }}
        animate={{ width: `${percentage}%` }}
        transition={{
          duration: animated ? 1.2 : 0,
          ease: [0.17, 0.67, 0.83, 0.67],
        }}
      />
    </div>
  );
}
