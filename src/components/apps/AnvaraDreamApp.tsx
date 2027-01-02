import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  CalendarPlus,
  Check,
  Download,
  LayoutDashboard,
  PiggyBank,
  Plus,
  RotateCcw,
  Target,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { EASE_PRO } from "../MotionPrimitives";
import {
  SandboxAppearance,
  SandboxThemeId,
  fmtRp,
  getSandboxTheme,
} from "./KatalogKasirNotaApp";

export type DreamTab = "ringkasan" | "pendapatan" | "tabungan" | "target";

export interface DreamSnapshot {
  netIncome: number;
  totalSavings: number;
  savingRatio: number;
  wajibPct: number;
  usahaPct: number;
  nikahPct: number;
  totalModal: number;
  reminderCount: number;
}

interface IncomeEntry {
  id: string;
  title: string;
  category: "Utama" | "Usaha Sampingan" | "Non-Rutin";
  amount: number;
  date: string;
}

interface SavingLog {
  id: string;
  label: string;
  bucket: "Wajib" | "Modal Usaha" | "Modal Menikah";
  amount: number;
  date: string;
}

const INITIAL_INCOMES: IncomeEntry[] = [
  { id: "inc-1", title: "Gaji Utama Bulanan (Contoh)", category: "Utama", amount: 5_200_000, date: "01 Jan 2027" },
  { id: "inc-2", title: "Jasa Desain & Web (Contoh)", category: "Usaha Sampingan", amount: 1_850_000, date: "02 Jan 2027" },
  { id: "inc-3", title: "Bonus Proyek Freelance (Contoh)", category: "Non-Rutin", amount: 650_000, date: "02 Jan 2027" },
];

const INITIAL_SAVINGS: SavingLog[] = [
  { id: "sav-1", label: "Dana Darurat Awal (Contoh)", bucket: "Wajib", amount: 1_200_000, date: "01 Jan 2027" },
  { id: "sav-2", label: "Alokasi Stok & Alat Usaha", bucket: "Modal Usaha", amount: 750_000, date: "02 Jan 2027" },
  { id: "sav-3", label: "Tabungan Rencana Nikah", bucket: "Modal Menikah", amount: 600_000, date: "02 Jan 2027" },
];

function ProgressRing({
  percent,
  size = 84,
  stroke = 7,
  color,
  trackColor,
  label,
  textClass,
}: {
  percent: number;
  size?: number;
  stroke?: number;
  color: string;
  trackColor: string;
  label: string;
  textClass: string;
}) {
  const clamped = Math.max(0, Math.min(100, Math.round(percent)));
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (clamped / 100) * circ;

  return (
    <div className="relative inline-flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={trackColor}
          strokeWidth={stroke}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.6, ease: EASE_PRO }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`font-mono-num text-sm font-extrabold ${textClass}`}>
          {clamped}%
        </span>
        <span className="text-[9px] text-zinc-400 leading-none">{label}</span>
      </div>
    </div>
  );
}

interface AnvaraDreamAppProps {
  compact?: boolean;
  appearance?: SandboxAppearance;
  themeId?: SandboxThemeId;
  activeTab?: DreamTab;
  onTabChange?: (tab: DreamTab) => void;
  onSnapshotChange?: (snapshot: DreamSnapshot) => void;
}

