import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  ExternalLink,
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

type ReceiptFilter = "all" | "dp" | "lunas";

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
  dateLabel: string;
  customerMasked: string;
  programTag: string;
  statusText: string;
  items: ReceiptItemLine[];
  subtotal: string;
  discount?: string;
  expressFee?: string;
  total: string;
  paidLabel: string;
  paidAmount: string;
  balanceLabel: string;
  balanceAmount: string;
  stamp: "DP / SEBAGIAN" | "LUNAS";
  linkedNote?: string;
  frameGradient: string;
  glowColor: string;
}

const VERIFIED_RECEIPTS: VerifiedReceipt[] = [
  {
    id: "inv-003-dp",
    invoiceNo: "INV-ANV-20261231-003",
    stageLabel: "Tahap 1 · Pembayaran DP",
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
    paidLabel: "Bayar (QRIS)",
    paidAmount: "Rp 39.000",
    balanceLabel: "Sisa",
    balanceAmount: "Rp 61.500",
    stamp: "DP / SEBAGIAN",
    linkedNote: "Lanjut ke pelunasan pada nota #003 (Lunas)",
    frameGradient: "linear-gradient(135deg, #f59e0b 0%, #38bdf8 50%, #f97316 100%)",
    glowColor: "rgba(245, 158, 11, 0.24)",
  },
  {
    id: "inv-003-lunas",
    invoiceNo: "INV-ANV-20261231-003",
    stageLabel: "Tahap 2 · Pelunasan Resmi",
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
    paidLabel: "Bayar (QRIS)",
    paidAmount: "Rp 100.500",
    balanceLabel: "Kembalian",
    balanceAmount: "Rp 0",
    stamp: "LUNAS",
    linkedNote: "Pelunasan penuh Rp 100.500 terverifikasi QRIS",
    frameGradient: "linear-gradient(135deg, #10b981 0%, #38bdf8 48%, #2563eb 100%)",
    glowColor: "rgba(16, 185, 129, 0.28)",
  },
  {
    id: "inv-004-lunas",
    invoiceNo: "INV-ANV-20261231-004",
    stageLabel: "Order Satuan · Langsung Lunas",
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
    paidLabel: "Bayar (QRIS)",
    paidAmount: "Rp 36.000",
    balanceLabel: "Kembalian",
    balanceAmount: "Rp 0",
    stamp: "LUNAS",
    linkedNote: "Pembayaran penuh 1x transaksi via QRIS",
    frameGradient: "linear-gradient(135deg, #38bdf8 0%, #8b5cf6 52%, #10b981 100%)",
    glowColor: "rgba(56, 189, 248, 0.26)",
  },
];

