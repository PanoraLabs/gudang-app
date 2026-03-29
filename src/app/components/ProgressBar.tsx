"use client";

import { motion } from "framer-motion";

interface ProgressBarProps {
  percentage: number;
  color?: "teal" | "amber" | "green" | "red" | "purple" | "flare";
  height?: "sm" | "md";
  animated?: boolean;
}

const colorClasses: Record<string, string> = {
  teal: "bg-teal",
  amber: "bg-amber",
  green: "bg-green",
  red: "bg-red",
  purple: "bg-purple",
  flare: "bg-flare",
};

export default function ProgressBar({
  percentage,
  color = "teal",
  height = "md",
  animated = true,
}: ProgressBarProps) {
  const heightClass = height === "sm" ? "h-1" : "h-2";
  const colorClass = colorClasses[color];

  return (
    <div className={`${heightClass} bg-surface2 rounded-full overflow-hidden`}>
      <motion.div
        className={`h-full rounded-full ${colorClass}`}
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
