import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Layers,
  Maximize2,
  QrCode,
  Receipt,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { BrandConfig, buildWhatsappUrl, getAccentPreset } from "../data/brandConfig";
import { EASE_PRO, Reveal } from "./MotionPrimitives";

interface TransactionProofSectionProps {
  brand: BrandConfig;
}

type ReceiptFilter = "all" | "real" | "lunas" | "dp";

interface ReceiptItemLine {
  title: string;
  qtyPrice: string;
  amount: string;
  note: string;
}

interface VerifiedReceipt {
  id: string;
  invoiceNo: string;
  stageLabel: string;
  serviceSummary: string;
  dateLabel: string;
  customerMasked: string;
  programTag: string;
  statusText: string;
  items: ReceiptItemLine[];
  subtotal: string;
  discount?: string;
  expressFee?: string;
  total: string;
  totalNumber: number;
  paidLabel: string;
  paidAmount: string;
  balanceLabel: string;
  balanceAmount: string;
  stamp: "DP / SEBAGIAN" | "LUNAS";
  isRealProof: boolean;
  linkedNote?: string;
  frameGradient: string;
  glowColor: string;
}

const VERIFIED_RECEIPTS: VerifiedReceipt[] = [
  {
    id: "inv-003-dp",
    invoiceNo: "INV-ANV-20261231-003",
    stageLabel: "Tahap 1 · Pembayaran DP",
    serviceSummary: "Penggabungan Jasa PIAUD/3",
    dateLabel: "31 Des 2026, 12.39",
    customerMasked: "N*** Y*** & Tim",
    programTag: "PIAUD/3",
    statusText: "Selesai",
    items: [
      {
        title: "Penggabungan jasa PIAUD/3",
        qtyPrice: "1x Rp 112.000",
        amount: "Rp 112.000",
        note: "Detail pesanan selesai done",
      },
    ],
    subtotal: "Rp 112.000",
    discount: "-Rp 12.000",
    expressFee: "+Rp 500",
    total: "Rp 100.500",
    totalNumber: 100500,
    paidLabel: "Bayar (QRIS)",
    paidAmount: "Rp 39.000",
    balanceLabel: "Sisa",
    balanceAmount: "Rp 61.500",
    stamp: "DP / SEBAGIAN",
    isRealProof: true,
    linkedNote: "Lanjut ke pelunasan pada nota #003 (Lunas)",
    frameGradient: "linear-gradient(135deg, #f59e0b 0%, #38bdf8 50%, #f97316 100%)",
    glowColor: "rgba(245, 158, 11, 0.26)",
  },
  {
    id: "inv-003-lunas",
    invoiceNo: "INV-ANV-20261231-003",
    stageLabel: "Tahap 2 · Pelunasan Resmi",
    serviceSummary: "Penggabungan Jasa PIAUD/3",
    dateLabel: "31 Des 2026, 12.39",
    customerMasked: "N*** Y*** & Tim",
    programTag: "PIAUD/3",
    statusText: "Selesai",
    items: [
      {
        title: "Penggabungan jasa PIAUD/3",
        qtyPrice: "1x Rp 112.000",
        amount: "Rp 112.000",
        note: "Detail pesanan selesai done",
      },
    ],
    subtotal: "Rp 112.000",
    discount: "-Rp 12.000",
    expressFee: "+Rp 500",
    total: "Rp 100.500",
    totalNumber: 100500,
    paidLabel: "Bayar (QRIS)",
    paidAmount: "Rp 100.500",
    balanceLabel: "Kembalian",
    balanceAmount: "Rp 0",
    stamp: "LUNAS",
    isRealProof: true,
    linkedNote: "Pelunasan penuh Rp 100.500 terverifikasi QRIS",
    frameGradient: "linear-gradient(135deg, #10b981 0%, #38bdf8 48%, #2563eb 100%)",
    glowColor: "rgba(16, 185, 129, 0.28)",
  },
  {
    id: "inv-004-lunas",
    invoiceNo: "INV-ANV-20261231-004",
    stageLabel: "Order Satuan · Langsung Lunas",
    serviceSummary: "PPT 10 Slide + Resume",
    dateLabel: "31 Des 2026, 15.39",
    customerMasked: "Y***",
    programTag: "PIAUD/3",
    statusText: "Selesai",
    items: [
      {
        title: "PPT (STANDAR)",
        qtyPrice: "10x Rp 3.000",
        amount: "Rp 30.000",
        note: "Done 10 slide kongkret",
      },
      {
        title: "Resume (standar)",
        qtyPrice: "3x Rp 2.000",
        amount: "Rp 6.000",
        note: "Done sesuai referensi",
      },
    ],
    subtotal: "Rp 36.000",
    total: "Rp 36.000",
    totalNumber: 36000,
    paidLabel: "Bayar (QRIS)",
    paidAmount: "Rp 36.000",
    balanceLabel: "Kembalian",
    balanceAmount: "Rp 0",
    stamp: "LUNAS",
    isRealProof: true,
    linkedNote: "Pembayaran penuh 1x transaksi via QRIS",
    frameGradient: "linear-gradient(135deg, #38bdf8 0%, #8b5cf6 52%, #10b981 100%)",
    glowColor: "rgba(56, 189, 248, 0.26)",
  },
  {
    id: "inv-005",
    invoiceNo: "INV-ANV-20261229-002",
    stageLabel: "Rekap #04 · Paket Komplit",
    serviceSummary: "Makalah + Bonus PPT",
    dateLabel: "29 Des 2026, 19.14",
    customerMasked: "R*** A***",
    programTag: "PGSD/5",
    statusText: "Selesai",
    items: [
      {
        title: "Jasa Pembuatan Makalah (Komplit)",
        qtyPrice: "1x Rp 45.000",
        amount: "Rp 45.000",
        note: "Struktur lengkap + bonus slide PPT",
      },
    ],
    subtotal: "Rp 45.000",
    total: "Rp 45.000",
    totalNumber: 45000,
    paidLabel: "Bayar (QRIS)",
    paidAmount: "Rp 45.000",
    balanceLabel: "Kembalian",
    balanceAmount: "Rp 0",
    stamp: "LUNAS",
    isRealProof: false,
    frameGradient: "linear-gradient(135deg, #2563eb 0%, #38bdf8 50%, #06b6d4 100%)",
    glowColor: "rgba(56, 189, 248, 0.22)",
  },
  {
    id: "inv-006",
    invoiceNo: "INV-ANV-20261228-007",
    stageLabel: "Rekap #05 · Resensi Buku",
    serviceSummary: "Resensi + E-Book & PPT",
    dateLabel: "28 Des 2026, 14.08",
    customerMasked: "S*** M***",
    programTag: "PAI/3",
    statusText: "Selesai",
    items: [
      {
        title: "Jasa Membuat Resensi (Komplit)",
        qtyPrice: "1x Rp 38.000",
        amount: "Rp 38.000",
        note: "Termasuk PDF e-book resmi & PPT",
      },
    ],
    subtotal: "Rp 38.000",
    total: "Rp 38.000",
    totalNumber: 38000,
    paidLabel: "Bayar (QRIS)",
    paidAmount: "Rp 38.000",
    balanceLabel: "Kembalian",
    balanceAmount: "Rp 0",
    stamp: "LUNAS",
    isRealProof: false,
    frameGradient: "linear-gradient(135deg, #8b5cf6 0%, #ec4899 52%, #38bdf8 100%)",
    glowColor: "rgba(139, 92, 246, 0.24)",
  },
  {
    id: "inv-007",
    invoiceNo: "INV-ANV-20261227-004",
    stageLabel: "Rekap #06 · PPT Sidang",
    serviceSummary: "PPT 15 Slide + Cover",
    dateLabel: "27 Des 2026, 10.22",
    customerMasked: "D*** P*** & Tim",
    programTag: "Manajemen/5",
    statusText: "Selesai",
    items: [
      {
        title: "PPT Presentasi Sidang",
        qtyPrice: "15x Rp 3.500",
        amount: "Rp 52.500",
        note: "Desain clean siap presentasi",
      },
      {
        title: "Desain Cover & Divider",
        qtyPrice: "1x Rp 10.000",
        amount: "Rp 10.000",
        note: "Tema selaras warna jurusan",
      },
    ],
    subtotal: "Rp 62.500",
    discount: "-Rp 7.500",
    total: "Rp 55.000",
    totalNumber: 55000,
    paidLabel: "Bayar (QRIS)",
    paidAmount: "Rp 30.000",
    balanceLabel: "Sisa",
    balanceAmount: "Rp 25.000",
    stamp: "DP / SEBAGIAN",
    isRealProof: false,
    frameGradient: "linear-gradient(135deg, #f59e0b 0%, #fb7185 50%, #38bdf8 100%)",
    glowColor: "rgba(245, 158, 11, 0.24)",
  },
  {
    id: "inv-008",
    invoiceNo: "INV-ANV-20261226-001",
    stageLabel: "Rekap #07 · Rapikan Word",
    serviceSummary: "Format & Daftar Pustaka",
    dateLabel: "26 Des 2026, 16.45",
    customerMasked: "A*** F***",
    programTag: "B.Indo/7",
    statusText: "Selesai",
    items: [
      {
        title: "Rapikan Format & Daftar Pustaka",
        qtyPrice: "1x Rp 35.000",
        amount: "Rp 35.000",
        note: "Heading, halaman & Mendeley rapi",
      },
    ],
    subtotal: "Rp 35.000",
    expressFee: "+Rp 5.000",
    total: "Rp 40.000",
    totalNumber: 40000,
    paidLabel: "Bayar (QRIS)",
    paidAmount: "Rp 40.000",
    balanceLabel: "Kembalian",
    balanceAmount: "Rp 0",
    stamp: "LUNAS",
    isRealProof: false,
    frameGradient: "linear-gradient(135deg, #10b981 0%, #06b6d4 52%, #3b82f6 100%)",
    glowColor: "rgba(16, 185, 129, 0.22)",
  },
  {
    id: "inv-009",
    invoiceNo: "INV-ANV-20261224-005",
    stageLabel: "Rekap #08 · Resume Jurnal",
    serviceSummary: "5 Resume + Mind Map",
    dateLabel: "24 Des 2026, 11.30",
    customerMasked: "M*** R***",
    programTag: "Ekonomi/3",
    statusText: "Selesai",
    items: [
      {
        title: "Resume Jurnal Nasional",
        qtyPrice: "5x Rp 4.000",
        amount: "Rp 20.000",
        note: "Ringkas & poin utama jelas",
      },
      {
        title: "Mind Map Visual (PDF/PNG)",
        qtyPrice: "1x Rp 12.000",
        amount: "Rp 12.000",
        note: "Siap lampirkan ke presentasi",
      },
    ],
    subtotal: "Rp 32.000",
    total: "Rp 32.000",
    totalNumber: 32000,
    paidLabel: "Bayar (QRIS)",
    paidAmount: "Rp 32.000",
    balanceLabel: "Kembalian",
    balanceAmount: "Rp 0",
    stamp: "LUNAS",
    isRealProof: false,
    frameGradient: "linear-gradient(135deg, #38bdf8 0%, #818cf8 50%, #c084fc 100%)",
    glowColor: "rgba(129, 140, 248, 0.24)",
  },
  {
    id: "inv-010",
    invoiceNo: "INV-ANV-20261222-009",
    stageLabel: "Rekap #09 · Paket Kelompok",
    serviceSummary: "4 Makalah + 4 PPT",
    dateLabel: "22 Des 2026, 20.12",
    customerMasked: "F*** N*** & Tim",
    programTag: "PIAUD/5",
    statusText: "Selesai",
    items: [
      {
        title: "Bundling 4 Makalah + 4 PPT",
        qtyPrice: "1x Rp 140.000",
        amount: "Rp 140.000",
        note: "Penggabungan tugas satu angkatan",
      },
    ],
    subtotal: "Rp 140.000",
    discount: "-Rp 20.000",
    total: "Rp 120.000",
    totalNumber: 120000,
    paidLabel: "Bayar (QRIS)",
    paidAmount: "Rp 120.000",
    balanceLabel: "Kembalian",
    balanceAmount: "Rp 0",
    stamp: "LUNAS",
    isRealProof: false,
    frameGradient: "linear-gradient(135deg, #10b981 0%, #2dd4bf 50%, #38bdf8 100%)",
    glowColor: "rgba(45, 212, 191, 0.24)",
  },
  {
    id: "inv-011",
    invoiceNo: "INV-ANV-20261220-003",
    stageLabel: "Rekap #10 · Proposal Event",
    serviceSummary: "Proposal + RAB Excel",
    dateLabel: "20 Des 2026, 09.50",
    customerMasked: "T*** K***",
    programTag: "Ilmu Hukum/3",
    statusText: "Selesai",
    items: [
      {
        title: "Proposal Kegiatan Kampus",
        qtyPrice: "1x Rp 50.000",
        amount: "Rp 50.000",
        note: "Format resmi siap diajukan BEM",
      },
      {
        title: "Lampiran RAB Excel Otomatis",
        qtyPrice: "1x Rp 15.000",
        amount: "Rp 15.000",
        note: "Rumus jumlah & rekap aktif",
      },
    ],
    subtotal: "Rp 65.000",
    total: "Rp 65.000",
    totalNumber: 65000,
    paidLabel: "Bayar (QRIS)",
    paidAmount: "Rp 35.000",
    balanceLabel: "Sisa",
    balanceAmount: "Rp 30.000",
    stamp: "DP / SEBAGIAN",
    isRealProof: false,
    frameGradient: "linear-gradient(135deg, #f59e0b 0%, #38bdf8 52%, #10b981 100%)",
    glowColor: "rgba(245, 158, 11, 0.22)",
  },
  {
    id: "inv-012",
    invoiceNo: "INV-ANV-20261218-006",
    stageLabel: "Rekap #11 · Desain Poster",
    serviceSummary: "2 Poster Edukasi A3",
    dateLabel: "18 Des 2026, 15.17",
    customerMasked: "L*** H***",
    programTag: "Keperawatan/3",
    statusText: "Selesai",
    items: [
      {
        title: "Poster Edukasi Kesehatan (A3)",
        qtyPrice: "2x Rp 18.000",
        amount: "Rp 36.000",
        note: "File HD siap cetak & PDF",
      },
    ],
    subtotal: "Rp 36.000",
    total: "Rp 36.000",
    totalNumber: 36000,
    paidLabel: "Bayar (QRIS)",
    paidAmount: "Rp 36.000",
    balanceLabel: "Kembalian",
    balanceAmount: "Rp 0",
    stamp: "LUNAS",
    isRealProof: false,
    frameGradient: "linear-gradient(135deg, #ec4899 0%, #a855f7 52%, #38bdf8 100%)",
    glowColor: "rgba(236, 72, 153, 0.24)",
  },
  {
    id: "inv-013",
    invoiceNo: "INV-ANV-20261215-002",
    stageLabel: "Rekap #12 · Olah Data",
    serviceSummary: "Excel Grafik + Narasi",
    dateLabel: "15 Des 2026, 13.40",
    customerMasked: "H*** S***",
    programTag: "Informatika/5",
    statusText: "Selesai",
    items: [
      {
        title: "Olah Tabel & Grafik Excel",
        qtyPrice: "1x Rp 48.000",
        amount: "Rp 48.000",
        note: "Pivot, rumus & diagram rapi",
      },
      {
        title: "Narasi Interpretasi Hasil",
        qtyPrice: "1x Rp 12.000",
        amount: "Rp 12.000",
        note: "Ringkasan siap masuk laporan",
      },
    ],
    subtotal: "Rp 60.000",
    total: "Rp 60.000",
    totalNumber: 60000,
    paidLabel: "Bayar (QRIS)",
    paidAmount: "Rp 60.000",
    balanceLabel: "Kembalian",
    balanceAmount: "Rp 0",
    stamp: "LUNAS",
    isRealProof: false,
    frameGradient: "linear-gradient(135deg, #06b6d4 0%, #3b82f6 50%, #10b981 100%)",
    glowColor: "rgba(6, 182, 212, 0.24)",
  },
  {
    id: "inv-014",
    invoiceNo: "INV-ANV-20261212-008",
    stageLabel: "Rekap #13 · Artikel Ilmiah",
    serviceSummary: "Artikel Ringkas + Cek",
    dateLabel: "12 Des 2026, 18.05",
    customerMasked: "I*** W***",
    programTag: "PGMI/3",
    statusText: "Selesai",
    items: [
      {
        title: "Artikel Ilmiah Ringkas",
        qtyPrice: "1x Rp 55.000",
        amount: "Rp 55.000",
        note: "Template jurnal & sitasi rapi",
      },
    ],
    subtotal: "Rp 55.000",
    discount: "-Rp 5.000",
    total: "Rp 50.000",
    totalNumber: 50000,
    paidLabel: "Bayar (QRIS)",
    paidAmount: "Rp 50.000",
    balanceLabel: "Kembalian",
    balanceAmount: "Rp 0",
    stamp: "LUNAS",
    isRealProof: false,
    frameGradient: "linear-gradient(135deg, #38bdf8 0%, #10b981 52%, #a855f7 100%)",
    glowColor: "rgba(56, 189, 248, 0.22)",
  },
  {
    id: "inv-015",
    invoiceNo: "INV-ANV-20261210-004",
    stageLabel: "Rekap #14 · Laporan Praktik",
    serviceSummary: "Laporan + Lampiran",
    dateLabel: "10 Des 2026, 21.10",
    customerMasked: "K*** D***",
    programTag: "Akuntansi/5",
    statusText: "Selesai",
    items: [
      {
        title: "Laporan Praktikum & Jurnal",
        qtyPrice: "1x Rp 42.000",
        amount: "Rp 42.000",
        note: "Neraca & tabel rapi terformat",
      },
    ],
    subtotal: "Rp 42.000",
    expressFee: "+Rp 5.000",
    total: "Rp 47.000",
    totalNumber: 47000,
    paidLabel: "Bayar (QRIS)",
    paidAmount: "Rp 47.000",
    balanceLabel: "Kembalian",
    balanceAmount: "Rp 0",
    stamp: "LUNAS",
    isRealProof: false,
    frameGradient: "linear-gradient(135deg, #10b981 0%, #2563eb 52%, #38bdf8 100%)",
    glowColor: "rgba(37, 99, 235, 0.24)",
  },
  {
    id: "inv-016",
    invoiceNo: "INV-ANV-20261208-001",
    stageLabel: "Rekap #15 · Revisi Bab 1–3",
    serviceSummary: "Revisi Bab + Daftar Isi",
    dateLabel: "08 Des 2026, 11.15",
    customerMasked: "E*** Z***",
    programTag: "PGSD/7",
    statusText: "Selesai",
    items: [
      {
        title: "Paket Revisi Bab 1–3 & Daftar Isi",
        qtyPrice: "1x Rp 75.000",
        amount: "Rp 75.000",
        note: "Daftar isi, tabel & gambar otomatis",
      },
    ],
    subtotal: "Rp 75.000",
    discount: "-Rp 10.000",
    total: "Rp 65.000",
    totalNumber: 65000,
    paidLabel: "Bayar (QRIS)",
    paidAmount: "Rp 35.000",
    balanceLabel: "Sisa",
    balanceAmount: "Rp 30.000",
    stamp: "DP / SEBAGIAN",
    isRealProof: false,
    frameGradient: "linear-gradient(135deg, #f59e0b 0%, #a855f7 52%, #38bdf8 100%)",
    glowColor: "rgba(168, 85, 247, 0.24)",
  },
];

