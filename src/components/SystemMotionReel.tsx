import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  FileText,
  MapPin,
  MousePointer2,
  Package,
  Pause,
  Play,
  Receipt,
  Smartphone,
  TrendingUp,
} from "lucide-react";
import { BrandConfig } from "../data/brandConfig";
import { MonogramLogo } from "./MonogramLogo";
import { EASE_PRO } from "./MotionPrimitives";

export type ReelProjectId =
  | "anvaralabs-pos"
  | "anvaralabs-grosir"
  | "absensi"
  | "ai-doc";

interface HeroSystemVideoProps {
  brand: BrandConfig;
  accentHex: string;
  backgroundSrc: string;
}

const HERO_SCENES = [
  {
    id: "kasir",
    label: "Kasir Web",
    windowTitle: "anvaralabs.app/kasir",
    heading: "Transaksi & Rekap Penjualan",
    metricLabel: "Ringkasan Hari Ini",
    metricValue: "Rp 4.820.000",
    metricSub: "38 transaksi selesai",
    bars: [34, 52, 46, 70, 62, 86, 76, 94],
    rows: [
      { id: "n1", title: "Nota #1042 · Paket Grosir", value: "Rp 485.000" },
      { id: "n2", title: "Nota #1043 · Pembelian Tunai", value: "Rp 160.000" },
      { id: "n3", title: "Nota #1044 · Transfer QRIS", value: "Rp 310.000" },
    ],
    cursorTarget: { x: "78%", y: "34%" },
  },
  {
    id: "apk",
    label: "Android APK",
    windowTitle: "absensi.app/monitor",
    heading: "Sinkronisasi Tim Lapangan",
    metricLabel: "Kehadiran Tercatat",
    metricValue: "24 / 25",
    metricSub: "Sinkron ke dashboard admin",
    bars: [58, 66, 72, 69, 82, 88, 92, 96],
    rows: [
      { id: "a1", title: "Raka P. · Check-in Area Kerja", value: "07:54" },
      { id: "a2", title: "Sinta W. · Laporan Kas Lapangan", value: "08:02" },
      { id: "a3", title: "Dedi K. · Verifikasi Lokasi", value: "08:08" },
    ],
    cursorTarget: { x: "72%", y: "58%" },
  },
  {
    id: "dokumen",
    label: "Otomasi AI",
    windowTitle: "dokumen-ai.app/wizard",
    heading: "Penyusunan Dokumen Terstruktur",
    metricLabel: "Status Dokumen",
    metricValue: "DOCX / PDF",
    metricSub: "Tata letak & tabel otomatis",
    bars: [28, 42, 58, 68, 78, 84, 92, 100],
    rows: [
      { id: "d1", title: "1. Struktur Kop & Identitas", value: "Selesai" },
      { id: "d2", title: "2. Pengisian Tabel & Poin", value: "Selesai" },
      { id: "d3", title: "3. Ekspor Siap Cetak", value: "Siap" },
    ],
    cursorTarget: { x: "66%", y: "74%" },
  },
] as const;

const SCENE_DURATION_MS = 4600;

