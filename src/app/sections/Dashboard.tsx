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
            <div className="font-mono text-[9px] tracking-[0.15em] uppercase text-flare mb-1.5">
              KOPERASI UNIT DESA
            </div>
            <div className="font-heading text-xl text-text">
              KUD SLEMAN
              <br />
              SEJAHTERA
            </div>
            <div className="font-sans text-[11px] text-text-muted mt-1">
              Kab. Sleman, DIY · Kapasitas 500 Ton
            </div>
          </div>
          <div className="w-11 h-11 bg-flare flex items-center justify-center font-heading text-lg text-white">
            KS
          </div>
        </div>
      </div>

      {/* Alert Strip */}
      <motion.div
        className="mx-5 mb-4 bg-warning-dim border border-warning/30 rounded-xl p-3 flex items-center gap-2.5 cursor-pointer tap-active"
        whileTap={{ scale: 0.99 }}
      >
        <AlertTriangle size={18} className="text-warning flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <div className="font-sans font-semibold text-xs text-warning">2 Komoditas Hampir Habis</div>
          <div className="font-sans text-[11px] text-text-muted">Stok Bawang Merah &lt; 5% Kapasitas</div>
        </div>
        <div className="text-text-muted text-lg">›</div>
      </motion.div>

      {/* KPI Grid */}
      <div className="px-5 mb-4">
        <div className="font-mono text-[9px] tracking-[0.15em] uppercase text-text-faint mb-2.5">
          RINGKASAN OPERASIONAL
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <KPICard
            icon={Package}
            value="342.8"
            label="ton tersimpan"
            subtext="▲ 12.4 ton minggu ini"
            subtextColor="green"
            valueColor="teal"
            onClick={() => onNavigate("stok")}
          />
          <KPICard
            icon={Hexagon}
            value="18"
            label="resi digital aktif"
            subtext="3 menunggu terbit"
            subtextColor="amber"
            valueColor="purple"
            onClick={() => onNavigate("pnft")}
          />
          <KPICard
            icon={Users}
            value="142"
            label="anggota aktif"
            subtext="▲ 8 bulan ini"
            subtextColor="green"
            valueColor="flare"
            onClick={() => onNavigate("anggota")}
          />
          <KPICard
            icon={Wallet}
            value="Rp 2.1M"
            label="nilai stok"
            subtext="▲ 8.3% bulan ini"
            subtextColor="green"
            valueColor="green"
            onClick={() => onNavigate("laporan")}
          />
        </div>
      </div>

      {/* Utilization Card */}
      <motion.div
        className="mx-5 mb-5 bg-surface border border-border rounded-xl p-4 cursor-pointer tap-active"
        whileTap={{ scale: 0.99 }}
        onClick={() => onNavigate("stok")}
      >
        <div className="flex justify-between items-end mb-3">
          <div>
            <div className="font-mono text-[9px] tracking-[0.15em] uppercase text-text-faint mb-0.5">
              UTILISASI GUDANG
            </div>
            <div className="font-sans text-[13px] font-semibold">Kapasitas Terpakai</div>
          </div>
          <div className="font-heading text-[28px] text-flare">68.6%</div>
        </div>
        <div className="h-2 bg-surface2 rounded-full overflow-hidden mb-3">
          <motion.div
            className="h-full rounded-full bg-flare"
            initial={{ width: 0 }}
            animate={{ width: `${utilizationWidth}%` }}
            transition={{ duration: 1.2, ease: [0.17, 0.67, 0.83, 0.67] }}
          />
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div className="text-center">
            <div className="font-heading text-base text-text">342.8T</div>
            <div className="font-sans text-[10px] text-text-muted mt-0.5">Terisi</div>
          </div>
          <div className="text-center">
            <div className="font-heading text-base text-warning">157.2T</div>
            <div className="font-sans text-[10px] text-text-muted mt-0.5">Kosong</div>
          </div>
          <div className="text-center">
            <div className="font-heading text-base text-text">500T</div>
            <div className="font-sans text-[10px] text-text-muted mt-0.5">Total</div>
          </div>
        </div>
      </motion.div>

      {/* Recent Activity */}
      <div className="px-5">
        <div className="font-mono text-[9px] tracking-[0.15em] uppercase text-text-faint mb-2.5">
          AKTIVITAS TERBARU
        </div>
        <div className="flex flex-col gap-2">
          <ActivityRow
            icon={Diamond}
            iconBg="purple"
            title="resi #0049 berhasil diterbitkan"
            subtitle="padi gkp · slamet r. · 5.2 ton"
            value="Rp 28.6jt"
            valueColor="purple"
            time="14m lalu"
          />
          <ActivityRow
            icon={PackagePlus}
            iconBg="teal"
            title="stok masuk · jagung"
            subtitle="purnomo s. · gudang a-3"
            value="+12.4 ton"
            valueColor="teal"
            time="1j lalu"
          />
          <ActivityRow
            icon={Ticket}
            iconBg="amber"
            title="voucher pupuk di-redeem"
            subtitle="wahyu p. · kios mitra tani sleman"
            value="50 kg"
            valueColor="amber"
            time="2j lalu"
          />
          <ActivityRow
            icon={PackageMinus}
            iconBg="green"
            title="stok keluar · cabai"
            subtitle="pt agro jaya mandiri · matched"
            value="-1.8 ton"
            valueColor="green"
            time="3j lalu"
          />
          <ActivityRow
            icon={AlertTriangle}
            iconBg="red"
            title="stok menipis · bawang merah"
            subtitle="tersisa 4.2 ton dari 80 ton kapasitas"
            value="5.3%"
            valueColor="red"
            time="5j lalu"
          />
        </div>
      </div>
    </div>
  );
}
