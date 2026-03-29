"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Download,
  PackagePlus,
  PackageMinus,
  Hexagon,
  Ticket,
  ExternalLink,
} from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import AuditRow from "../components/AuditRow";

const periods = ["Minggu", "Bulan", "Kuartal", "Tahun"];

const chartData: Record<string, { labels: string[]; vals: number[] }> = {
  Minggu: {
    labels: ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"],
    vals: [28, 45, 32, 68, 52, 41, 77],
  },
  Bulan: {
    labels: ["W1", "W2", "W3", "W4"],
    vals: [98, 124, 88, 132],
  },
  Kuartal: {
    labels: ["Jan", "Feb", "Mar"],
    vals: [280, 310, 342],
  },
  Tahun: {
    labels: ["Q1", "Q2", "Q3", "Q4"],
    vals: [820, 940, 720, 1080],
  },
};

const barColors = ["#4fc3e8", "#3db87a", "#e8a23a", "#9b72e8", "#e85050", "#4fc3e8", "#3db87a"];

const auditData = [
  {
    type: "purple" as const,
    title: "pNFT #0049 Dimint",
    timestamp: "14 Jul 2025 · 08:42:15 WIB",
    hash: "4xkL...pQr2",
  },
  {
    type: "cyan" as const,
    title: "Stok Jagung +12.4T",
    timestamp: "14 Jul 2025 · 07:15:30 WIB",
    hash: "9mNz...xW4k",
  },
  {
    type: "amber" as const,
    title: "Voucher #V-8823 Redeemed",
    timestamp: "13 Jul 2025 · 14:32:08 WIB",
    hash: "2pKq...mR7j",
  },
  {
    type: "green" as const,
    title: "Stok Cabai -1.8T (Sold)",
    timestamp: "13 Jul 2025 · 09:20:44 WIB",
    hash: "7tRv...yC1s",
  },
  {
    type: "red" as const,
    title: "Alert: Bawang Merah Kritis",
    timestamp: "13 Jul 2025 · 06:00:01 WIB",
    hash: "3sLm...hP9n",
  },
];

const summaryCards = [
  {
    icon: PackagePlus,
    value: "342.8T",
    valueColor: "text-cyan",
    label: "Total Masuk",
    delta: "▲ 12.4% vs bulan lalu",
    deltaType: "up" as const,
  },
  {
    icon: PackageMinus,
    value: "198.2T",
    valueColor: "text-amber",
    label: "Total Keluar",
    delta: "▲ 8.1% vs bulan lalu",
    deltaType: "up" as const,
  },
  {
    icon: Hexagon,
    value: "18",
    valueColor: "text-purple",
    label: "pNFT Diterbitkan",
    delta: "▲ 6 vs bulan lalu",
    deltaType: "up" as const,
  },
  {
    icon: Ticket,
    value: "134",
    valueColor: "text-green",
    label: "Voucher Terpakai",
    delta: "▼ 4 vs bulan lalu",
    deltaType: "down" as const,
  },
];

export default function Laporan() {
  const [activePeriod, setActivePeriod] = useState("Minggu");
  const [chartHeights, setChartHeights] = useState<number[]>([]);

  const data = chartData[activePeriod];
  const max = Math.max(...data.vals);

  useEffect(() => {
    const heights = data.vals.map((val) => Math.round((val / max) * 100));
    setChartHeights(heights);
  }, [activePeriod, data.vals, max]);

  return (
    <div className="pb-20">
      <SectionHeader
        eyebrow="// Audit Trail On-Chain"
        title="Laporan &"
        highlight="Analitik"
        actionLabel="Export"
        onAction={() => {}}
      />

      {/* Period Tabs */}
      <div className="mx-5 mb-4 bg-surface2 border border-border rounded-xl p-1">
        <div className="flex">
          {periods.map((period) => (
            <motion.button
              key={period}
              onClick={() => setActivePeriod(period)}
              className={`flex-1 py-2 text-center text-[11px] font-semibold rounded-lg transition-colors ${
                activePeriod === period
                  ? "bg-cyan text-bg"
                  : "text-text-muted hover:text-text"
              }`}
              whileTap={{ scale: 0.97 }}
            >
              {period}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Chart Card */}
      <div className="mx-5 mb-4 bg-surface2 border border-border rounded-card p-4">
        <div className="flex justify-between items-end mb-4">
          <div className="font-heading text-base font-bold">Volume Masuk (Ton)</div>
          <div className="font-heading text-[22px] font-bold text-cyan">
            342.8T
          </div>
        </div>
        <div className="flex items-end gap-1.5 h-20">
          {data.labels.map((label, i) => (
            <div key={label} className="flex-1 flex flex-col items-center gap-1">
              <motion.div
                className="w-full rounded-t cursor-pointer hover:brightness-125"
                style={{
                  backgroundColor: barColors[i % barColors.length],
                  minHeight: 4,
                }}
                initial={{ height: 0 }}
                animate={{ height: `${chartHeights[i] || 0}%` }}
                transition={{ duration: 0.8, ease: [0.17, 0.67, 0.83, 0.67] }}
              />
              <div className="font-mono text-[8px] text-text-muted tracking-wide">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Summary Grid */}
      <div className="mx-5 mb-4 grid grid-cols-2 gap-2.5">
        {summaryCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.label}
              className="bg-surface2 border border-border rounded-xl p-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Icon size={20} className="mb-2 text-text" />
              <div className={`font-heading text-[22px] font-bold ${card.valueColor}`}>
                {card.value}
              </div>
              <div className="text-[11px] text-text-muted">{card.label}</div>
              <div
                className={`text-[10px] mt-1 ${
                  card.deltaType === "up" ? "text-green" : "text-red"
                }`}
              >
                {card.delta}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Audit Trail */}
      <div className="mx-5 mb-4 bg-surface2 border border-border rounded-card overflow-hidden">
        <div className="px-4 py-3 border-b border-border flex justify-between items-center">
          <div className="text-[13px] font-bold">Audit Trail On-Chain</div>
          <motion.button
            className="px-3 py-1.5 bg-cyan-dim border border-cyan/30 rounded-md text-[10px] font-bold text-cyan tap-active"
            whileTap={{ scale: 0.95 }}
          >
            Salin Hash
          </motion.button>
        </div>
        {auditData.map((audit, index) => (
          <AuditRow key={index} {...audit} />
        ))}
        <motion.div
          className="px-4 py-3 text-center text-xs text-text-muted cursor-pointer tap-active border-t border-border"
          whileTap={{ scale: 0.99 }}
        >
          Lihat semua transaksi on-chain →
        </motion.div>
      </div>

      {/* Solana Badge */}
      <div className="mx-5 mb-5 p-3.5 bg-surface2 border border-border rounded-xl flex items-center gap-2.5">
        <div className="w-2 h-2 rounded-full bg-solana-purple shadow-[0_0_8px_rgba(153,69,255,0.6)] flex-shrink-0" />
        <div className="font-mono text-[10px] text-text-muted tracking-wide">
          Semua data tersimpan immutable di
          <br />
          <span className="text-solana-purple">Solana Blockchain · Slot 284,751,033</span>
        </div>
        <motion.button
          className="ml-auto px-2.5 py-1.5 bg-purple-dim border border-purple/30 rounded-md text-[9px] font-bold text-purple whitespace-nowrap tap-active"
          whileTap={{ scale: 0.95 }}
        >
          Explorer ↗
        </motion.button>
      </div>
    </div>
  );
}