export function HeroSystemVideo({
  brand,
  accentHex,
  backgroundSrc,
}: HeroSystemVideoProps) {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % HERO_SCENES.length);
    }, SCENE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [playing]);

  const scene = HERO_SCENES[sceneIndex];

  return (
    <div className="relative w-full min-h-[340px] sm:min-h-[400px] lg:h-full rounded-2xl overflow-hidden border border-white/[0.12] bg-[#0b0b0e] flex flex-col justify-between">
      {/* Atmospheric moving desk backdrop */}
      <motion.img
        src={backgroundSrc}
        alt="Latar studio pengembangan aplikasi komputer ANVARALABS"
        referrerPolicy="no-referrer"
        animate={
          playing
            ? { scale: [1.03, 1.1, 1.03], x: [0, -8, 0] }
            : { scale: 1.04, x: 0 }
        }
        transition={{
          duration: 18,
          repeat: playing ? Infinity : 0,
          ease: "easeInOut",
        }}
        className="absolute inset-0 w-full h-full object-cover opacity-35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-[#09090b]/85 via-[#09090b]/70 to-[#09090b]/95"
      />

      {/* Running Desktop Window */}
      <div className="relative z-10 p-4 sm:p-6 flex-1 flex flex-col justify-center">
        <div className="relative rounded-xl border border-white/[0.14] bg-[#0d0e12]/90 backdrop-blur-md shadow-2xl overflow-hidden">
          {/* Top Window Bar */}
          <div className="px-3.5 py-2.5 border-b border-white/[0.08] bg-[#121319]/95 flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
            </div>

            <AnimatePresence mode="wait">
              <motion.span
                key={scene.windowTitle}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: EASE_PRO }}
                className="font-mono-num text-[11px] text-zinc-400 truncate"
              >
                {scene.windowTitle}
              </motion.span>
            </AnimatePresence>

            <button
              type="button"
              onClick={() => setPlaying((prev) => !prev)}
              className="inline-flex items-center justify-center w-6 h-6 rounded-md text-zinc-400 hover:text-white hover:bg-white/10 transition-colors shrink-0"
              aria-label={playing ? "Jeda simulasi sistem" : "Putar simulasi sistem"}
              title={playing ? "Jeda" : "Putar"}
            >
              {playing ? (
                <Pause className="w-3.5 h-3.5" />
              ) : (
                <Play className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          {/* Animated System Content */}
          <div className="relative p-4 sm:p-5 min-h-[218px] sm:min-h-[238px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={scene.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: EASE_PRO }}
                className="space-y-4"
              >
                {/* Header & Metric */}
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-[11px] text-zinc-400">
                      {scene.metricLabel}
                    </p>
                    <p className="font-display text-base sm:text-lg font-bold text-white truncate mt-0.5">
                      {scene.heading}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p
                      className="font-mono-num text-sm sm:text-base font-bold"
                      style={{ color: accentHex }}
                    >
                      {scene.metricValue}
                    </p>
                    <p className="text-[11px] text-zinc-500">
                      {scene.metricSub}
                    </p>
                  </div>
                </div>

                {/* Live Animated Chart + Stream */}
                <div className="grid grid-cols-12 gap-3.5 items-end">
                  {/* Chart Panel */}
                  <div className="col-span-5 rounded-lg bg-white/[0.03] border border-white/[0.07] p-2.5 h-[112px] flex items-end gap-1.5">
                    {scene.bars.map((pct, i) => (
                      <motion.div
                        key={`${scene.id}-bar-${i}`}
                        initial={{ scaleY: 0.12, opacity: 0.4 }}
                        animate={{ scaleY: 1, opacity: 1 }}
                        transition={{
                          duration: 0.5,
                          delay: 0.08 + i * 0.055,
                          ease: EASE_PRO,
                        }}
                        style={{
                          height: `${pct}%`,
                          backgroundColor:
                            i === scene.bars.length - 1
                              ? accentHex
                              : "rgba(255,255,255,0.22)",
                        }}
                        className="flex-1 rounded-sm origin-bottom"
                      />
                    ))}
                  </div>

                  {/* Activity Rows */}
                  <div className="col-span-7 space-y-2">
                    {scene.rows.map((row, i) => (
                      <motion.div
                        key={row.id}
                        initial={{ opacity: 0, x: 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.34,
                          delay: 0.14 + i * 0.16,
                          ease: EASE_PRO,
                        }}
                        className="px-2.5 py-2 rounded-lg bg-white/[0.03] border border-white/[0.06] flex items-center justify-between gap-2"
                      >
                        <span className="text-[11px] text-zinc-200 truncate">
                          {row.title}
                        </span>
                        <span className="font-mono-num text-[11px] text-zinc-400 whitespace-nowrap shrink-0">
                          {row.value}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Smooth animated pointer gliding inside the screen */}
            <motion.div
              aria-hidden="true"
              animate={{
                left: scene.cursorTarget.x,
                top: scene.cursorTarget.y,
                scale: [1, 0.88, 1],
              }}
              transition={{
                left: { duration: 0.9, ease: EASE_PRO },
                top: { duration: 0.9, ease: EASE_PRO },
                scale: { duration: 0.45, delay: 0.95 },
              }}
              className="hidden sm:block absolute pointer-events-none z-20"
            >
              <motion.span
                key={`ripple-${scene.id}`}
                initial={{ scale: 0.3, opacity: 0.7 }}
                animate={{ scale: 2.2, opacity: 0 }}
                transition={{ duration: 0.65, delay: 0.9, ease: EASE_PRO }}
                className="absolute -top-2 -left-2 w-5 h-5 rounded-full"
                style={{ border: `1.5px solid ${accentHex}` }}
              />
              <MousePointer2
                className="w-4 h-4 text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)] fill-[#09090b]"
                strokeWidth={2}
              />
            </motion.div>
          </div>

          {/* Slim Scene Progress & Selector Footer */}
          <div className="px-3.5 py-2.5 border-t border-white/[0.07] bg-[#0b0c10]/95 grid grid-cols-3 gap-2.5">
            {HERO_SCENES.map((item, idx) => {
              const active = idx === sceneIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSceneIndex(idx)}
                  className="text-left group focus-visible:outline-none"
                >
                  <div className="h-[2px] w-full rounded-full bg-white/10 overflow-hidden mb-1.5">
                    {active ? (
                      <motion.div
                        key={`prog-${sceneIndex}-${playing}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: playing ? 1 : 0.45 }}
                        transition={{
                          duration: playing ? SCENE_DURATION_MS / 1000 : 0.2,
                          ease: "linear",
                        }}
                        className="h-full w-full origin-left"
                        style={{ backgroundColor: accentHex }}
                      />
                    ) : (
                      <div
                        className="h-full w-full"
                        style={{
                          backgroundColor:
                            idx < sceneIndex ? "rgba(255,255,255,0.3)" : "transparent",
                        }}
                      />
                    )}
                  </div>
                  <span
                    className={`block text-[11px] font-medium truncate transition-colors ${
                      active
                        ? "text-white"
                        : "text-zinc-500 group-hover:text-zinc-300"
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Identity lockup anchored cleanly below running screen */}
      <div className="relative z-10 px-5 sm:px-6 pb-5 pt-1 flex items-end justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <MonogramLogo
            initials={brand.initials}
            style={brand.logoStyle}
            accentHex={accentHex}
            size={44}
            logoUrl={brand.logoUrl}
            useCustomLogo={brand.useCustomLogo}
            alt={`Logo ${brand.studioName}`}
          />
          <div className="min-w-0">
            <p className="font-display text-sm font-bold text-white truncate">
              {brand.studioName}
            </p>
            <p className="text-xs text-zinc-300 truncate">{brand.roleLabel}</p>
          </div>
        </div>
        <span className="font-mono-num text-xs text-zinc-300 whitespace-nowrap shrink-0">
          Web · APK · AI
        </span>
      </div>
    </div>
  );
}

interface ProjectScreenReelProps {
  projectId: ReelProjectId;
  image: string;
  imageAlt: string;
  title: string;
  summary: string;
  accentHex: string;
}

export function ProjectScreenReel({
  projectId,
  image,
  imageAlt,
  title,
  summary,
  accentHex,
}: ProjectScreenReelProps) {
  return (
    <div className="relative h-64 sm:h-80 lg:h-[340px] w-full overflow-hidden bg-[#09090b]">
      {/* Sharp, detailed studio photograph with subtle cinema drift */}
      <motion.img
        src={image}
        alt={imageAlt}
        referrerPolicy="no-referrer"
        animate={{ scale: [1.01, 1.055, 1.01] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="w-full h-full object-cover object-center opacity-100 contrast-[1.06] saturate-[1.08]"
      />
      {/* Bottom-only protective scrim so the upper photo stays crystal clear */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#111114] via-[#111114]/60 via-32% to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#09090b]/45 to-transparent"
      />

      {/* Continuous subtle playback timeline across top edge */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[2px] bg-white/[0.1] overflow-hidden"
      >
        <motion.div
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "linear" }}
          className="h-full w-1/2"
          style={{
            background: `linear-gradient(90deg, transparent, ${accentHex}, transparent)`,
          }}
        />
      </div>

      {/* Live animated mini system preview anchored in upper-right corner */}
      <div
        aria-hidden="true"
        className="absolute top-4 right-4 sm:right-5 hidden sm:flex items-center gap-3 pointer-events-none"
      >
        {projectId === "anvaralabs-pos" && (
          <div className="w-60 rounded-xl border border-white/[0.12] bg-[#0c0d11]/88 backdrop-blur-md p-3 space-y-2.5">
            <div className="flex items-center justify-between text-[11px] text-zinc-300">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Receipt className="w-3.5 h-3.5" style={{ color: accentHex }} />
                Kasir Aktif
              </span>
              <span className="font-mono-num text-zinc-400">Harian</span>
            </div>
            <div className="flex items-end gap-1 h-9">
              {[38, 56, 48, 72, 64, 88, 96].map((h, i) => (
                <motion.span
                  key={i}
                  animate={{ scaleY: [0.55, 1, 0.72, 1] }}
                  transition={{
                    duration: 2.8,
                    delay: i * 0.14,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  style={{
                    height: `${h}%`,
                    backgroundColor: i >= 5 ? accentHex : "rgba(255,255,255,0.22)",
                  }}
                  className="flex-1 rounded-[2px] origin-bottom"
                />
              ))}
            </div>
          </div>
        )}

        {projectId === "anvaralabs-grosir" && (
          <div className="w-60 rounded-xl border border-white/[0.12] bg-[#0c0d11]/88 backdrop-blur-md p-3 space-y-2">
            <div className="flex items-center justify-between text-[11px] text-zinc-300">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Package className="w-3.5 h-3.5" style={{ color: accentHex }} />
                Sinkron Stok Gudang
              </span>
              <TrendingUp className="w-3.5 h-3.5 text-zinc-400" />
            </div>
            {[
              { label: "Eceran", pct: 86 },
              { label: "Lusin", pct: 68 },
              { label: "Partai Dus", pct: 92 },
            ].map((tier, i) => (
              <div key={tier.label} className="space-y-1">
                <div className="flex justify-between text-[10px] text-zinc-400">
                  <span>{tier.label}</span>
                  <span className="font-mono-num text-zinc-200">{tier.pct}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    initial={{ scaleX: 0.2 }}
                    animate={{ scaleX: [0.35, tier.pct / 100, 0.72, tier.pct / 100] }}
                    transition={{
                      duration: 3.8,
                      delay: i * 0.25,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="h-full w-full origin-left rounded-full"
                    style={{ backgroundColor: accentHex }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {projectId === "absensi" && (
          <div className="w-60 rounded-xl border border-white/[0.12] bg-[#0c0d11]/88 backdrop-blur-md p-3 flex items-center gap-3">
            <div className="relative w-12 h-12 rounded-full border border-white/15 flex items-center justify-center shrink-0">
              <motion.span
                animate={{ scale: [0.4, 1.35], opacity: [0.85, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
                className="absolute inset-0 rounded-full"
                style={{ border: `1.5px solid ${accentHex}` }}
              />
              <MapPin className="w-4 h-4 relative z-10" style={{ color: accentHex }} />
            </div>
            <div className="space-y-1.5 flex-1 min-w-0">
              <p className="text-[11px] font-medium text-white flex items-center gap-1.5">
                <Smartphone className="w-3.5 h-3.5 text-zinc-400" />
                Check-in GPS
              </p>
              <motion.p
                animate={{ opacity: [0.55, 1, 0.55] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                className="text-[10px] text-zinc-300 truncate"
              >
                Radius valid terkonfirmasi
              </motion.p>
            </div>
          </div>
        )}

        {projectId === "ai-doc" && (
          <div className="w-60 rounded-xl border border-white/[0.12] bg-[#0c0d11]/88 backdrop-blur-md p-3 space-y-2">
            <div className="flex items-center justify-between text-[11px] text-zinc-300">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <FileText className="w-3.5 h-3.5" style={{ color: accentHex }} />
                Menyusun Dokumen
              </span>
              <span className="inline-flex items-center gap-1 text-[10px]" style={{ color: accentHex }}>
                <Check className="w-3 h-3" />
                PDF
              </span>
            </div>
            <div className="space-y-1.5 pt-0.5">
              {[0.92, 0.78, 0.86, 0.6].map((width, i) => (
                <motion.div
                  key={i}
                  animate={{ scaleX: [0.25, width, width], opacity: [0.35, 1, 0.75] }}
                  transition={{
                    duration: 3.2,
                    delay: i * 0.28,
                    repeat: Infinity,
                    ease: EASE_PRO,
                  }}
                  className="h-1.5 w-full rounded-full origin-left bg-white/25"
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Measured contrast title area */}
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
        <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
          {title}
        </h3>
        <p className="text-xs sm:text-sm text-zinc-200 mt-1 max-w-2xl drop-shadow-[0_1px_8px_rgba(0,0,0,0.9)]">
          {summary}
        </p>
      </div>
    </div>
  );
}
