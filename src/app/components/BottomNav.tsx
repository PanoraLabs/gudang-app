"use client";

import { TabType } from "../page";
import { motion } from "framer-motion";
import {
  LayoutGrid,
  Layers,
  Hexagon,
  Users,
  BarChart3,
} from "lucide-react";

interface BottomNavProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

const navItems: { id: TabType; label: string; icon: typeof LayoutGrid }[] = [
  { id: "dash", label: "beranda", icon: LayoutGrid },
  { id: "stok", label: "stok", icon: Layers },
  { id: "pnft", label: "resi", icon: Hexagon },
  { id: "anggota", label: "anggota", icon: Users },
  { id: "laporan", label: "laporan", icon: BarChart3 },
];

export default function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav className="h-20 flex-shrink-0 bg-surface border-t border-border flex items-center px-1.5 pb-3 relative z-50">
      {navItems.map((item) => {
        const isActive = activeTab === item.id;
        const Icon = item.icon;

        return (
          <motion.button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            className={`flex-1 flex flex-col items-center gap-1 py-2 rounded-xl transition-colors ${
              isActive ? "text-flare" : "text-text-faint hover:text-text-muted"
            }`}
            whileTap={{ scale: 0.95 }}
          >
            <div className="relative">
              <Icon
                size={22}
                strokeWidth={1.7}
                className={isActive ? "drop-shadow-[0_0_6px_rgba(255,107,0,0.4)]" : ""}
              />
              {item.id === "pnft" && (
                <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-flare rounded-full flex items-center justify-center text-[8px] font-bold text-white border-2 border-white">
                  3
                </div>
              )}
            </div>
            <span
              className={`text-[10px] font-semibold tracking-wide lowercase ${
                isActive ? "text-flare" : ""
              }`}
            >
              {item.label}
            </span>
          </motion.button>
        );
      })}
    </nav>
  );
}
