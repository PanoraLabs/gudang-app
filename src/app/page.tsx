"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Dashboard from "./sections/Dashboard";
import Stok from "./sections/Stok";
import PNFT from "./sections/PNFT";
import Anggota from "./sections/Anggota";
import Laporan from "./sections/Laporan";
import BottomNav from "./components/BottomNav";

export type TabType = "dash" | "stok" | "pnft" | "anggota" | "laporan";

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabType>("dash");

  return (
    <main className="min-h-screen bg-bg text-text flex flex-col">
      {/* Status Bar - Mobile optimized */}
      {/*<div className="h-[52px] flex-shrink-0 flex items-end justify-between px-5 pb-2 font-mono text-xs font-medium text-text-muted safe-top">
        <span className="text-[13px]">09:41</span>
        <span className="flex items-center gap-1.5">
          <svg width="16" height="11" viewBox="0 0 16 11" fill="currentColor" className="opacity-70">
            <rect x="0" y="4" width="3" height="7" rx="1" opacity="0.4" />
            <rect x="4.5" y="2.5" width="3" height="8.5" rx="1" opacity="0.6" />
            <rect x="9" y="0.5" width="3" height="10.5" rx="1" />
            <rect x="13.5" y="2" width="2" height="9" rx="0.5" opacity="0.35" />
          </svg>
          <svg width="25" height="12" viewBox="0 0 25 12" fill="currentColor" className="opacity-70">
            <rect x="0.5" y="0.5" width="21" height="11" rx="3.5" stroke="currentColor" strokeOpacity="0.35" fill="none" />
            <rect x="2" y="2" width="16" height="8" rx="2" />
            <path d="M23 4V8C23.8 7.5 24.5 6.9 24.5 6S23.8 4.5 23 4Z" opacity="0.4" />
          </svg>
        </span>
      </div>*/}

      {/* Screen Content */}
      <div className="flex-1 overflow-hidden relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="absolute inset-0 overflow-y-auto hide-scrollbar pb-[88px]"
          >
            {activeTab === "dash" && <Dashboard onNavigate={setActiveTab} />}
            {activeTab === "stok" && <Stok />}
            {activeTab === "pnft" && <PNFT />}
            {activeTab === "anggota" && <Anggota />}
            {activeTab === "laporan" && <Laporan />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Navigation - Fixed positioning */}
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </main>
  );
}
