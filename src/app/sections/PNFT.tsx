"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Hexagon, TrendingUp } from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import PNFTCard from "../components/PNFTCard";

const pnftData = [
  {
    id: "pNFT-KS-0049",
    emoji: "🌽",
    name: "Jagung Hibrida",
    petani: "Slamet Riyadi",
    slot: "Slot A-2",
    status: "aktif" as const,
    volume: "8.5 ton",
    collateralValue: "Rp 35.7jt",
    pricePerKg: "Rp 4.200",
    txHash: "4xkL...pQr2",
    actionLabel: "Detail",
  },
  {
    id: "pNFT-KS-0048",
    emoji: "🌾",
    name: "Padi GKP",
    petani: "Wahyu Purnomo",
    slot: "Slot B-1",
    status: "dijaminkan" as const,
    volume: "5.2 ton",
    collateralValue: "Rp 28.6jt",
    pricePerKg: "Rp 5.500",
    loanInfo: "Pinjaman: Rp 20jt aktif",
    actionLabel: "DeFi Status",
  },
  {
    id: "pNFT-KS-0047",
    emoji: "🌶️",
    name: "Cabai Merah Keriting",
    petani: "Budi Santoso",
    slot: "Slot C-1",
    status: "pending" as const,
    volume: "1.8 ton",
    collateralValue: "Rp 68.4jt",
    pricePerKg: "Rp 38.000",
    loanInfo: "Menunggu konfirmasi pemilik",
    actionLabel: "Konfirmasi",
  },
];

export default function PNFT() {
  const [showMintForm, setShowMintForm] = useState(false);

  return (
    <div className="pb-20">
      <SectionHeader
        eyebrow="// 18 pNFT Aktif"
        title="Warehouse"
        highlight="Receipt"
        actionLabel="+ Mint"
        onAction={() => setShowMintForm(!showMintForm)}
        actionVariant="purple"
      />

      {/* Mint Banner */}
      <motion.div
        className="mx-5 mb-5 bg-gradient-to-br from-[#0d1a28] via-[#0a1520] to-[#080b10] border border-purple/35 rounded-card p-5 relative overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {/* Glow effect */}
        <div className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-[radial-gradient(circle,rgba(155,114,232,0.15),transparent_70%)] pointer-events-none" />

        <div className="font-mono text-[9px] tracking-[0.2em] uppercase text-purple mb-2">
          // Metaplex Core · Solana
        </div>
        <div className="font-heading text-xl font-bold mb-1">3 Stok Siap</div>
        <div className="font-heading text-xl font-bold mb-3">Ditokenisasi</div>
        <div className="text-xs text-text-muted mb-5">
          Jadikan aset fisik sebagai jaminan pinjaman DeFi
        </div>

        <div className="flex gap-5 mb-2">
          <div>
            <div className="font-heading text-[22px] font-bold text-purple">18</div>
            <div className="text-[10px] text-text-muted">pNFT Aktif</div>
          </div>
          <div>
            <div className="font-heading text-[22px] font-bold text-amber">Rp 1.8M</div>
            <div className="text-[10px] text-text-muted">Total Agunan</div>
          </div>
        </div>

        <motion.button
          className="absolute bottom-5 right-5 px-4 py-2 bg-purple-dim border border-purple/40 rounded-lg text-[11px] font-bold text-purple tap-active"
          whileTap={{ scale: 0.97 }}
        >
          Lihat Stok Siap →
        </motion.button>
      </motion.div>

      {/* Mint Form */}
      <AnimatePresence>
        {showMintForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mx-5 mb-5 overflow-hidden"
          >
            <div className="bg-surface2 border border-purple/25 rounded-card p-5">
              <div className="font-heading text-base font-bold text-purple mb-4">
                Mint pNFT Baru
              </div>
              <div className="space-y-3">
                <div>
                  <label className="block font-mono text-[9px] tracking-[0.18em] uppercase text-text-muted mb-1">
                    Pilih Stok Gudang
                  </label>
                  <select className="w-full px-3 py-2.5 bg-surface3 border border-border rounded-lg text-text text-sm outline-none focus:border-purple">
                    <option>Jagung — 148.4 ton (Slot A-1)</option>
                    <option>Padi — 92.6 ton (Slot B-1)</option>
                    <option>Cabai — 28.8 ton (Slot C-1)</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block font-mono text-[9px] tracking-[0.18em] uppercase text-text-muted mb-1">
                      Volume (ton)
                    </label>
                    <input
                      type="number"
                      placeholder="0.0"
                      className="w-full px-3 py-2.5 bg-surface3 border border-border rounded-lg text-text text-sm outline-none focus:border-purple"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[9px] tracking-[0.18em] uppercase text-text-muted mb-1">
                      Harga/kg (Rp)
                    </label>
                    <input
                      type="number"
                      placeholder="Pyth oracle"
                      className="w-full px-3 py-2.5 bg-surface3 border border-border rounded-lg text-text text-sm outline-none focus:border-purple"
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-mono text-[9px] tracking-[0.18em] uppercase text-text-muted mb-1">
                    Pemilik / Petani
                  </label>
                  <input
                    type="text"
                    placeholder="Nama petani anggota"
                    className="w-full px-3 py-2.5 bg-surface3 border border-border rounded-lg text-text text-sm outline-none focus:border-purple"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[9px] tracking-[0.18em] uppercase text-text-muted mb-1">
                    Masa Berlaku
                  </label>
                  <input
                    type="text"
                    placeholder="DD / MM / YYYY"
                    className="w-full px-3 py-2.5 bg-surface3 border border-border rounded-lg text-text text-sm outline-none focus:border-purple"
                  />
                </div>
                <motion.button
                  className="w-full py-3 bg-gradient-to-r from-[#7040c8] to-purple text-white font-bold text-sm rounded-lg mt-2 tap-active"
                  whileTap={{ scale: 0.97 }}
                >
                  Mint ke Blockchain →
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* pNFT List */}
      <div className="px-5 flex flex-col gap-3">
        {pnftData.map((pnft, index) => (
          <motion.div
            key={pnft.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <PNFTCard {...pnft} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