export function AnvaraDreamApp({
  compact = false,
  appearance = "dark",
  themeId = "cyber-gold",
  activeTab: controlledTab,
  onTabChange,
  onSnapshotChange,
}: AnvaraDreamAppProps) {
  const [innerTab, setInnerTab] = useState<DreamTab>("ringkasan");
  const activeTab = controlledTab ?? innerTab;
  const setActiveTab = (tab: DreamTab) => {
    setInnerTab(tab);
    onTabChange?.(tab);
  };

  const isDark = appearance === "dark";
  const theme = getSandboxTheme(themeId);

  const [incomes, setIncomes] = useState<IncomeEntry[]>(INITIAL_INCOMES);
  const [savingsLogs, setSavingsLogs] = useState<SavingLog[]>(INITIAL_SAVINGS);
  const [toast, setToast] = useState("");

  // Mandatory savings
  const [wajibTarget, setWajibTarget] = useState(1_800_000);
  const [wajibCollected, setWajibCollected] = useState(1_200_000);

  // Two life goals (dummy example figures)
  const [usahaTarget, setUsahaTarget] = useState(35_000_000);
  const [usahaCollected, setUsahaCollected] = useState(12_400_000);
  const [usahaYears, setUsahaYears] = useState(2);

  const [nikahTarget, setNikahTarget] = useState(60_000_000);
  const [nikahCollected, setNikahCollected] = useState(16_800_000);
  const [nikahYears, setNikahYears] = useState(3);

  // Add income form
  const [newIncTitle, setNewIncTitle] = useState("");
  const [newIncCat, setNewIncCat] = useState<IncomeEntry["category"]>("Usaha Sampingan");
  const [newIncAmount, setNewIncAmount] = useState(350_000);

  // Reminder demo
  const [reminders, setReminders] = useState([
    { id: "r1", title: "Setor Tabungan Wajib", freq: "Bulanan · Tgl 2" },
    { id: "r2", title: "Cek Arus Kas Usaha", freq: "Mingguan · Minggu" },
  ]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((prev) => (prev === msg ? "" : prev)), 2200);
  };

  const metrics = useMemo(() => {
    const netIncome = incomes.reduce((s, i) => s + i.amount, 0);
    const totalSavings = savingsLogs.reduce((s, i) => s + i.amount, 0);
    const savingRatio = netIncome > 0 ? Math.round((totalSavings / netIncome) * 100) : 0;
    const wajibPct = wajibTarget > 0 ? Math.min(100, Math.round((wajibCollected / wajibTarget) * 100)) : 0;
    const usahaPct = usahaTarget > 0 ? Math.min(100, Math.round((usahaCollected / usahaTarget) * 100)) : 0;
    const nikahPct = nikahTarget > 0 ? Math.min(100, Math.round((nikahCollected / nikahTarget) * 100)) : 0;
    const usahaRemain = Math.max(0, usahaTarget - usahaCollected);
    const nikahRemain = Math.max(0, nikahTarget - nikahCollected);
    const usahaMonthly = Math.ceil(usahaRemain / Math.max(1, usahaYears * 12));
    const nikahMonthly = Math.ceil(nikahRemain / Math.max(1, nikahYears * 12));
    const utamaSum = incomes.filter((i) => i.category === "Utama").reduce((s, i) => s + i.amount, 0);
    const usahaSum = incomes.filter((i) => i.category === "Usaha Sampingan").reduce((s, i) => s + i.amount, 0);
    const nonRutinSum = incomes.filter((i) => i.category === "Non-Rutin").reduce((s, i) => s + i.amount, 0);

    return {
      netIncome,
      totalSavings,
      savingRatio,
      wajibPct,
      wajibRemain: Math.max(0, wajibTarget - wajibCollected),
      usahaPct,
      nikahPct,
      usahaMonthly,
      nikahMonthly,
      totalModal: usahaCollected + nikahCollected,
      totalGoalTarget: usahaTarget + nikahTarget,
      utamaSum,
      usahaSum,
      nonRutinSum,
    };
  }, [incomes, savingsLogs, wajibTarget, wajibCollected, usahaTarget, usahaCollected, usahaYears, nikahTarget, nikahCollected, nikahYears]);

  useEffect(() => {
    onSnapshotChange?.({
      netIncome: metrics.netIncome,
      totalSavings: metrics.totalSavings,
      savingRatio: metrics.savingRatio,
      wajibPct: metrics.wajibPct,
      usahaPct: metrics.usahaPct,
      nikahPct: metrics.nikahPct,
      totalModal: metrics.totalModal,
      reminderCount: reminders.length,
    });
  }, [metrics, reminders.length, onSnapshotChange]);

  const handleAddIncome = () => {
    const label = newIncTitle.trim() || `Pemasukan ${newIncCat}`;
    if (newIncAmount <= 0) return;
    setIncomes((prev) => [
      {
        id: `inc-${Date.now()}`,
        title: label,
        category: newIncCat,
        amount: newIncAmount,
        date: "Hari ini",
      },
      ...prev,
    ]);
    setNewIncTitle("");
    setNewIncAmount(350_000);
    showToast(`+${fmtRp(newIncAmount)} dicatat ke ${newIncCat}`);
  };

  const handleQuickDeposit = (bucket: SavingLog["bucket"], amount: number) => {
    setSavingsLogs((prev) => [
      {
        id: `sav-${Date.now()}`,
        label: `Setoran Cepat ${bucket}`,
        bucket,
        amount,
        date: "Hari ini",
      },
      ...prev,
    ]);
    if (bucket === "Wajib") setWajibCollected((v) => v + amount);
    if (bucket === "Modal Usaha") setUsahaCollected((v) => v + amount);
    if (bucket === "Modal Menikah") setNikahCollected((v) => v + amount);
    showToast(`Setoran ${fmtRp(amount)} masuk ke ${bucket}`);
  };

  const handleExportCsv = () => {
    const rows = [
      ["Tipe", "Judul", "Kategori", "Nominal", "Tanggal"],
      ...incomes.map((i) => ["Pendapatan", i.title, i.category, String(i.amount), i.date]),
      ...savingsLogs.map((s) => ["Tabungan", s.label, s.bucket, String(s.amount), s.date]),
    ];
    const csv = rows.map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "anvaradream-simulasi.csv";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Laporan contoh (.CSV) diunduh");
  };

  const handleExportIcs = () => {
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//ANVARADREAM//Simulasi//ID",
      "BEGIN:VEVENT",
      "SUMMARY:Waktunya cek catatan keuangan ANVARADREAM",
      "DTSTART:20270105T090000Z",
      "DTEND:20270105T091500Z",
      "DESCRIPTION:Pengingat simulasi tabungan wajib & modal impian.",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "anvaradream-pengingat.ics";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Alarm pengingat (.ICS) diunduh");
  };

  const handleReset = () => {
    setIncomes(INITIAL_INCOMES);
    setSavingsLogs(INITIAL_SAVINGS);
    setWajibTarget(1_800_000);
    setWajibCollected(1_200_000);
    setUsahaTarget(35_000_000);
    setUsahaCollected(12_400_000);
    setNikahTarget(60_000_000);
    setNikahCollected(16_800_000);
    showToast("Simulasi ANVARADREAM direset");
  };

  // Surface tokens
  const textMain = isDark ? "text-white" : "text-[#0B132B]";
  const textMuted = isDark ? "text-zinc-400" : "text-slate-500";
  const cardCls = isDark
    ? "bg-white/[0.05] backdrop-blur-md border border-white/[0.11]"
    : "bg-white/88 backdrop-blur-md border border-white shadow-[0_6px_22px_rgba(11,19,43,0.06)]";
  const subCardCls = isDark
    ? "bg-[#081024]/75 border border-white/[0.08]"
    : "bg-slate-50/90 border border-slate-200/70";
  const inputCls = isDark
    ? "bg-[#070d1e] border border-white/[0.14] text-white placeholder:text-zinc-500 focus:outline-none"
    : "bg-slate-50 border border-slate-200 text-[#0B132B] placeholder:text-slate-400 focus:outline-none";
  const trackColor = isDark ? "rgba(255,255,255,0.12)" : "rgba(15,23,42,0.10)";

  const rootBg = isDark
    ? "linear-gradient(155deg, #070d20 0%, #0b132b 52%, #061326 100%)"
    : "linear-gradient(155deg, #ebf3fa 0%, #e4f0fb 50%, #e6f6ee 100%)";

  const navItems: { id: DreamTab; label: string; Icon: typeof LayoutDashboard }[] = [
    { id: "ringkasan", label: "Ringkasan", Icon: LayoutDashboard },
    { id: "pendapatan", label: "Pendapatan", Icon: Wallet },
    { id: "tabungan", label: "Tabungan", Icon: PiggyBank },
    { id: "target", label: "Target", Icon: Target },
  ];

  return (
    <div
      className={`relative w-full overflow-hidden transition-colors duration-300 ${textMain} ${
        compact ? "min-h-[560px]" : "min-h-[545px]"
      }`}
      style={{ background: rootBg }}
    >
      {/* Aurora Liquid Glass Orbs */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-20 -right-16 w-64 h-64 rounded-full blur-3xl ${
          isDark ? "opacity-30" : "opacity-45"
        }`}
        style={{ background: `radial-gradient(circle, ${theme.orbA} 0%, transparent 72%)` }}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-24 -left-16 w-72 h-72 rounded-full blur-3xl ${
          isDark ? "opacity-24" : "opacity-38"
        }`}
        style={{ background: `radial-gradient(circle, ${theme.orbB} 0%, transparent 72%)` }}
      />

      {/* Top Header */}
      <div
        className={`relative z-10 px-4 py-3 backdrop-blur-xl border-b flex items-center justify-between gap-3 ${
          isDark ? "bg-[#070d1e]/82 border-white/[0.08]" : "bg-white/75 border-white/85"
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-white p-1 flex items-center justify-center shrink-0 shadow-sm ring-1 ring-black/5">
            <img
              src="/anvara-icon.png"
              alt="Logo resmi ANVARALABS"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="min-w-0">
            <p className={`font-display text-sm font-extrabold leading-tight truncate ${textMain}`}>
              ANVARADREAM
            </p>
            <p className={`text-[11px] truncate ${textMuted}`}>
              Keuangan Pribadi, Modal Usaha & Menikah
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleExportCsv}
            title="Unduh Laporan CSV"
            className={`hidden sm:inline-flex items-center gap-1 h-7 px-2.5 rounded-full text-[10px] font-bold border transition-colors ${
              isDark
                ? "bg-white/[0.06] border-white/15 text-zinc-200 hover:bg-white/[0.12]"
                : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
            }`}
          >
            <Download className="w-3 h-3" />
            CSV
          </button>
          <span
            className="text-[10px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap border"
            style={{
              backgroundColor: theme.chipBg,
              borderColor: theme.chipBorder,
              color: isDark ? theme.chipTextDark : theme.chipTextLight,
            }}
          >
            Data Contoh
          </span>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="relative z-10 px-3 pt-3">
        <div
          className={`grid grid-cols-4 gap-1 p-1 rounded-2xl border ${
            isDark ? "bg-white/[0.05] border-white/[0.10]" : "bg-white/75 border-white/90"
          }`}
        >
          {navItems.map(({ id, label, Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`relative h-9 px-2 rounded-xl text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors ${
                  active
                    ? "text-white"
                    : isDark
                      ? "text-zinc-400 hover:text-white"
                      : "text-slate-600 hover:text-[#0B132B]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={compact ? "dream-tab-mobile" : "dream-tab-desktop"}
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-xl shadow-sm"
                    style={{ background: theme.headerGradient }}
                    aria-hidden="true"
                  />
                )}
                <Icon className="relative z-10 w-3.5 h-3.5 shrink-0" />
                <span className="relative z-10 truncate">{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Transient Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: EASE_PRO }}
            className="absolute top-28 right-4 z-30 px-3.5 py-2 rounded-xl text-white text-xs font-semibold shadow-lg flex items-center gap-1.5 border border-white/15"
            style={{ background: theme.primaryDark }}
          >
            <Check className="w-3.5 h-3.5" style={{ color: theme.accent }} />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="relative z-10 p-3.5 sm:p-4 max-h-[455px] overflow-y-auto space-y-3">
        <AnimatePresence mode="wait">
          {/* 1. RINGKASAN */}
          {activeTab === "ringkasan" && (
            <motion.div
              key="dream-ringkasan"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: EASE_PRO }}
              className="space-y-3"
            >
              <div className={`grid gap-2.5 ${compact ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-4"}`}>
                {[
                  { label: "Pendapatan Bersih", value: fmtRp(metrics.netIncome), sub: `${incomes.length} catatan bulan ini` },
                  { label: "Total Tabungan", value: fmtRp(metrics.totalSavings), sub: `Rasio ${metrics.savingRatio}%` },
                  { label: "Total Modal Impian", value: fmtRp(metrics.totalModal), sub: "Usaha + Menikah" },
                  { label: "Status Tabungan Wajib", value: `${metrics.wajibPct}%`, sub: metrics.wajibRemain > 0 ? `Kurang ${fmtRp(metrics.wajibRemain)}` : "Target tercapai!" },
                ].map((kpi) => (
                  <div key={kpi.label} className={`p-3 rounded-2xl ${cardCls}`}>
                    <p className={`text-[10px] font-bold uppercase tracking-wider ${textMuted}`}>
                      {kpi.label}
                    </p>
                    <p
                      className="font-mono-num text-sm sm:text-base font-extrabold mt-1 truncate"
                      style={{ color: isDark ? theme.accent : theme.primary }}
                    >
                      {kpi.value}
                    </p>
                    <p className={`text-[10px] mt-0.5 truncate ${textMuted}`}>{kpi.sub}</p>
                  </div>
                ))}
              </div>

              {/* 3 Progress Rings */}
              <div className={`p-3.5 rounded-2xl ${cardCls}`}>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div>
                    <h4 className={`font-display text-xs font-extrabold ${textMain}`}>
                      Fokus Target Keuangan
                    </h4>
                    <p className={`text-[10px] ${textMuted}`}>
                      Progres tabungan wajib & dana jangka menengah
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleReset}
                    className={`text-[10px] font-bold inline-flex items-center gap-1 ${textMuted} hover:underline`}
                  >
                    <RotateCcw className="w-3 h-3" /> Reset
                  </button>
                </div>

                <div className={`grid gap-3 ${compact ? "grid-cols-1" : "grid-cols-3"}`}>
                  {[
                    { title: "Tabungan Wajib", pct: metrics.wajibPct, cur: wajibCollected, tgt: wajibTarget, color: theme.accent, tab: "tabungan" as DreamTab },
                    { title: "Modal Usaha", pct: metrics.usahaPct, cur: usahaCollected, tgt: usahaTarget, color: "#10b981", tab: "target" as DreamTab },
                    { title: "Modal Menikah", pct: metrics.nikahPct, cur: nikahCollected, tgt: nikahTarget, color: "#f472b6", tab: "target" as DreamTab },
                  ].map((item) => (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => setActiveTab(item.tab)}
                      className={`p-3 rounded-xl flex items-center gap-3 text-left transition-transform active:scale-[0.98] ${subCardCls}`}
                    >
                      <ProgressRing
                        percent={item.pct}
                        size={62}
                        stroke={6}
                        color={item.color}
                        trackColor={trackColor}
                        label="Tercapai"
                        textClass={textMain}
                      />
                      <div className="min-w-0">
                        <p className={`text-xs font-extrabold truncate ${textMain}`}>
                          {item.title}
                        </p>
                        <p className={`font-mono-num text-[10px] truncate mt-0.5 ${textMuted}`}>
                          {fmtRp(item.cur)}
                        </p>
                        <p className={`text-[9px] truncate ${textMuted}`}>
                          dari {fmtRp(item.tgt)}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Insight Banner + Quick Actions */}
              <div className={`p-3 rounded-2xl flex flex-wrap items-center justify-between gap-2 ${cardCls}`}>
                <div className="flex items-center gap-2 min-w-0">
                  <TrendingUp className="w-4 h-4 shrink-0" style={{ color: isDark ? theme.accent : theme.primary }} />
                  <p className={`text-xs font-semibold truncate ${textMain}`}>
                    {metrics.wajibRemain === 0
                      ? "Tabungan Wajib Bulan Ini Tercapai — ruang hidup aman!"
                      : `Arus kas sehat · Setor ${fmtRp(metrics.wajibRemain)} lagi untuk capai target wajib.`}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleExportIcs}
                  className="h-7 px-2.5 rounded-lg text-[10px] font-extrabold inline-flex items-center gap-1 shrink-0"
                  style={{ background: theme.ctaGradient, color: theme.ctaInk }}
                >
                  <CalendarPlus className="w-3 h-3" />
                  Alarm .ics
                </button>
              </div>
            </motion.div>
          )}

          {/* 2. PENDAPATAN */}
          {activeTab === "pendapatan" && (
            <motion.div
              key="dream-pendapatan"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: EASE_PRO }}
              className="space-y-3"
            >
              {/* Composition Bars */}
              <div className={`p-3.5 rounded-2xl space-y-2 ${cardCls}`}>
                <div className="flex items-center justify-between gap-2">
                  <h4 className={`font-display text-xs font-extrabold ${textMain}`}>
                    Komposisi Sumber Pendapatan
                  </h4>
                  <span
                    className="font-mono-num text-xs font-extrabold"
                    style={{ color: isDark ? theme.accent : theme.primary }}
                  >
                    {fmtRp(metrics.netIncome)}
                  </span>
                </div>
                <div className="space-y-1.5">
                  {[
                    { label: "Utama Bulanan", val: metrics.utamaSum, color: theme.accent },
                    { label: "Usaha Sampingan", val: metrics.usahaSum, color: "#10b981" },
                    { label: "Non-Rutin", val: metrics.nonRutinSum, color: "#a855f7" },
                  ].map((s) => {
                    const pct = metrics.netIncome > 0 ? Math.round((s.val / metrics.netIncome) * 100) : 0;
                    return (
                      <div key={s.label} className="space-y-0.5">
                        <div className="flex justify-between text-[11px]">
                          <span className={`font-semibold ${textMain}`}>{s.label}</span>
                          <span className={`font-mono-num ${textMuted}`}>
                            {fmtRp(s.val)} ({pct}%)
                          </span>
                        </div>
                        <div className={`h-1.5 rounded-full overflow-hidden ${isDark ? "bg-white/10" : "bg-slate-200"}`}>
                          <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: s.color }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Quick Add Income */}
              <div className={`p-3 rounded-2xl space-y-2 ${cardCls}`}>
                <p className={`text-[11px] font-bold ${textMain}`}>Catat Pemasukan Baru</p>
                <div className={`grid gap-2 ${compact ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-12"}`}>
                  <input
                    type="text"
                    value={newIncTitle}
                    onChange={(e) => setNewIncTitle(e.target.value)}
                    placeholder="Contoh: Fee project website"
                    className={`h-8 px-2.5 rounded-lg text-xs ${inputCls} ${compact ? "" : "sm:col-span-4"}`}
                  />
                  <select
                    value={newIncCat}
                    onChange={(e) => setNewIncCat(e.target.value as IncomeEntry["category"])}
                    className={`h-8 px-2 rounded-lg text-xs font-semibold ${inputCls} ${compact ? "" : "sm:col-span-3"}`}
                  >
                    <option value="Utama" className="bg-slate-900 text-white">Utama</option>
                    <option value="Usaha Sampingan" className="bg-slate-900 text-white">Usaha Sampingan</option>
                    <option value="Non-Rutin" className="bg-slate-900 text-white">Non-Rutin</option>
                  </select>
                  <input
                    type="number"
                    min={0}
                    step={50000}
                    value={newIncAmount}
                    onChange={(e) => setNewIncAmount(Number(e.target.value) || 0)}
                    className={`h-8 px-2.5 rounded-lg text-xs font-mono-num font-bold ${inputCls} ${compact ? "" : "sm:col-span-3"}`}
                  />
                  <button
                    type="button"
                    onClick={handleAddIncome}
                    className={`h-8 px-2.5 rounded-lg text-xs font-extrabold inline-flex items-center justify-center gap-1 ${compact ? "" : "sm:col-span-2"}`}
                    style={{ background: theme.ctaGradient, color: theme.ctaInk }}
                  >
                    <Plus className="w-3.5 h-3.5" /> Tambah
                  </button>
                </div>
              </div>

              {/* Income List */}
              <div className="space-y-2">
                {incomes.map((inc) => (
                  <div key={inc.id} className={`p-3 rounded-2xl flex items-center justify-between gap-2 ${cardCls}`}>
                    <div className="min-w-0">
                      <p className={`text-xs font-bold truncate ${textMain}`}>{inc.title}</p>
                      <p className={`text-[10px] ${textMuted}`}>
                        {inc.category} · {inc.date}
                      </p>
                    </div>
                    <span className="font-mono-num text-xs font-extrabold text-emerald-400 whitespace-nowrap">
                      +{fmtRp(inc.amount)}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* 3. TABUNGAN WAJIB */}
          {activeTab === "tabungan" && (
            <motion.div
              key="dream-tabungan"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: EASE_PRO }}
              className="space-y-3"
            >
              <div className={`p-4 rounded-2xl flex flex-col sm:flex-row items-center gap-4 ${cardCls}`}>
                <ProgressRing
                  percent={metrics.wajibPct}
                  size={104}
                  stroke={9}
                  color={theme.accent}
                  trackColor={trackColor}
                  label="Wajib"
                  textClass={textMain}
                />
                <div className="flex-1 text-center sm:text-left space-y-1.5 min-w-0">
                  <p className={`text-[10px] font-bold uppercase tracking-wider ${textMuted}`}>
                    Tabungan Wajib Bulanan (Dana Darurat)
                  </p>
                  <p className={`font-mono-num text-lg font-extrabold ${textMain}`}>
                    {fmtRp(wajibCollected)}{" "}
                    <span className={`text-xs font-normal ${textMuted}`}>
                      / {fmtRp(wajibTarget)}
                    </span>
                  </p>
                  <p className={`text-[11px] ${textMuted}`}>
                    {metrics.wajibRemain === 0
                      ? "Target tabungan wajib bulan ini sudah tercapai!"
                      : `Kurang ${fmtRp(metrics.wajibRemain)} lagi dari target.`}
                  </p>
                  <div className="flex flex-wrap justify-center sm:justify-start gap-1.5 pt-1">
                    {[100_000, 250_000, 500_000].map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => handleQuickDeposit("Wajib", amt)}
                        className="h-7 px-2.5 rounded-full text-[10px] font-extrabold transition-opacity hover:opacity-90"
                        style={{ background: theme.ctaGradient, color: theme.ctaInk }}
                      >
                        +{amt / 1000}rb
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className={`p-3.5 rounded-2xl space-y-2 ${cardCls}`}>
                <div className="flex items-center justify-between gap-2">
                  <h4 className={`font-display text-xs font-extrabold ${textMain}`}>
                    Riwayat Setoran Tabungan
                  </h4>
                  <button
                    type="button"
                    onClick={() => {
                      setReminders((prev) => [
                        ...prev,
                        { id: `r-${Date.now()}`, title: "Setor Modal Usaha", freq: "Bulanan · Tgl 25" },
                      ]);
                      showToast("Pengingat notifikasi ditambahkan");
                    }}
                    className={`text-[10px] font-bold inline-flex items-center gap-1 ${textMuted} hover:underline`}
                  >
                    <Bell className="w-3 h-3" /> + Pengingat
                  </button>
                </div>
                <div className="space-y-1.5">
                  {savingsLogs.map((s) => (
                    <div key={s.id} className={`p-2.5 rounded-xl flex items-center justify-between gap-2 ${subCardCls}`}>
                      <div className="min-w-0">
                        <p className={`text-xs font-bold truncate ${textMain}`}>{s.label}</p>
                        <p className={`text-[10px] ${textMuted}`}>{s.bucket} · {s.date}</p>
                      </div>
                      <span
                        className="font-mono-num text-xs font-extrabold whitespace-nowrap"
                        style={{ color: isDark ? theme.accent : theme.primary }}
                      >
                        +{fmtRp(s.amount)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* 4. TARGET MODAL USAHA & MENIKAH */}
          {activeTab === "target" && (
            <motion.div
              key="dream-target"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: EASE_PRO }}
              className={`grid gap-3 ${compact ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2"}`}
            >
              {/* Modal Usaha */}
              <div className={`p-4 rounded-2xl space-y-3 ${cardCls}`}>
                <div className="flex items-center gap-3">
                  <ProgressRing
                    percent={metrics.usahaPct}
                    size={74}
                    stroke={7}
                    color="#10b981"
                    trackColor={trackColor}
                    label="Usaha"
                    textClass={textMain}
                  />
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase text-emerald-400">
                      Target Modal Usaha
                    </p>
                    <p className={`font-mono-num text-sm font-extrabold ${textMain}`}>
                      {fmtRp(usahaCollected)}
                    </p>
                    <p className={`text-[11px] ${textMuted}`}>
                      Target: {fmtRp(usahaTarget)} ({usahaYears} thn)
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className={`block text-[10px] font-bold mb-0.5 ${textMuted}`}>
                      Target (Rp)
                    </label>
                    <input
                      type="number"
                      step={1000000}
                      value={usahaTarget}
                      onChange={(e) => setUsahaTarget(Math.max(0, Number(e.target.value) || 0))}
                      className={`w-full h-8 px-2 rounded-lg text-xs font-mono-num font-bold ${inputCls}`}
                    />
                  </div>
                  <div>
                    <label className={`block text-[10px] font-bold mb-0.5 ${textMuted}`}>
                      Waktu (Tahun)
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={10}
                      value={usahaYears}
                      onChange={(e) => setUsahaYears(Math.max(1, Number(e.target.value) || 1))}
                      className={`w-full h-8 px-2 rounded-lg text-xs font-mono-num font-bold ${inputCls}`}
                    />
                  </div>
                </div>

                <div className={`p-2.5 rounded-xl flex justify-between text-[11px] ${subCardCls}`}>
                  <span className={textMuted}>Setoran Bulanan Ideal</span>
                  <span className="font-mono-num font-extrabold text-emerald-400">
                    {fmtRp(metrics.usahaMonthly)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleQuickDeposit("Modal Usaha", 500_000)}
                  className="w-full h-8 rounded-xl text-xs font-extrabold"
                  style={{ background: theme.ctaGradient, color: theme.ctaInk }}
                >
                  + Setor Rp 500.000 ke Modal Usaha
                </button>
              </div>

              {/* Modal Menikah */}
              <div className={`p-4 rounded-2xl space-y-3 ${cardCls}`}>
                <div className="flex items-center gap-3">
                  <ProgressRing
                    percent={metrics.nikahPct}
                    size={74}
                    stroke={7}
                    color="#f472b6"
                    trackColor={trackColor}
                    label="Nikah"
                    textClass={textMain}
                  />
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase text-pink-400">
                      Target Modal Menikah
                    </p>
                    <p className={`font-mono-num text-sm font-extrabold ${textMain}`}>
                      {fmtRp(nikahCollected)}
                    </p>
                    <p className={`text-[11px] ${textMuted}`}>
                      Target: {fmtRp(nikahTarget)} ({nikahYears} thn)
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className={`block text-[10px] font-bold mb-0.5 ${textMuted}`}>
                      Target (Rp)
                    </label>
                    <input
                      type="number"
                      step={1000000}
                      value={nikahTarget}
                      onChange={(e) => setNikahTarget(Math.max(0, Number(e.target.value) || 0))}
                      className={`w-full h-8 px-2 rounded-lg text-xs font-mono-num font-bold ${inputCls}`}
                    />
                  </div>
                  <div>
                    <label className={`block text-[10px] font-bold mb-0.5 ${textMuted}`}>
                      Waktu (Tahun)
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={10}
                      value={nikahYears}
                      onChange={(e) => setNikahYears(Math.max(1, Number(e.target.value) || 1))}
                      className={`w-full h-8 px-2 rounded-lg text-xs font-mono-num font-bold ${inputCls}`}
                    />
                  </div>
                </div>

                <div className={`p-2.5 rounded-xl flex justify-between text-[11px] ${subCardCls}`}>
                  <span className={textMuted}>Setoran Bulanan Ideal</span>
                  <span className="font-mono-num font-extrabold text-pink-400">
                    {fmtRp(metrics.nikahMonthly)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleQuickDeposit("Modal Menikah", 500_000)}
                  className="w-full h-8 rounded-xl text-xs font-extrabold"
                  style={{ background: theme.ctaGradient, color: theme.ctaInk }}
                >
                  + Setor Rp 500.000 ke Modal Menikah
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