const FILTER_TABS: { id: ReceiptFilter; label: string; count: number }[] = [
  { id: "all", label: "Semua Nota", count: 3 },
  { id: "dp", label: "Tahap DP", count: 1 },
  { id: "lunas", label: "Lunas", count: 2 },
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
      className={`relative rounded-[22px] bg-[#fcfdff] text-[#0f172a] overflow-hidden flex flex-col justify-between ${
        compact ? "p-5" : "p-5 sm:p-6"
      }`}
    >
      {/* Subtle diagonal soft gradient paper tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-65"
        style={{
          background:
            "radial-gradient(circle at 0% 0%, rgba(56,189,248,0.12) 0%, transparent 45%), radial-gradient(circle at 100% 100%, rgba(139,92,246,0.1) 0%, transparent 45%)",
        }}
      />

      {/* Moving light reflection */}
      <div
        aria-hidden="true"
        className="receipt-shine pointer-events-none absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-white/70 to-transparent"
      />

      <div className="relative z-10 flex flex-col gap-3.5">
        {/* Official Brand Header */}
        <div className="text-center pb-3 border-b border-dashed border-slate-300">
          <div className="flex justify-center mb-2">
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
        <div className="space-y-3 pb-3 border-b border-dashed border-slate-300">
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
            whileInView={{ rotate: isLunas ? -5 : -3, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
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
        <p className="text-center text-[10px] sm:text-[11px] leading-relaxed text-slate-500 pt-1">
          Terima kasih telah mempercayakan kebutuhanmu pada Anvara Labs. Nota asli
          telah disensor demi privasi pelanggan.
        </p>

        {onInspect && (
          <button
            type="button"
            onClick={onInspect}
            className="mt-1 w-full inline-flex items-center justify-center gap-1.5 h-8 rounded-xl bg-slate-900/5 hover:bg-slate-900/10 border border-slate-200 text-[11px] font-semibold text-slate-700 transition-colors"
          >
            <Maximize2 className="w-3 h-3" />
            Perbesar Nota
          </button>
        )}
      </div>
    </div>
  );
}

export function TransactionProofSection({ brand }: TransactionProofSectionProps) {
  const [filter, setFilter] = useState<ReceiptFilter>("all");
  const [selectedReceiptId, setSelectedReceiptId] = useState<string | null>(null);
  const accent = getAccentPreset(brand.accentId);

  useEffect(() => {
    if (!selectedReceiptId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedReceiptId(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedReceiptId]);

  const visibleReceipts =
    filter === "all"
      ? VERIFIED_RECEIPTS
      : VERIFIED_RECEIPTS.filter((r) =>
          filter === "lunas" ? r.stamp === "LUNAS" : r.stamp === "DP / SEBAGIAN"
        );

  const selectedReceipt = selectedReceiptId
    ? VERIFIED_RECEIPTS.find((r) => r.id === selectedReceiptId) || null
    : null;

  const orderCatalogWaHref = buildWhatsappUrl(
    brand.whatsappNumber,
    `Halo ${brand.studioName}, saya melihat bukti nota transaksi katalog jasa akademik di situs Anda dan ingin memesan layanan serupa.`
  );

  return (
    <section
      id="bukti-transaksi"
      className="section-lit-border relative py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06] overflow-x-clip"
    >
      {/* Animated ambient gradient wash behind proof receipts */}
      <div
        aria-hidden="true"
        className="ambient-orb-a pointer-events-none absolute -top-10 left-[12%] w-[420px] h-[320px] rounded-full blur-[110px]"
        style={{
          background:
            "radial-gradient(circle, rgba(56,189,248,0.16) 0%, rgba(37,99,235,0.06) 55%, transparent 75%)",
        }}
      />
      <div
        aria-hidden="true"
        className="ambient-orb-b pointer-events-none absolute bottom-0 right-[8%] w-[460px] h-[340px] rounded-full blur-[120px]"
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
              <span>Rekap Bukti Transaksi Asli · Nama Disensor</span>
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
              Bukti Nota Digital Transparan dari{" "}
              <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-emerald-300 bg-clip-text text-transparent">
                Katalog Jasa Akademik
              </span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 mt-3 leading-relaxed">
              Seluruh nota direkap ulang langsung dari transaksi nyata Katalog Jasa &
              Kasir Nota {brand.studioName} dengan nama pelanggan disamarkan ke inisial
              demi menjaga privasi.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href="https://anvara-labs.ai.studio/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] text-xs font-semibold text-white whitespace-nowrap transition-colors"
            >
              Buka Katalog Jasa
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href={orderCatalogWaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl text-xs font-semibold whitespace-nowrap transition-opacity hover:opacity-92"
              style={{ backgroundColor: accent.accent, color: accent.ink }}
            >
              Pesan via WhatsApp
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </Reveal>

        {/* Verified Recap Metrics Strip */}
        <Reveal delay={0.04} className="mb-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 rounded-2xl bg-[#111116]/90 border border-white/[0.09] divide-y lg:divide-y-0 lg:divide-x divide-white/[0.08] backdrop-blur-md">
            <div className="p-4 sm:p-5">
              <p className="text-[11px] uppercase tracking-[0.1em] text-zinc-400">
                Order Terealisasi
              </p>
              <p className="font-mono-num text-xl sm:text-2xl font-bold text-white mt-1">
                2 Transaksi
              </p>
              <p className="text-xs text-zinc-500 mt-0.5">
                3 catatan nota (DP & Lunas)
              </p>
            </div>
            <div className="p-4 sm:p-5">
              <p className="text-[11px] uppercase tracking-[0.1em] text-zinc-400">
                Total Nilai Terverifikasi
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
                Metode Pembayaran
              </p>
              <p className="font-display text-xl sm:text-2xl font-bold text-white mt-1 inline-flex items-center gap-2">
                <QrCode className="w-5 h-5 text-sky-400" />
                QRIS
              </p>
              <p className="text-xs text-zinc-500 mt-0.5">
                DP & pelunasan tercatat jelas
              </p>
            </div>
            <div className="p-4 sm:p-5">
              <p className="text-[11px] uppercase tracking-[0.1em] text-zinc-400">
                Privasi Pelanggan
              </p>
              <p className="font-display text-xl sm:text-2xl font-bold text-emerald-300 mt-1 inline-flex items-center gap-2">
                <ShieldCheck className="w-5 h-5" />
                Disensor
              </p>
              <p className="text-xs text-zinc-500 mt-0.5">
                Inisial N*** Y*** & Y***
              </p>
            </div>
          </div>
        </Reveal>

        {/* Filter Bar */}
        <Reveal delay={0.06} className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div
            role="tablist"
            aria-label="Filter status nota transaksi"
            className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-[#111114] border border-white/[0.08]"
          >
            {FILTER_TABS.map((tab) => {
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

          <p className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
            <Sparkles className="w-3.5 h-3.5 text-sky-400 shrink-0" />
            <span>31 Des 2026 · Rekap tanpa duplikasi foto</span>
          </p>
        </Reveal>

        {/* Animated Gradient Receipt Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          <AnimatePresence mode="popLayout">
            {visibleReceipts.map((receipt, idx) => (
              <motion.div
                key={receipt.id}
                layout
                initial={{ opacity: 0, y: 22, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.96 }}
                whileHover={{ y: -6, transition: { duration: 0.22, ease: EASE_PRO } }}
                transition={{
                  duration: 0.36,
                  delay: idx * 0.06,
                  ease: EASE_PRO,
                }}
                className="flex flex-col gap-3"
              >
                <div className="flex items-center justify-between gap-2 px-1">
                  <span className="text-xs font-semibold text-zinc-200">
                    {receipt.stageLabel}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-md font-mono-num text-[10px] font-bold border ${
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
                  className="animated-gradient-frame rounded-[24px] p-[2px] transition-shadow duration-300"
                  style={{
                    backgroundImage: receipt.frameGradient,
                    boxShadow: `0 22px 58px rgba(0,0,0,0.55), 0 0 34px ${receipt.glowColor}`,
                  }}
                >
                  <ReceiptPaperCard
                    receipt={receipt}
                    brand={brand}
                    onInspect={() => setSelectedReceiptId(receipt.id)}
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

        {/* Animated Payment Flow Bar (DP -> Lunas on INV-003) */}
        <Reveal delay={0.1} className="mt-10">
          <div className="rounded-2xl bg-gradient-to-r from-[#11131b] via-[#101826] to-[#0f1c1b] border border-white/[0.1] p-5 sm:p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
              <div>
                <p className="font-mono-num text-[11px] font-semibold text-sky-300">
                  ALUR PEMBAYARAN INV-ANV-20261231-003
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

      {/* Focused Receipt Modal */}
      <AnimatePresence>
        {selectedReceipt && (
          <motion.div
            key="receipt-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/82 backdrop-blur-md p-4 flex items-center justify-center"
            role="dialog"
            aria-modal="true"
            aria-label={`Detail nota ${selectedReceipt.invoiceNo}`}
            onClick={() => setSelectedReceiptId(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.22, ease: EASE_PRO }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md max-h-[92vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-3 px-1">
                <span className="text-xs font-semibold text-zinc-200">
                  {selectedReceipt.stageLabel} · Disensor
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedReceiptId(null)}
                  aria-label="Tutup detail nota"
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div
                className="animated-gradient-frame rounded-[24px] p-[2px]"
                style={{
                  backgroundImage: selectedReceipt.frameGradient,
                  boxShadow: `0 28px 80px rgba(0,0,0,0.75), 0 0 40px ${selectedReceipt.glowColor}`,
                }}
              >
                <ReceiptPaperCard receipt={selectedReceipt} brand={brand} compact />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
