"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  Package,
  Hexagon,
  Users,
  Wallet,
  AlertTriangle,
  Diamond,
  PackagePlus,
  Ticket,
  PackageMinus,
  TrendingUp,
} from "lucide-react";
import KPICard from "../components/KPICard";
import ActivityRow from "../components/ActivityRow";
import ProgressBar from "../components/ProgressBar";
import { TabType } from "../page";

interface DashboardProps {
  onNavigate: (tab: TabType) => void;
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  const [utilizationWidth, setUtilizationWidth] = useState(0);

  // Trigger animation after mount
  setTimeout(() => setUtilizationWidth(68.6), 100);

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="px-5 pt-4 pb-5">
        <div className="flex justify-between items-start">
          <div>
            <div className="font-mono text-[9px] tracking-[0.2em] uppercase text-cyan mb-1">
              // Koperasi Unit Desa
            </div>
            <div className="font-heading text-xl font-bold leading-tight">
              KUD Sleman
              <br />
              Sejahtera
            </div>
            <div className="text-[11px] text-text-muted mt-0.5">
              Kab. Sleman, DIY · Kapasitas 500 Ton
            </div>
          </div>
          <div className="w-11 h-11 rounded-xl gradient-cyan flex items-center justify-center font-heading text-lg font-bold text-white">
            KS
          </div>
        </div>
      </div>

      {/* Alert Strip */}
      <motion.div
        className="mx-5 mb-4 bg-amber-dim border border-amber/30 rounded-xl p-3 flex items-center gap-2.5 cursor-pointer tap-active"
        whileTap={{ scale: 0.99 }}
      >
        <AlertTriangle size={18} className="text-amber flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <div className="text-xs font-bold text-amber">2 Komoditas Hampir Habis</div>
          <div className="text-[11px] text-text-muted">Stok Bawang Merah &lt; 5% kapasitas</div>
        </div>
        <div className="text-text-muted">›</div>
      </motion.div>

      {/* KPI Grid */}
      <div className="px-5 mb-4">
        <div className="font-mono text-[9px] tracking-[0.2em] uppercase text-text-faint mb-2.5">
          // Ringkasan Operasional
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <KPICard
            icon={Package}
            value="342.8"
            label="Ton Tersimpan"
            subtext="▲ 12.4 ton minggu ini"
            subtextColor="green"
            valueColor="cyan"
            onClick={() => onNavigate("stok")}
          />
          <KPICard
            icon={Hexagon}
            value="18"
            label="pNFT Aktif"
            subtext="3 menunggu mint"
            subtextColor="amber"
            valueColor="purple"
            onClick={() => onNavigate("pnft")}
          />
          <KPICard
            icon={Users}
            value="142"
            label="Anggota Aktif"
            subtext="▲ 8 bulan ini"
            subtextColor="green"
            valueColor="amber"
            onClick={() => onNavigate("anggota")}
          />
          <KPICard
            icon={Wallet}
            value="Rp 2.1M"
            label="Nilai Stok"
            subtext="▲ 8.3% bulan ini"
            subtextColor="green"
            valueColor="green"
            onClick={() => onNavigate("laporan")}
          />
        </div>
      </div>

      {/* Utilization Card */}
      <motion.div
        className="mx-5 mb-5 bg-surface2 border border-border rounded-card p-4 cursor-pointer tap-active"
        whileTap={{ scale: 0.99 }}
        onClick={() => onNavigate("stok")}
      >
        <div className="flex justify-between items-end mb-3">
          <div>
            <div className="font-mono text-[9px] tracking-[0.2em] uppercase text-text-faint mb-0.5">
              // Utilisasi Gudang
            </div>
            <div className="text-[13px] font-semibold">Kapasitas Terpakai</div>
          </div>
          <div className="font-heading text-[28px] font-bold text-cyan">68.6%</div>
        </div>
        <div className="h-2 bg-surface3 rounded-full overflow-hidden mb-3">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#2a7ab8] to-cyan"
            initial={{ width: 0 }}
            animate={{ width: `${utilizationWidth}%` }}
            transition={{ duration: 1.2, ease: [0.17, 0.67, 0.83, 0.67] }}
          />
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div className="text-center">
            <div className="font-heading text-base font-bold text-text">342.8T</div>
            <div className="text-[10px] text-text-muted mt-0.5">Terisi</div>
          </div>
          <div className="text-center">
            <div className="font-heading text-base font-bold text-amber">157.2T</div>
            <div className="text-[10px] text-text-muted mt-0.5">Kosong</div>
          </div>
          <div className="text-center">
            <div className="font-heading text-base font-bold text-text">500T</div>
            <div className="text-[10px] text-text-muted mt-0.5">Total</div>
          </div>
        </div>
      </motion.div>

      {/* Recent Activity */}
      <div className="px-5">
        <div className="font-mono text-[9px] tracking-[0.2em] uppercase text-text-faint mb-2.5">
          // Aktivitas Terbaru
        </div>
        <div className="flex flex-col gap-2">
          <ActivityRow
            icon={Diamond}
            iconBg="purple"
            title="pNFT #0049 Berhasil Dimint"
            subtitle="Padi GKP · Slamet R. · 5.2 ton"
            value="Rp 28.6jt"
            valueColor="purple"
            time="14m lalu"
          />
          <ActivityRow
            icon={PackagePlus}
            iconBg="cyan"
            title="Stok Masuk · Jagung"
            subtitle="Purnomo S. · Gudang A-3"
            value="+12.4 ton"
            valueColor="cyan"
            time="1j lalu"
          />
          <ActivityRow
            icon={Ticket}
            iconBg="amber"
            title="Voucher Pupuk Di-redeem"
            subtitle="Wahyu P. · Kios Mitra Tani Sleman"
            value="50 kg"
            valueColor="amber"
            time="2j lalu"
          />
          <ActivityRow
            icon={PackageMinus}
            iconBg="green"
            title="Stok Keluar · Cabai"
            subtitle="PT Agro Jaya Mandiri · Matched"
            value="-1.8 ton"
            valueColor="green"
            time="3j lalu"
          />
          <ActivityRow
            icon={AlertTriangle}
            iconBg="red"
            title="Stok Menipis · Bawang Merah"
            subtitle="Tersisa 4.2 ton dari 80 ton kapasitas"
            value="5.3%"
            valueColor="red"
            time="5j lalu"
          />
        </div>
      </div>
    </div>
  );
}
