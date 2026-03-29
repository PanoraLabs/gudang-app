"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Send } from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import MemberRow from "../components/MemberRow";

const members = [
  {
    initial: "S",
    name: "Slamet Riyadi",
    location: "Sleman",
    landSize: "4.2 Ha",
    info: "3 panen aktif",
    harvest: "8.5T",
    kycStatus: "verified" as const,
    gradient: "gradient-cyan",
  },
  {
    initial: "W",
    name: "Wahyu Purnomo",
    location: "Bantul",
    landSize: "3.8 Ha",
    info: "1 pNFT dijaminkan",
    harvest: "5.2T",
    kycStatus: "verified" as const,
    gradient: "gradient-green",
  },
  {
    initial: "B",
    name: "Budi Santoso",
    location: "Magelang",
    landSize: "2.1 Ha",
    info: "Panen cabai",
    harvest: "1.8T",
    kycStatus: "verified" as const,
    gradient: "gradient-amber",
  },
  {
    initial: "R",
    name: "Rini Widiastuti",
    location: "Sleman",
    landSize: "1.5 Ha",
    info: "Subsidi pending",
    harvest: "2.4T",
    kycStatus: "pending" as const,
    gradient: "gradient-purple",
  },
  {
    initial: "A",
    name: "Ahmad Fauzi",
    location: "Kulon Progo",
    landSize: "5.0 Ha",
    info: "KYC belum",
    harvest: "—",
    kycStatus: "unverified" as const,
    gradient: "gradient-red",
  },
];

export default function Anggota() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredMembers = members.filter((member) =>
    member.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="pb-20">
      <SectionHeader
        eyebrow="// 142 Petani Aktif"
        title="Monitoring"
        highlight="Anggota"
        actionLabel="Broadcast"
        onAction={() => {}}
      />

      {/* Stats Bar */}
      <div className="mx-5 mb-4 bg-surface2 border border-border rounded-card overflow-hidden">
        <div className="grid grid-cols-3">
          <div className="p-3.5 text-center border-r border-border">
            <div className="font-heading text-[22px] font-bold text-cyan">142</div>
            <div className="text-[10px] text-text-muted mt-1">Total</div>
          </div>
          <div className="p-3.5 text-center border-r border-border">
            <div className="font-heading text-[22px] font-bold text-green">118</div>
            <div className="text-[10px] text-text-muted mt-1">KYC ✓</div>
          </div>
          <div className="p-3.5 text-center">
            <div className="font-heading text-[22px] font-bold text-amber">24</div>
            <div className="text-[10px] text-text-muted mt-1">Pending</div>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="mx-5 mb-3.5 bg-surface2 border border-border rounded-xl px-3.5 py-2.5 flex items-center gap-2.5">
        <Search size={16} className="text-text-muted flex-shrink-0" />
        <input
          type="text"
          placeholder="Cari nama petani..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="flex-1 bg-transparent border-none outline-none text-sm text-text placeholder:text-text-muted"
        />
      </div>

      {/* Subsidy Summary */}
      <div className="mx-5 mb-4 bg-amber-dim border border-amber/30 rounded-xl p-3.5 flex justify-between items-center">
        <div>
          <div className="font-mono text-[9px] tracking-[0.18em] uppercase text-amber mb-1">
            // Subsidi Bulan Ini
          </div>
          <div className="text-[13px] font-semibold">142 voucher pupuk terkirim</div>
        </div>
        <div className="text-right">
          <div className="font-heading text-xl font-bold text-amber">98.6%</div>
          <div className="text-[10px] text-text-muted">Terealisasi</div>
        </div>
      </div>

      {/* Member List */}
      <div className="px-5 flex flex-col gap-2">
        {filteredMembers.map((member, index) => (
          <motion.div
            key={member.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <MemberRow {...member} />
          </motion.div>
        ))}
      </div>

      {/* View More */}
      <motion.div
        className="mx-5 mt-4 text-center py-4 text-xs text-text-muted cursor-pointer tap-active"
        whileTap={{ scale: 0.99 }}
      >
        Lihat 137 anggota lainnya →
      </motion.div>
    </div>
  );
}