function ReceiptPaperCard({
  receipt,
  brand,
  onInspect,
  compact = false,
}: {
  receipt: VerifiedReceipt;
  brand: BrandConfig;
  onInspect?: () => void;
  compact?: boolean;
}) {
  const isLunas = receipt.stamp === "LUNAS";

  return (
    <div
      className={`relative rounded-[22px] bg-[#fcfdff] text-[#0f172a] overflow-hidden flex flex-col justify-between h-full ${
        compact ? "p-5" : "p-5 sm:p-6"
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-65"
        style={{
          background:
            "radial-gradient(circle at 0% 0%, rgba(56,189,248,0.12) 0%, transparent 45%), radial-gradient(circle at 100% 100%, rgba(139,92,246,0.1) 0%, transparent 45%)",
        }}
      />

      <div
        aria-hidden="true"
        className="receipt-shine pointer-events-none absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-white/70 to-transparent"
      />

      <div className="relative z-10 flex flex-col gap-3.5 h-full">
        {/* Official Brand Header */}
        <div className="text-center pb-3 border-b border-dashed border-slate-300">
          <div className="flex items-center justify-center gap-2 mb-2">
            {brand.useCustomLogo && brand.horizontalLogoUrl ? (
              <img
                src={brand.horizontalLogoUrl}
                alt={`Logo resmi ${brand.studioName}`}
                className="h-9 w-auto object-contain"
              />
            ) : (
              <img
                src="/anvara-icon.png"
                alt={`Logo resmi ${brand.studioName}`}
                className="h-9 w-9 object-contain rounded-lg"
              />
            )}
          </div>
          <p className="font-display text-sm font-extrabold text-[#0b1736]">
            Anvara Labs
          </p>
          <p className="font-mono-num text-[11px] text-slate-600 mt-0.5">
            WA: {brand.whatsappNumber.replaceAll("-", "")}
          </p>
        </div>

        {/* Invoice Meta with Censored Name */}
        <div className="font-mono-num text-[11px] sm:text-xs text-slate-700 space-y-1 pb-3 border-b border-dashed border-slate-300">
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500">No:</span>
            <span className="font-bold text-slate-900 truncate">{receipt.invoiceNo}</span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500">Tgl:</span>
            <span>{receipt.dateLabel}</span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500">Pelanggan:</span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-slate-900">
              <span className="px-1.5 py-0.5 rounded bg-slate-200/80 text-slate-800 tracking-wide">
                {receipt.customerMasked}
              </span>
              <span className="text-slate-500 font-normal">· {receipt.programTag}</span>
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500">Status:</span>
            <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
              <CheckCircle2 className="w-3 h-3" />
              {receipt.statusText}
            </span>
          </div>
        </div>

        {/* Line Items */}
        <div className="space-y-3 pb-3 border-b border-dashed border-slate-300 flex-1">
          {receipt.items.map((item) => (
            <div key={item.title} className="space-y-0.5">
              <p className="font-display text-xs sm:text-[13px] font-bold text-[#0b1736]">
                {item.title}
              </p>
              <div className="flex items-center justify-between gap-2 font-mono-num text-[11px] sm:text-xs text-slate-700">
                <span>{item.qtyPrice}</span>
                <span className="font-semibold text-slate-900">{item.amount}</span>
              </div>
              <p className="text-[11px] text-slate-500 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                <span>{item.note}</span>
              </p>
            </div>
          ))}
        </div>

        {/* Calculation Totals */}
        <div className="font-mono-num text-[11px] sm:text-xs space-y-1.5">
          <div className="flex items-center justify-between text-slate-700">
            <span>Subtotal</span>
            <span>{receipt.subtotal}</span>
          </div>
          {receipt.discount && (
            <div className="flex items-center justify-between text-rose-600 font-semibold">
              <span>Diskon</span>
              <span>{receipt.discount}</span>
            </div>
          )}
          {receipt.expressFee && (
            <div className="flex items-center justify-between text-slate-700">
              <span>Express</span>
              <span>{receipt.expressFee}</span>
            </div>
          )}
          <div className="flex items-center justify-between pt-1.5 border-t border-slate-200 text-sm sm:text-base font-extrabold text-[#0b1736]">
            <span>TOTAL</span>
            <span>{receipt.total}</span>
          </div>
          <div className="flex items-center justify-between text-slate-700 pt-1">
            <span className="inline-flex items-center gap-1">
              <QrCode className="w-3 h-3 text-sky-600" />
              {receipt.paidLabel}
            </span>
            <span className="font-semibold text-slate-900">{receipt.paidAmount}</span>
          </div>
          <div className="flex items-center justify-between text-slate-700">
            <span>{receipt.balanceLabel}</span>
            <span
              className={`font-semibold ${
                isLunas ? "text-slate-700" : "text-amber-700"
              }`}
            >
              {receipt.balanceAmount}
            </span>
          </div>
        </div>

        {/* Rotated Official Stamp */}
        <div className="flex justify-center pt-2 pb-1">
          <motion.span
            initial={{ rotate: isLunas ? -6 : -4, scale: 0.92 }}
            animate={{ rotate: isLunas ? -5 : -3, scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            className={`inline-flex items-center gap-1.5 px-5 py-1.5 rounded-lg border-2 font-mono-num text-xs sm:text-sm font-black tracking-[0.14em] uppercase ${
              isLunas
                ? "border-emerald-600 bg-emerald-50 text-emerald-700 shadow-[0_6px_18px_rgba(16,185,129,0.18)]"
                : "border-amber-600 bg-amber-50 text-amber-700 shadow-[0_6px_18px_rgba(245,158,11,0.18)]"
            }`}
          >
            {isLunas ? (
              <CheckCircle2 className="w-3.5 h-3.5" />
            ) : (
              <Clock className="w-3.5 h-3.5" />
            )}
            {receipt.stamp}
          </motion.span>
        </div>

        {/* Footer Note */}
        <p className="text-center text-[10px] sm:text-[11px] leading-relaxed text-slate-500">
          {receipt.isRealProof
            ? "Nota asli disensor demi privasi pelanggan. Terima kasih telah mempercayai Anvara Labs."
            : "Contoh rekap format nota Katalog Jasa Akademik · Nama disamarkan."}
        </p>

        {onInspect && (
          <button
            type="button"
            onClick={onInspect}
            className="mt-1 w-full inline-flex items-center justify-center gap-1.5 h-8 rounded-xl bg-slate-900/5 hover:bg-slate-900/10 border border-slate-200 text-[11px] font-semibold text-slate-700 transition-colors"
          >
            <Maximize2 className="w-3 h-3" />
            Lihat Semua 15 Nota
          </button>
        )}
      </div>
    </div>
  );
}

export function TransactionProofSection({ brand }: TransactionProofSectionProps) {
  const [filter, setFilter] = useState<ReceiptFilter>("all");
  const [showAllInline, setShowAllInline] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedReceiptId, setSelectedReceiptId] = useState<string>(
    VERIFIED_RECEIPTS[0].id
  );
  const [modalFilter, setModalFilter] = useState<ReceiptFilter>("all");
  const accent = getAccentPreset(brand.accentId);

  const counts = useMemo(() => {
    const real = VERIFIED_RECEIPTS.filter((r) => r.isRealProof).length;
    const lunas = VERIFIED_RECEIPTS.filter((r) => r.stamp === "LUNAS").length;
    const dp = VERIFIED_RECEIPTS.filter((r) => r.stamp === "DP / SEBAGIAN").length;
    return { all: VERIFIED_RECEIPTS.length, real, lunas, dp };
  }, []);

  const filterTabs: { id: ReceiptFilter; label: string; count: number }[] = [
    { id: "all", label: "Semua Nota", count: counts.all },
    { id: "real", label: "Nota Asli", count: counts.real },
    { id: "lunas", label: "Lunas", count: counts.lunas },
    { id: "dp", label: "Tahap DP", count: counts.dp },
  ];

  const applyFilter = (list: VerifiedReceipt[], activeFilter: ReceiptFilter) => {
    if (activeFilter === "real") return list.filter((r) => r.isRealProof);
    if (activeFilter === "lunas") return list.filter((r) => r.stamp === "LUNAS");
    if (activeFilter === "dp") return list.filter((r) => r.stamp === "DP / SEBAGIAN");
    return list;
  };

  const filteredMain = useMemo(
    () => applyFilter(VERIFIED_RECEIPTS, filter),
    [filter]
  );

  const visibleGridReceipts = showAllInline ? filteredMain : filteredMain.slice(0, 3);

  const filteredModalList = useMemo(
    () => applyFilter(VERIFIED_RECEIPTS, modalFilter),
    [modalFilter]
  );

  const selectedReceipt =
    VERIFIED_RECEIPTS.find((r) => r.id === selectedReceiptId) || VERIFIED_RECEIPTS[0];

  const selectedModalIndex = Math.max(
    0,
    filteredModalList.findIndex((r) => r.id === selectedReceipt.id)
  );

  const openArchiveAt = (receiptId: string) => {
    setSelectedReceiptId(receiptId);
    setModalFilter("all");
    setModalOpen(true);
  };

  const handleStepReceipt = (dir: -1 | 1) => {
    if (!filteredModalList.length) return;
    const nextIndex =
      (selectedModalIndex + dir + filteredModalList.length) % filteredModalList.length;
    setSelectedReceiptId(filteredModalList[nextIndex].id);
  };

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
      else if (e.key === "ArrowRight") handleStepReceipt(1);
      else if (e.key === "ArrowLeft") handleStepReceipt(-1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const orderCatalogWaHref = buildWhatsappUrl(
    brand.whatsappNumber,
    `Halo ${brand.studioName}, saya melihat arsip 15 rekap bukti nota transaksi katalog jasa akademik di situs Anda dan ingin memesan layanan serupa.`
  );

  return (
    <section
      id="bukti-transaksi"
      className="section-lit-border relative py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06] overflow-x-clip"
    >
      {/* Animated ambient gradient wash behind proof receipts */}
      <div
        aria-hidden="true"
        className="ambient-orb-a pointer-events-none absolute -top-10 left-[10%] w-[440px] h-[340px] rounded-full blur-[110px]"
        style={{
          background:
            "radial-gradient(circle, rgba(56,189,248,0.16) 0%, rgba(37,99,235,0.06) 55%, transparent 75%)",
        }}
      />
      <div
        aria-hidden="true"
        className="ambient-orb-b pointer-events-none absolute bottom-0 right-[8%] w-[480px] h-[360px] rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(16,185,129,0.14) 0%, rgba(139,92,246,0.08) 55%, transparent 78%)",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Heading */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-medium text-sky-300 mb-3">
              <Receipt className="w-3.5 h-3.5" />
              <span>Arsip 15 Rekap Nota · Klik 1 Nota untuk Buka Semua</span>
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
              Bukti Nota Digital Transparan dari{" "}
              <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-emerald-300 bg-clip-text text-transparent">
                Katalog Jasa Akademik
              </span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 mt-3 leading-relaxed">
              Menampilkan <strong className="text-zinc-200">3 nota asli terverifikasi</strong>{" "}
              serta <strong className="text-zinc-200">12 contoh rekap format nota</strong>{" "}
              layanan akademik dengan seluruh nama pelanggan disensor ke inisial.
              Klik salah satu nota untuk langsung menjelajahi semua 15 rekap.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => openArchiveAt(VERIFIED_RECEIPTS[0].id)}
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl border border-sky-400/35 bg-sky-500/10 hover:bg-sky-500/20 text-xs font-semibold text-sky-200 whitespace-nowrap transition-colors"
            >
              <Layers className="w-3.5 h-3.5" />
              Buka Semua 15 Nota
            </button>
            <a
              href="https://anvara-labs.ai.studio/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] text-xs font-semibold text-white whitespace-nowrap transition-colors"
            >
              Katalog Jasa
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href={orderCatalogWaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl text-xs font-semibold whitespace-nowrap transition-opacity hover:opacity-92"
              style={{ backgroundColor: accent.accent, color: accent.ink }}
            >
              Pesan WA
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </Reveal>

        {/* Verified Recap Metrics Strip */}
        <Reveal delay={0.04} className="mb-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 rounded-2xl bg-[#111116]/90 border border-white/[0.09] divide-y lg:divide-y-0 lg:divide-x divide-white/[0.08] backdrop-blur-md">
            <div className="p-4 sm:p-5">
              <p className="text-[11px] uppercase tracking-[0.1em] text-zinc-400">
                Arsip Rekap Nota
              </p>
              <p className="font-mono-num text-xl sm:text-2xl font-bold text-white mt-1">
                {counts.all} Rekap
              </p>
              <p className="text-xs text-zinc-500 mt-0.5">
                {counts.real} nota asli + {counts.all - counts.real} contoh format
              </p>
            </div>
            <div className="p-4 sm:p-5">
              <p className="text-[11px] uppercase tracking-[0.1em] text-zinc-400">
                Total Nota Asli (QRIS)
              </p>
              <p className="font-mono-num text-xl sm:text-2xl font-bold bg-gradient-to-r from-sky-300 to-emerald-300 bg-clip-text text-transparent mt-1">
                Rp 136.500
              </p>
              <p className="text-xs text-zinc-500 mt-0.5">
                Rp 100.500 + Rp 36.000
              </p>
            </div>
            <div className="p-4 sm:p-5">
              <p className="text-[11px] uppercase tracking-[0.1em] text-zinc-400">
                Komposisi Status
              </p>
              <p className="font-display text-xl sm:text-2xl font-bold text-white mt-1 inline-flex items-center gap-2">
                <QrCode className="w-5 h-5 text-sky-400 shrink-0" />
                {counts.lunas} Lunas · {counts.dp} DP
              </p>
              <p className="text-xs text-zinc-500 mt-0.5">
                Pembayaran via QRIS tercatat
              </p>
            </div>
            <div className="p-4 sm:p-5">
              <p className="text-[11px] uppercase tracking-[0.1em] text-zinc-400">
                Privasi Pelanggan
              </p>
              <p className="font-display text-xl sm:text-2xl font-bold text-emerald-300 mt-1 inline-flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 shrink-0" />
                Disensor
              </p>
              <p className="text-xs text-zinc-500 mt-0.5">
                Semua nama pakai inisial
              </p>
            </div>
          </div>
        </Reveal>

        {/* Filter Bar + Inline Expand Toggle */}
        <Reveal delay={0.06} className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div
            role="tablist"
            aria-label="Filter status nota transaksi"
            className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-[#111114] border border-white/[0.08]"
          >
            {filterTabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`relative px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                    active ? "text-white" : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="receipt-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-white/14 border border-white/15"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <span>{tab.label}</span>
                    <span className="font-mono-num text-[10px] text-zinc-400">
                      ({tab.count})
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {filteredMain.length > 3 && (
            <button
              type="button"
              onClick={() => setShowAllInline((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.12] text-xs font-semibold text-zinc-200 transition-colors"
            >
              <span>
                {showAllInline
                  ? "Ringkas (3 Nota)"
                  : `Tampilkan Semua (${filteredMain.length})`}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  showAllInline ? "rotate-180" : ""
                }`}
              />
            </button>
          )}
        </Reveal>

        {/* Animated Gradient Receipt Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          <AnimatePresence mode="popLayout">
            {visibleGridReceipts.map((receipt, idx) => (
              <motion.div
                key={receipt.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.96 }}
                whileHover={{ y: -6, transition: { duration: 0.22, ease: EASE_PRO } }}
                transition={{
                  duration: 0.34,
                  delay: Math.min(idx * 0.04, 0.28),
                  ease: EASE_PRO,
                }}
                onClick={() => openArchiveAt(receipt.id)}
                className="flex flex-col gap-3 cursor-pointer group"
              >
                <div className="flex items-center justify-between gap-2 px-1">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-xs font-semibold text-zinc-200 truncate">
                      {receipt.stageLabel}
                    </span>
                    {receipt.isRealProof && (
                      <span className="px-1.5 py-0.5 rounded bg-sky-500/20 border border-sky-400/35 text-[9px] font-bold uppercase tracking-wide text-sky-200 shrink-0">
                        Asli
                      </span>
                    )}
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-md font-mono-num text-[10px] font-bold border shrink-0 ${
                      receipt.stamp === "LUNAS"
                        ? "bg-emerald-500/15 border-emerald-400/35 text-emerald-300"
                        : "bg-amber-500/15 border-amber-400/35 text-amber-300"
                    }`}
                  >
                    {receipt.stamp === "LUNAS" ? "LUNAS" : "DP"}
                  </span>
                </div>

                {/* Animated Shifting Gradient Rim */}
                <div
                  className="animated-gradient-frame rounded-[24px] p-[2px] flex-1 transition-shadow duration-300"
                  style={{
                    backgroundImage: receipt.frameGradient,
                    boxShadow: `0 20px 54px rgba(0,0,0,0.52), 0 0 30px ${receipt.glowColor}`,
                  }}
                >
                  <ReceiptPaperCard
                    receipt={receipt}
                    brand={brand}
                    onInspect={() => openArchiveAt(receipt.id)}
                  />
                </div>

                {receipt.linkedNote && (
                  <p className="text-[11px] text-zinc-400 px-1 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0" />
                    <span>{receipt.linkedNote}</span>
                  </p>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Compact Quick-Pick Index Strip showing ALL 15 Receipts */}
        {!showAllInline && (
          <Reveal delay={0.08} className="mt-8">
            <div className="rounded-2xl bg-[#111218]/90 border border-white/[0.09] p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                <p className="inline-flex items-center gap-2 text-xs font-semibold text-white">
                  <Sparkles className="w-3.5 h-3.5 text-sky-400" />
                  <span>Indeks Cepat 15 Rekap Nota — klik salah satu untuk membuka semua</span>
                </p>
                <button
                  type="button"
                  onClick={() => openArchiveAt(VERIFIED_RECEIPTS[0].id)}
                  className="text-xs font-semibold text-sky-300 hover:text-sky-200 transition-colors"
                >
                  Buka Galeri Penuh →
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2.5">
                {VERIFIED_RECEIPTS.map((item, idx) => {
                  const isLunas = item.stamp === "LUNAS";
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => openArchiveAt(item.id)}
                      className="text-left p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08] hover:border-sky-400/40 transition-all duration-150 group"
                    >
                      <div className="flex items-center justify-between gap-1.5 mb-1">
                        <span className="font-mono-num text-[10px] font-bold text-zinc-400 group-hover:text-sky-300">
                          #{String(idx + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                            item.isRealProof
                              ? "bg-sky-500/20 text-sky-200"
                              : isLunas
                                ? "bg-emerald-500/15 text-emerald-300"
                                : "bg-amber-500/15 text-amber-300"
                          }`}
                        >
                          {item.isRealProof ? "Asli" : isLunas ? "Lunas" : "DP"}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-white truncate">
                        {item.serviceSummary}
                      </p>
                      <div className="flex items-center justify-between gap-1 mt-1 text-[10px] text-zinc-400 font-mono-num">
                        <span className="truncate">{item.customerMasked}</span>
                        <span className="text-zinc-200 font-semibold shrink-0">
                          {item.total}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>
        )}

        {/* Animated Payment Flow Bar (DP -> Lunas on INV-003) */}
        <Reveal delay={0.1} className="mt-8">
          <div className="rounded-2xl bg-gradient-to-r from-[#11131b] via-[#101826] to-[#0f1c1b] border border-white/[0.1] p-5 sm:p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
              <div>
                <p className="font-mono-num text-[11px] font-semibold text-sky-300">
                  ALUR PEMBAYARAN INV-ANV-20261231-003 (NOTA ASLI)
                </p>
                <p className="text-sm font-semibold text-white mt-0.5">
                  Dari DP sebagian hingga pelunasan penuh 100% tercatat otomatis
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono-num">
                <span className="px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-400/30 text-amber-200">
                  DP Rp 39.000 (39%)
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-zinc-500" />
                <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-400/30 text-emerald-200">
                  Lunas Rp 100.500 (100%)
                </span>
              </div>
            </div>

            <div className="relative h-2.5 rounded-full bg-white/[0.07] overflow-hidden">
              <motion.div
                initial={{ width: "0%" }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 1.25, ease: EASE_PRO }}
                className="h-full rounded-full"
                style={{
                  background:
                    "linear-gradient(90deg, #f59e0b 0%, #38bdf8 48%, #10b981 100%)",
                  boxShadow: "0 0 18px rgba(56, 189, 248, 0.45)",
                }}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-400 mt-3">
              <span>Pesanan diterima · Diskon paket -Rp 12.000 & Express +Rp 500</span>
              <span className="text-emerald-300 font-medium">
                Status akhir: Selesai & Lunas via QRIS
              </span>
            </div>
          </div>
        </Reveal>
      </div>

      {/* FULL 15-RECEIPT ARCHIVE LIGHTBOX MODAL */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            key="all-receipts-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/88 backdrop-blur-md p-3 sm:p-6 flex items-center justify-center"
            role="dialog"
            aria-modal="true"
            aria-label="Arsip lengkap 15 rekap nota digital Anvara Labs"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.24, ease: EASE_PRO }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-6xl max-h-[92vh] rounded-2xl bg-[#0d0f15] border border-white/15 overflow-hidden flex flex-col shadow-[0_32px_100px_rgba(0,0,0,0.85)]"
            >
              {/* Modal Top Bar */}
              <div className="px-4 sm:px-6 py-3.5 bg-[#0a0c11] border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-3 shrink-0">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src="/anvara-icon.png"
                    alt={`Logo resmi ${brand.studioName}`}
                    className="w-8 h-8 rounded-lg bg-white p-0.5 object-contain shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-white truncate">
                      Semua Rekap Nota Katalog Jasa Akademik ({counts.all} Nota)
                    </p>
                    <p className="text-[11px] text-zinc-400 truncate">
                      {counts.real} nota asli terverifikasi + {counts.all - counts.real}{" "}
                      contoh format arsip · Nama disensor
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleStepReceipt(-1)}
                    aria-label="Nota sebelumnya"
                    className="w-8 h-8 rounded-lg bg-white/[0.06] hover:bg-white/[0.14] border border-white/[0.12] flex items-center justify-center text-zinc-200 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="font-mono-num text-xs text-zinc-300 px-1.5">
                    {selectedModalIndex + 1}/{filteredModalList.length || 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleStepReceipt(1)}
                    aria-label="Nota berikutnya"
                    className="w-8 h-8 rounded-lg bg-white/[0.06] hover:bg-white/[0.14] border border-white/[0.12] flex items-center justify-center text-zinc-200 transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    aria-label="Tutup galeri nota"
                    className="w-8 h-8 ml-1 rounded-lg bg-white/[0.08] hover:bg-white/[0.18] border border-white/[0.14] flex items-center justify-center text-white transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Split Body: Left Active Zoomed Receipt | Right Scrollable All 15 Receipts */}
              <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
                {/* Left Pane: Focused Active Receipt */}
                <div className="lg:col-span-5 p-4 sm:p-6 overflow-y-auto flex flex-col items-center justify-start bg-[#0a0c12] border-b lg:border-b-0 lg:border-r border-white/[0.08]">
                  <div className="w-full max-w-sm">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-semibold text-zinc-200 truncate">
                        {selectedReceipt.stageLabel}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-bold border shrink-0 ${
                          selectedReceipt.isRealProof
                            ? "bg-sky-500/20 border-sky-400/40 text-sky-200"
                            : "bg-zinc-500/20 border-zinc-400/30 text-zinc-300"
                        }`}
                      >
                        {selectedReceipt.isRealProof ? "Nota Asli" : "Contoh Arsip"}
                      </span>
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={selectedReceipt.id}
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.98 }}
                        transition={{ duration: 0.2, ease: EASE_PRO }}
                        className="animated-gradient-frame rounded-[24px] p-[2px]"
                        style={{
                          backgroundImage: selectedReceipt.frameGradient,
                          boxShadow: `0 22px 60px rgba(0,0,0,0.7), 0 0 32px ${selectedReceipt.glowColor}`,
                        }}
                      >
                        <ReceiptPaperCard
                          receipt={selectedReceipt}
                          brand={brand}
                          compact
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Right Pane: All 15 Receipts Browser */}
                <div className="lg:col-span-7 p-4 sm:p-5 overflow-y-auto flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex flex-wrap gap-1.5">
                      {filterTabs.map((tab) => {
                        const active = modalFilter === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                              setModalFilter(tab.id);
                              const nextList = applyFilter(VERIFIED_RECEIPTS, tab.id);
                              if (
                                nextList.length &&
                                !nextList.some((r) => r.id === selectedReceiptId)
                              ) {
                                setSelectedReceiptId(nextList[0].id);
                              }
                            }}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                              active
                                ? "bg-sky-500/20 border-sky-400/50 text-white"
                                : "bg-white/[0.03] border-white/[0.08] text-zinc-400 hover:text-zinc-200"
                            }`}
                          >
                            {tab.label} ({tab.count})
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 pb-2">
                    {filteredModalList.map((item) => {
                      const active = item.id === selectedReceipt.id;
                      const isLunas = item.stamp === "LUNAS";
                      const numLabel = String(
                        VERIFIED_RECEIPTS.findIndex((r) => r.id === item.id) + 1
                      ).padStart(2, "0");

                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSelectedReceiptId(item.id)}
                          className={`text-left rounded-2xl p-[1.5px] transition-all duration-150 ${
                            active
                              ? "scale-[1.01]"
                              : "bg-white/[0.08] hover:bg-white/[0.2]"
                          }`}
                          style={
                            active
                              ? {
                                  backgroundImage: item.frameGradient,
                                  boxShadow: `0 0 22px ${item.glowColor}`,
                                }
                              : undefined
                          }
                        >
                          <div className="rounded-[14.5px] bg-[#12151f] p-3 h-full flex flex-col justify-between gap-2">
                            <div>
                              <div className="flex items-center justify-between gap-1.5 mb-1.5">
                                <span className="font-mono-num text-[10px] font-bold text-zinc-400">
                                  #{numLabel}
                                </span>
                                <div className="flex items-center gap-1">
                                  {item.isRealProof && (
                                    <span className="px-1.5 py-0.5 rounded bg-sky-500/20 text-[9px] font-bold text-sky-200">
                                      Asli
                                    </span>
                                  )}
                                  <span
                                    className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                                      isLunas
                                        ? "bg-emerald-500/15 text-emerald-300"
                                        : "bg-amber-500/15 text-amber-300"
                                    }`}
                                  >
                                    {isLunas ? "LUNAS" : "DP"}
                                  </span>
                                </div>
                              </div>
                              <p className="font-display text-xs font-bold text-white line-clamp-1">
                                {item.serviceSummary}
                              </p>
                              <p className="font-mono-num text-[10px] text-zinc-400 truncate mt-0.5">
                                {item.invoiceNo}
                              </p>
                            </div>

                            <div className="pt-2 border-t border-white/[0.07] flex items-center justify-between gap-2 font-mono-num text-[11px]">
                              <span className="text-zinc-400 truncate">
                                {item.customerMasked}
                              </span>
                              <span className="font-bold text-white shrink-0">
                                {item.total}
                              </span>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
