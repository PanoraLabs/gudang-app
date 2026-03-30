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
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-surface/95 backdrop-blur-md border-t border-border/60 safe-bottom">
      <div className="max-w-[430px] mx-auto flex items-center justify-around px-1">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          const Icon = item.icon;

          return (
            <motion.button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`flex-1 flex flex-col items-center justify-center gap-1 py-2.5 px-1 min-h-[56px] rounded-xl transition-all duration-200 no-select tap-feedback ${
                isActive 
                  ? "text-flare" 
                  : "text-text-muted hover:text-text"
              }`}
              whileTap={{ scale: 0.92 }}
            >
              <div className="relative">
                <Icon
                  size={20}
                  strokeWidth={1.8}
                  className={isActive ? "drop-shadow-[0_0_8px_rgba(255,107,0,0.5)]" : ""}
                />
                {item.id === "pnft" && (
                  <div className="absolute -top-0.5 -right-1 w-4 h-4 bg-flare rounded-full flex items-center justify-center text-[7px] font-bold text-white border-2 border-white shadow-sm">
                    3
                  </div>
                )}
              </div>
              <span
                className={`text-[10px] font-semibold tracking-wide lowercase mt-0.5 ${
                  isActive ? "text-flare font-bold" : "text-text-muted"
                }`}
              >
                {item.label}
              </span>
            </motion.button>
          );
        })}
      </div>
      {/* Bottom safe area spacer for iPhone X+ */}
      <div className="h-safe-bottom" style={{ height: 'env(safe-area-inset-bottom, 0px)' }} />
    </nav>
  );
}
