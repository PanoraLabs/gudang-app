"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Scan,
  Plus,
  ChevronDown,
  Carrot,
  Wheat,
  Leaf,
  Sprout,
} from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import FilterChip from "../components/FilterChip";
import StockCard from "../components/StockCard";
import ProgressBar from "../components/ProgressBar";

const filters = [
  { id: "all", label: "Semua" },
  { id: "jagung", label: "Jagung", icon: Carrot },
  { id: "padi", label: "Padi", icon: Wheat },
  { id: "sayuran", label: "Sayuran", icon: Leaf },
  { id: "umbi", label: "Umbi", icon: Sprout },
];

const stockData = [
  {
    emoji: "🌽",
    name: "Jagung Hibrida",
    slot: "Slot A-1, A-2",
    date: "Masuk 3 hari lalu",
    status: "optimal" as const,
    stockVolume: "148.4T",
    moisture: "13.2%",
    moistureStatus: "good" as const,
    value: "Rp 623jt",
    fillPercentage: 82,
    fillColor: "cyan" as const,
  },
  {
    emoji: "🌾",
    name: "Padi GKP",
    slot: "Slot B-1, B-2",
    date: "Masuk 1 hari lalu",
    status: "baru" as const,
    stockVolume: "92.6T",
    moisture: "15.8%",
    moistureStatus: "warning" as const,
    value: "Rp 509jt",
    fillPercentage: 58,
    fillColor: "amber" as const,
  },
  {
    emoji: "🌶️",
    name: "Cabai Merah Keriting",
    slot: "Slot C-1",
    date: "Cold storage 4°C",
    status: "perhatian" as const,
    stockVolume: "28.8T",
    moisture: "4.2°C",
    moistureStatus: "good" as const,
    value: "Rp 1.09M",
    fillPercentage: 36,
    fillColor: "green" as const,
  },
  {
    emoji: "🧅",
    name: "Bawang Merah",
    slot: "Slot D-1",
    date: "Perlu segera dijual",
    status: "kritis" as const,
    stockVolume: "4.2T",
    moisture: "16.4%",
    moistureStatus: "warning" as const,
    value: "Rp 94.5jt",
    fillPercentage: 5,
    fillColor: "red" as const,
  },
];

export default function Stok() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="pb-20">
      <SectionHeader
        eyebrow="// 7 Komoditas"
        title="Manajemen"
        highlight="Stok"
        actionLabel="+ Masuk"
        onAction={() => setShowForm(!showForm)}
      />

      {/* Scan Bar */}
      <motion.div
        className="mx-5 mb-4 border border-dashed border-cyan/30 rounded-card p-4 flex items-center gap-3.5 cursor-pointer tap-active bg-cyan-dim"
        whileTap={{ scale: 0.99 }}
        whileHover={{ backgroundColor: "rgba(79, 195, 232, 0.25)" }}
      >
        <div className="w-11 h-11 border-2 border-cyan/50 rounded-xl flex items-center justify-center relative flex-shrink-0">
          <Scan size={22} className="text-cyan" />
          {/* Corner markers */}
          <div className="absolute -top-0.5 -left-0.5 w-2 h-2 border-t-2 border-l-2 border-cyan" />
          <div className="absolute -top-0.5 -right-0.5 w-2 h-2 border-t-2 border-r-2 border-cyan" />
          <div className="absolute -bottom-0.5 -left-0.5 w-2 h-2 border-b-2 border-l-2 border-cyan" />
          <div className="absolute -bottom-0.5 -right-0.5 w-2 h-2 border-b-2 border-r-2 border-cyan" />
        </div>
        <div>
          <div className="text-[13px] font-bold text-cyan mb-0.5">Scan QR Komoditas</div>
          <div className="text-[11px] text-text-muted">Input / output stok via kamera</div>
        </div>
      </motion.div>

      {/* Filter Chips */}
      <div className="px-5 mb-4 flex gap-2 overflow-x-auto hide-scrollbar">
        {filters.map((filter) => (
          <FilterChip
            key={filter.id}
            label={filter.label}
            isActive={activeFilter === filter.id}
            onClick={() => setActiveFilter(filter.id)}
          />
        ))}
      </div>

      {/* Input Form */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mx-5 mb-5 overflow-hidden"
          >
            <div className="bg-surface2 border border-border rounded-card p-4">
              <div className="font-heading text-base font-bold text-cyan mb-4">
                Input Stok Masuk
              </div>
              <div className="space-y-3">
                <div>
                  <label className="block font-mono text-[9px] tracking-[0.18em] uppercase text-text-muted mb-1">
                    Komoditas
                  </label>
                  <select className="w-full px-3 py-2.5 bg-surface3 border border-border rounded-lg text-text text-sm outline-none focus:border-cyan">
                    <option>Jagung Hibrida</option>
                    <option>Padi GKP</option>
                    <option>Cabai Merah</option>
                    <option>Bawang Merah</option>
                    <option>Kedelai</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block font-mono text-[9px] tracking-[0.18em] uppercase text-text-muted mb-1">
                      Volume (Ton)
                    </label>
                    <input
                      type="number"
                      placeholder="0.0"
                      className="w-full px-3 py-2.5 bg-surface3 border border-border rounded-lg text-text text-sm outline-none focus:border-cyan"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[9px] tracking-[0.18em] uppercase text-text-muted mb-1">
                      Kadar Air (%)
                    </label>
                    <input
                      type="number"
                      placeholder="14"
                      className="w-full px-3 py-2.5 bg-surface3 border border-border rounded-lg text-text text-sm outline-none focus:border-cyan"
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-mono text-[9px] tracking-[0.18em] uppercase text-text-muted mb-1">
                    Petani / Sumber
                  </label>
                  <input
                    type="text"
                    placeholder="Nama petani atau koperasi"
                    className="w-full px-3 py-2.5 bg-surface3 border border-border rounded-lg text-text text-sm outline-none focus:border-cyan"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block font-mono text-[9px] tracking-[0.18em] uppercase text-text-muted mb-1">
                      Slot Gudang
                    </label>
                    <select className="w-full px-3 py-2.5 bg-surface3 border border-border rounded-lg text-text text-sm outline-none focus:border-cyan appearance-none bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2210%22%20height%3D%226%22%20viewBox%3D%220%200%2010%206%22%20fill%3D%22none%22%3E%3Cpath%20d%3D%22M0%200L5%206L10%200%22%20stroke%3D%22%236a8aaa%22%20stroke-width%3D%221.5%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[right_12px_center]">
                      <option>A-1</option>
                      <option>A-2</option>
                      <option>A-3</option>
                      <option>B-1</option>
                      <option>B-2</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-mono text-[9px] tracking-[0.18em] uppercase text-text-muted mb-1">
                      Tanggal Masuk
                    </label>
                    <input
                      type="text"
                      placeholder="DD/MM/YY"
                      className="w-full px-3 py-2.5 bg-surface3 border border-border rounded-lg text-text text-sm outline-none focus:border-cyan"
                    />
                  </div>
                </div>
                <motion.button
                  className="w-full py-3 bg-cyan text-bg font-bold text-sm rounded-lg mt-2 tap-active"
                  whileTap={{ scale: 0.97 }}
                >
                  Catat ke Blockchain →
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stock List */}
      <div className="px-5 flex flex-col gap-2.5">
        {stockData.map((stock, index) => (
          <motion.div
            key={stock.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <StockCard {...stock} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
