import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BatteryFull,
  Bell,
  BookOpen,
  CreditCard,
  ExternalLink,
  FileText,
  History,
  LayoutDashboard,
  Lock,
  Monitor,
  Moon,
  Palette,
  PiggyBank,
  Receipt,
  ScanBarcode,
  ShieldCheck,
  ShoppingCart,
  Signal,
  Smartphone,
  Sparkles,
  Sun,
  Target,
  Wallet,
  Wifi,
} from "lucide-react";
import { BrandConfig, buildWhatsappUrl, getAccentPreset } from "../data/brandConfig";
import { EASE_PRO, Reveal } from "./MotionPrimitives";
import { MonogramLogo } from "./MonogramLogo";
import {
  AppTab,
  KatalogKasirNotaApp,
  SANDBOX_THEMES,
  SandboxAppearance,
  SandboxSnapshot,
  SandboxThemeId,
  fmtRp,
  getSandboxTheme,
} from "./apps/KatalogKasirNotaApp";
import {
  LibraryOSApp,
  LibrarySnapshot,
  LibraryTab,
} from "./apps/LibraryOSApp";
import {
  AnvaraDreamApp,
  DreamSnapshot,
  DreamTab,
} from "./apps/AnvaraDreamApp";

interface FinishedAppsShowcaseProps {
  brand: BrandConfig;
}

type ViewMode = "desktop" | "mobile";
type FinishedAppId = "anvara-katalog-kasir" | "libraryos-sdn-cipanas" | "anvara-dream";

interface FinishedAppMeta {
  id: FinishedAppId;
  number: string;
  tabLabel: string;
  name: string;
  phoneTitle: string;
  phoneSubtitle: string;
  phoneMonogram: string;
  category: string;
  liveUrl: string;
  displayHost: string;
  summary: string;
  sandboxHint: string;
}

const FINISHED_APPS: FinishedAppMeta[] = [
  {
    id: "anvara-katalog-kasir",
    number: "01",
    tabLabel: "Katalog & Kasir Nota",
    name: "Anvara Labs — Katalog Jasa & Kasir Nota",
    phoneTitle: "Anvara Labs PWA",
    phoneSubtitle: "Katalog & Kasir · Cianjur",
    phoneMonogram: "AL",
    category: "Web App / PWA",
    liveUrl: "https://anvara-labs.ai.studio/",
    displayHost: "anvara-labs.ai.studio",
    summary:
      "Aplikasi katalog layanan, kasir hitung nota otomatis, cetak nota digital PNG, dan salin ringkasan WhatsApp dalam antarmuka Liquid Glass dengan mode Dark & simulasi warna tema.",
    sandboxHint:
      "Ganti mode Dark/Light atau warna tema di atas untuk melihat perubahan langsung di Desktop & layar HP.",
  },
  {
    id: "libraryos-sdn-cipanas",
    number: "02",
    tabLabel: "LibraryOS SDN Cipanas 1",
    name: "LibraryOS — SDN Cipanas 1",
    phoneTitle: "LibraryOS PWA",
    phoneSubtitle: "SDN Cipanas 1 · Cianjur",
    phoneMonogram: "LO",
    category: "Sistem Perpustakaan / PWA",
    liveUrl: "https://libraryos-sdn-cipanas-1.ai.studio/",
    displayHost: "libraryos-sdn-cipanas-1.ai.studio",
    summary:
      "Sistem manajemen perpustakaan sekolah lengkap dengan ringkasan statistik, katalog buku & rak, sirkulasi pinjam/kembali/denda otomatis, dan desain kartu anggota ID-1 duplex ber-barcode.",
    sandboxHint:
      "Coba pinjam atau kembalikan buku, tambah judul baru, atau balik & unduh Kartu ID-1 PNG langsung di sini.",
  },
  {
    id: "anvara-dream",
    number: "03",
    tabLabel: "ANVARADREAM",
    name: "ANVARADREAM — Keuangan & Target Impian",
    phoneTitle: "ANVARADREAM PWA",
    phoneSubtitle: "Keuangan & Modal Impian",
    phoneMonogram: "AD",
    category: "Keuangan Pribadi / PWA",
    liveUrl: "https://anvaradreams.vercel.app/",
    displayHost: "anvaradreams.vercel.app",
    summary:
      "Aplikasi keuangan pribadi offline-first bergaya Liquid Glass untuk mencatat pendapatan, memantau tabungan wajib, target modal usaha & menikah, serta ekspor CSV dan pengingat kalender .ics.",
    sandboxHint:
      "Coba catat pemasukan baru, setor cepat tabungan wajib, ubah target modal usaha/menikah, atau unduh CSV & alarm .ics.",
  },
];

const INITIAL_KASIR_SNAPSHOT: SandboxSnapshot = {
  cartCount: 1,
  cartTotal: 55_000,
  historyCount: 2,
  lastInvoiceNo: "INV-2027-0101",
  lastInvoiceTotal: 50_000,
  lastInvoiceStatus: "LUNAS",
};

const INITIAL_LIB_SNAPSHOT: LibrarySnapshot = {
  totalTitles: 5,
  availableCopies: 26,
  activeLoans: 2,
  overdueCount: 1,
  unpaidFine: 2_000,
  memberCount: 5,
};

const INITIAL_DREAM_SNAPSHOT: DreamSnapshot = {
  netIncome: 7_700_000,
  totalSavings: 2_550_000,
  savingRatio: 33,
  wajibPct: 67,
  usahaPct: 35,
  nikahPct: 28,
  totalModal: 29_200_000,
  reminderCount: 2,
};

export function FinishedAppsShowcase({ brand }: FinishedAppsShowcaseProps) {
  const [activeAppId, setActiveAppId] = useState<FinishedAppId>(FINISHED_APPS[0].id);
  const [viewMode, setViewMode] = useState<ViewMode>("desktop");
  const [appearance, setAppearance] = useState<SandboxAppearance>("dark");
  const [themeId, setThemeId] = useState<SandboxThemeId>("cyber-gold");

  // App 01 state sync
  const [kasirTab, setKasirTab] = useState<AppTab>("katalog");
  const [kasirSnapshot, setKasirSnapshot] = useState<SandboxSnapshot>(INITIAL_KASIR_SNAPSHOT);

  // App 02 state sync
  const [libTab, setLibTab] = useState<LibraryTab>("ringkasan");
  const [libSnapshot, setLibSnapshot] = useState<LibrarySnapshot>(INITIAL_LIB_SNAPSHOT);

  // App 03 state sync
  const [dreamTab, setDreamTab] = useState<DreamTab>("ringkasan");
  const [dreamSnapshot, setDreamSnapshot] = useState<DreamSnapshot>(INITIAL_DREAM_SNAPSHOT);

  const accent = getAccentPreset(brand.accentId);
  const theme = getSandboxTheme(themeId);
  const isDark = appearance === "dark";

  const handleKasirSnapshot = useCallback((next: SandboxSnapshot) => {
    setKasirSnapshot(next);
  }, []);

  const handleLibSnapshot = useCallback((next: LibrarySnapshot) => {
    setLibSnapshot(next);
  }, []);

  const handleDreamSnapshot = useCallback((next: DreamSnapshot) => {
    setDreamSnapshot(next);
  }, []);

  const activeApp =
    FINISHED_APPS.find((app) => app.id === activeAppId) || FINISHED_APPS[0];

  const isKasir = activeApp.id === "anvara-katalog-kasir";
  const isLib = activeApp.id === "libraryos-sdn-cipanas";

  const orderSimilarWaHref = buildWhatsappUrl(
    brand.whatsappNumber,
    `Halo ${brand.studioName}, saya baru mencoba demo "${activeApp.name}" (tema ${theme.label}, mode ${appearance === "dark" ? "Dark" : "Light"}) di situs Anda dan ingin membuat aplikasi serupa.`
  );

  const phoneOuterStyle = {
    background: `linear-gradient(160deg, ${theme.phoneRim} 0%, ${
      isDark ? "#0f172a" : "#cbd5e1"
    } 48%, ${theme.phoneRim} 100%)`,
    boxShadow: `0 0 0 1px ${theme.phoneGlow}, 0 0 36px ${theme.phoneGlow}, 0 28px 80px rgba(0,0,0,0.8)`,
  };

  const phoneScreenBg = isDark
    ? "radial-gradient(ellipse 95% 42% at 50% 0%, rgba(15, 35, 68, 0.92) 0%, #070e1c 56%, #050a14 100%)"
    : "linear-gradient(165deg, #f3f8ff 0%, #e7f0ff 55%, #eefaf9 100%)";

  const phoneCardCls = isDark
    ? "bg-white/[0.04] border border-white/[0.15] hover:bg-white/[0.08] hover:border-white/[0.26]"
    : "bg-white/85 border border-slate-200/90 hover:bg-white shadow-sm";

  const phoneTextMain = isDark ? "text-white" : "text-[#061642]";
  const phoneTextMuted = isDark ? "text-zinc-400" : "text-slate-500";

  // Dynamic rows & bottom tabs synced per active finished app
  const phoneRows = isKasir
    ? [
        {
          id: "katalog",
          title: "Katalog 4 Kategori",
          subtitle: "Akademik, Desain & UMKM",
          tag: "Katalog",
          active: kasirTab === "katalog",
          onClick: () => setKasirTab("katalog"),
        },
        {
          id: "kasir",
          title: "Kasir & Hitung Nota",
          subtitle:
            kasirSnapshot.cartCount > 0
              ? `${kasirSnapshot.cartCount} item · ${fmtRp(kasirSnapshot.cartTotal)}`
              : "Keranjang kosong · tambah jasa",
          tag: "Aktif",
          active: kasirTab === "kasir",
          onClick: () => setKasirTab("kasir"),
        },
        {
          id: "nota",
          title: "Nota Digital & Riwayat",
          subtitle: `${kasirSnapshot.lastInvoiceNo} · ${kasirSnapshot.lastInvoiceStatus}`,
          tag: "Nota PNG",
          active: kasirTab === "nota",
          onClick: () => setKasirTab("nota"),
        },
      ]
    : isLib
      ? [
          {
            id: "katalog",
            title: "Katalog Buku & Rak",
            subtitle: `${libSnapshot.totalTitles} judul · ${libSnapshot.availableCopies} eks. tersedia`,
            tag: "Katalog",
            active: libTab === "katalog",
            onClick: () => setLibTab("katalog"),
          },
          {
            id: "sirkulasi",
            title: "Sirkulasi Pinjam & Denda",
            subtitle: `${libSnapshot.activeLoans} aktif · ${libSnapshot.overdueCount} terlambat`,
            tag: "Aktif",
            active: libTab === "sirkulasi",
            onClick: () => setLibTab("sirkulasi"),
          },
          {
            id: "kartu",
            title: "Kartu ID-1 Duplex",
            subtitle: `${libSnapshot.memberCount} anggota · Barcode PNG`,
            tag: "ID-1",
            active: libTab === "kartu",
            onClick: () => setLibTab("kartu"),
          },
        ]
      : [
          {
            id: "pendapatan",
            title: "Pendapatan & Arus Kas",
            subtitle: `${fmtRp(dreamSnapshot.netIncome)} · Rasio ${dreamSnapshot.savingRatio}%`,
            tag: "Kas",
            active: dreamTab === "pendapatan",
            onClick: () => setDreamTab("pendapatan"),
          },
          {
            id: "tabungan",
            title: "Tabungan Wajib Bulanan",
            subtitle: `Tercapai ${dreamSnapshot.wajibPct}% · Dana darurat`,
            tag: "Aktif",
            active: dreamTab === "tabungan",
            onClick: () => setDreamTab("tabungan"),
          },
          {
            id: "target",
            title: "Modal Usaha & Menikah",
            subtitle: `Usaha ${dreamSnapshot.usahaPct}% · Nikah ${dreamSnapshot.nikahPct}%`,
            tag: "Target",
            active: dreamTab === "target",
            onClick: () => setDreamTab("target"),
          },
        ];

  const phoneBottomTabs = isKasir
    ? [
        { id: "katalog", label: "Katalog", Icon: FileText, active: kasirTab === "katalog", onClick: () => setKasirTab("katalog") },
        { id: "kasir", label: "Kasir", Icon: ShoppingCart, active: kasirTab === "kasir", onClick: () => setKasirTab("kasir") },
        { id: "nota", label: "Nota", Icon: Receipt, active: kasirTab === "nota", onClick: () => setKasirTab("nota") },
        { id: "riwayat", label: "Riwayat", Icon: History, active: kasirTab === "riwayat", onClick: () => setKasirTab("riwayat") },
      ]
    : isLib
      ? [
          { id: "ringkasan", label: "Beranda", Icon: LayoutDashboard, active: libTab === "ringkasan", onClick: () => setLibTab("ringkasan") },
          { id: "katalog", label: "Katalog", Icon: BookOpen, active: libTab === "katalog", onClick: () => setLibTab("katalog") },
          { id: "sirkulasi", label: "Sirkulasi", Icon: ScanBarcode, active: libTab === "sirkulasi", onClick: () => setLibTab("sirkulasi") },
          { id: "kartu", label: "Kartu", Icon: CreditCard, active: libTab === "kartu", onClick: () => setLibTab("kartu") },
        ]
      : [
          { id: "ringkasan", label: "Beranda", Icon: LayoutDashboard, active: dreamTab === "ringkasan", onClick: () => setDreamTab("ringkasan") },
          { id: "pendapatan", label: "Kas", Icon: Wallet, active: dreamTab === "pendapatan", onClick: () => setDreamTab("pendapatan") },
          { id: "tabungan", label: "Tabungan", Icon: PiggyBank, active: dreamTab === "tabungan", onClick: () => setDreamTab("tabungan") },
          { id: "target", label: "Target", Icon: Target, active: dreamTab === "target", onClick: () => setDreamTab("target") },
        ];

  const phoneBellCount = isKasir
    ? kasirSnapshot.cartCount
    : isLib
      ? libSnapshot.overdueCount
      : dreamSnapshot.reminderCount;
  const phoneCtaLabel = isKasir
    ? kasirSnapshot.cartCount > 0
      ? `Buka Mode Kasir (${kasirSnapshot.cartCount})`
      : "Mulai Transaksi Kasir"
    : isLib
      ? `Kelola Sirkulasi (${libSnapshot.activeLoans})`
      : `Setor Tabungan (${dreamSnapshot.wajibPct}%)`;

  const handlePhoneCta = () => {
    if (isKasir) setKasirTab("kasir");
    else if (isLib) setLibTab("sirkulasi");
    else setDreamTab("tabungan");
  };

  return (
    <section
      id="aplikasi-jadi"
      className="section-lit-border relative py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
    >
      {/* Dynamic Ambient Halo reacting to selected Color Theme */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-28 h-[460px] opacity-40 transition-all duration-500"
        style={{
          background: `radial-gradient(ellipse 62% 52% at 62% 45%, ${theme.phoneGlow} 0%, transparent 74%)`,
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Heading */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-zinc-400 mb-3">
              Bukti Aplikasi Terpublikasi · Mode Sandbox Interaktif
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
              Jelajahi & Uji Langsung Aplikasi Karya {brand.studioName}
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 mt-3 leading-relaxed">
              Salinan interaktif aplikasi nyata yang sudah kami bangun dan publikasikan —
              coba langsung mode <strong className="text-zinc-200">Dark / Light</strong>,
              pilihan <strong className="text-zinc-200">tema warna</strong>, dan tampilan{" "}
              <strong className="text-zinc-200">Desktop & Android / iPhone</strong>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={activeApp.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-xl border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] text-xs font-semibold text-white whitespace-nowrap transition-colors"
            >
              Buka Versi Live
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href={orderSimilarWaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-xl text-xs font-semibold whitespace-nowrap transition-opacity hover:opacity-92"
              style={{ backgroundColor: accent.accent, color: accent.ink }}
            >
              Pesan Aplikasi Seperti Ini
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </Reveal>

        {/* App Selector + View Mode Bar */}
        <Reveal
          delay={0.04}
          className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5"
        >
          <div className="flex flex-wrap items-center gap-3">
            <div
              role="tablist"
              aria-label="Pilih aplikasi jadi"
              className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-[#111114] border border-white/[0.08]"
            >
              {FINISHED_APPS.map((app) => {
                const isSelected = app.id === activeApp.id;
                return (
                  <button
                    key={app.id}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setActiveAppId(app.id)}
                    className={`relative px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      isSelected ? "text-white" : "text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="finished-app-tab-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-white/12 border border-white/10"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-2">
                      <span
                        className="font-mono-num text-[11px]"
                        style={{ color: isSelected ? theme.accent : "#71717a" }}
                      >
                        {app.number}
                      </span>
                      <span>{app.tabLabel}</span>
                    </span>
                  </button>
                );
              })}
            </div>
            <span className="text-xs text-zinc-500">
              {FINISHED_APPS.length} aplikasi siap dicoba
            </span>
          </div>

          {/* Desktop + HP Preview vs Full HP Mode */}
          <div
            role="group"
            aria-label="Pilih mode tampilan aplikasi"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#111114] border border-white/[0.08] self-start md:self-auto"
          >
            {(
              [
                { id: "desktop", label: "Desktop + HP", Icon: Monitor },
                { id: "mobile", label: "Fokus Layar HP", Icon: Smartphone },
              ] as const
            ).map(({ id, label, Icon }) => {
              const active = viewMode === id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setViewMode(id)}
                  className={`relative inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                    active ? "text-white" : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="finished-app-view-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-white/12 border border-white/10"
                      aria-hidden="true"
                    />
                  )}
                  <Icon
                    className="w-3.5 h-3.5 relative z-10"
                    style={active ? { color: theme.accent } : undefined}
                  />
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Active App Info + Dark/Light & Color Theme Simulation Bar */}
        <Reveal delay={0.06} className="mb-6">
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 py-4 border-y border-white/[0.08]">
            <div className="flex items-start gap-3.5 min-w-0">
              <div
                className="rounded-xl p-[1.5px] shrink-0 mt-0.5"
                style={{
                  background: theme.ctaGradient,
                  boxShadow: `0 0 18px ${theme.phoneGlow}`,
                }}
              >
                <MonogramLogo
                  initials={brand.initials}
                  style={brand.logoStyle}
                  accentHex={accent.accent}
                  size={40}
                  logoUrl={brand.logoUrl}
                  useCustomLogo={brand.useCustomLogo}
                  alt={`Logo resmi ${brand.studioName}`}
                />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <h3 className="font-display text-base sm:text-lg font-bold text-white">
                    {activeApp.name}
                  </h3>
                  <span className="text-zinc-600" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-xs font-semibold" style={{ color: theme.accent }}>
                    {activeApp.category}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-400 mt-1 max-w-2xl leading-relaxed">
                  {activeApp.summary}
                </p>
              </div>
            </div>

            {/* Live Dark/Light & Color Theme Simulation Controls */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <div
                role="group"
                aria-label="Mode tampilan aplikasi"
                className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#111114] border border-white/[0.09]"
              >
                {(
                  [
                    { id: "dark", label: "Dark", Icon: Moon },
                    { id: "light", label: "Light", Icon: Sun },
                  ] as const
                ).map(({ id, label, Icon }) => {
                  const active = appearance === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setAppearance(id)}
                      className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                        active ? "text-white" : "text-zinc-400 hover:text-zinc-200"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="kkn-appearance-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-lg bg-white/14 border border-white/10"
                          aria-hidden="true"
                        />
                      )}
                      <Icon
                        className="w-3.5 h-3.5 relative z-10"
                        style={active ? { color: theme.accent } : undefined}
                      />
                      <span className="relative z-10">{label}</span>
                    </button>
                  );
                })}
              </div>

              <div
                role="group"
                aria-label="Simulasi warna tema aplikasi"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#111114] border border-white/[0.09]"
              >
                <Palette className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                <div className="flex items-center gap-1.5">
                  {SANDBOX_THEMES.map((preset) => {
                    const selected = preset.id === themeId;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        aria-label={`Tema warna ${preset.label}`}
                        aria-pressed={selected}
                        title={preset.label}
                        onClick={() => setThemeId(preset.id)}
                        className={`relative w-6 h-6 rounded-full transition-transform duration-150 hover:scale-110 flex items-center justify-center ${
                          selected
                            ? "ring-2 ring-white ring-offset-2 ring-offset-[#111114]"
                            : "opacity-80 hover:opacity-100"
                        }`}
                        style={{
                          background: `linear-gradient(135deg, ${preset.swatch} 0%, ${preset.swatchEnd} 100%)`,
                        }}
                      >
                        <span className="sr-only">{preset.label}</span>
                      </button>
                    );
                  })}
                </div>
                <span className="hidden sm:inline text-[11px] font-medium text-zinc-300 pl-0.5 min-w-[74px]">
                  {theme.label}
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Interactive App Stage */}
        <AnimatePresence mode="wait">
          {viewMode === "desktop" ? (
            <motion.div
              key={`${activeApp.id}-desktop-split`}
              initial={{ opacity: 0, y: 16, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.99 }}
              transition={{ duration: 0.28, ease: EASE_PRO }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center"
            >
              {/* LEFT: Desktop Browser Sandbox Window */}
              <div className="lg:col-span-8 rounded-2xl bg-[#111114] border border-white/[0.11] overflow-hidden shadow-[0_28px_80px_rgba(0,0,0,0.62)]">
                <div className="px-4 py-3 bg-[#0d0d11] border-b border-white/[0.08] flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5 shrink-0">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]/90" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]/90" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]/90" />
                    </div>
                    <MonogramLogo
                      initials={brand.initials}
                      style={brand.logoStyle}
                      accentHex={accent.accent}
                      size={20}
                      logoUrl={brand.logoUrl}
                      useCustomLogo={brand.useCustomLogo}
                      alt={`Logo resmi ${brand.studioName}`}
                    />
                  </div>

                  <div className="flex-1 max-w-md mx-auto h-7 px-3 rounded-lg bg-white/[0.05] border border-white/[0.07] flex items-center justify-center gap-1.5 text-xs text-zinc-300 min-w-0">
                    <Lock className="w-3 h-3 text-emerald-400 shrink-0" />
                    <span className="truncate font-mono-num">{activeApp.displayHost}</span>
                  </div>

                  <a
                    href={activeApp.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden sm:inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    Tab Baru
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                {isKasir ? (
                  <KatalogKasirNotaApp
                    appearance={appearance}
                    themeId={themeId}
                    activeTab={kasirTab}
                    onTabChange={setKasirTab}
                    onSnapshotChange={handleKasirSnapshot}
                  />
                ) : isLib ? (
                  <LibraryOSApp
                    appearance={appearance}
                    themeId={themeId}
                    activeTab={libTab}
                    onTabChange={setLibTab}
                    onSnapshotChange={handleLibSnapshot}
                  />
                ) : (
                  <AnvaraDreamApp
                    appearance={appearance}
                    themeId={themeId}
                    activeTab={dreamTab}
                    onTabChange={setDreamTab}
                    onSnapshotChange={handleDreamSnapshot}
                  />
                )}
              </div>

              {/* RIGHT: Glowing iPhone / Android Hardware Preview */}
              <div className="lg:col-span-4 flex flex-col items-center justify-center gap-4">
                <div className="relative w-full max-w-[336px] mx-auto">
                  <span
                    aria-hidden="true"
                    className="hidden sm:block absolute -left-[3px] top-[96px] w-[3px] h-6 rounded-l-sm"
                    style={{ backgroundColor: theme.phoneRim }}
                  />
                  <span
                    aria-hidden="true"
                    className="hidden sm:block absolute -left-[3px] top-[138px] w-[3px] h-11 rounded-l-sm"
                    style={{ backgroundColor: theme.phoneRim }}
                  />
                  <span
                    aria-hidden="true"
                    className="hidden sm:block absolute -left-[3px] top-[194px] w-[3px] h-11 rounded-l-sm"
                    style={{ backgroundColor: theme.phoneRim }}
                  />
                  <span
                    aria-hidden="true"
                    className="hidden sm:block absolute -right-[3px] top-[158px] w-[3px] h-14 rounded-r-sm"
                    style={{ backgroundColor: theme.phoneRim }}
                  />

                  <div
                    className="rounded-[50px] p-[3px] transition-all duration-300"
                    style={phoneOuterStyle}
                  >
                    <div className="rounded-[47px] bg-[#04060b] p-[11px]">
                      <div
                        className="rounded-[37px] overflow-hidden flex flex-col justify-between min-h-[580px] border border-white/[0.12] transition-all duration-300"
                        style={{ background: phoneScreenBg }}
                      >
                        <div>
                          <div
                            className={`px-6 pt-3 pb-2 flex items-center justify-between gap-2 ${phoneTextMain}`}
                          >
                            <span className="font-mono-num text-[11px] font-bold tracking-tight">
                              9:41
                            </span>

                            <div
                              aria-hidden="true"
                              className="w-[84px] h-[22px] rounded-full bg-black border border-white/[0.1] flex items-center justify-end pr-2 shrink-0"
                            >
                              <span
                                className="w-2.5 h-2.5 rounded-full flex items-center justify-center ring-1 ring-white/20"
                                style={{ backgroundColor: "#0f172a" }}
                              >
                                <span
                                  className="w-1.5 h-1.5 rounded-full"
                                  style={{
                                    backgroundColor: theme.phoneRim,
                                    boxShadow: `0 0 8px ${theme.phoneRim}`,
                                  }}
                                />
                              </span>
                            </div>

                            <div aria-hidden="true" className="flex items-center gap-1">
                              <Signal className="w-3 h-3" />
                              <Wifi className="w-3 h-3" />
                              <BatteryFull className="w-3.5 h-3.5 text-emerald-400" />
                            </div>
                          </div>

                          <div className="px-4 pt-3 pb-2 space-y-3.5">
                            {/* Phone Header */}
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2.5 min-w-0">
                                <div
                                  className="rounded-full p-[1.5px] shrink-0"
                                  style={{
                                    background: theme.ctaGradient,
                                    boxShadow: `0 0 16px ${theme.phoneGlow}`,
                                  }}
                                >
                                  <MonogramLogo
                                    initials={brand.initials}
                                    style={brand.logoStyle}
                                    accentHex={accent.accent}
                                    size={32}
                                    logoUrl={brand.logoUrl}
                                    useCustomLogo={brand.useCustomLogo}
                                    alt={`Logo resmi ${brand.studioName}`}
                                  />
                                </div>
                                <div className="min-w-0">
                                  <p className={`font-display text-sm font-bold leading-tight truncate ${phoneTextMain}`}>
                                    {activeApp.phoneTitle}
                                  </p>
                                  <p className={`text-[11px] truncate ${phoneTextMuted}`}>
                                    {activeApp.phoneSubtitle}
                                  </p>
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={handlePhoneCta}
                                aria-label="Buka notifikasi aktif"
                                className={`relative w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                                  isDark
                                    ? "bg-white/[0.06] border-white/[0.14] text-white hover:bg-white/[0.12]"
                                    : "bg-white border-slate-200 text-[#061642] hover:bg-slate-50"
                                }`}
                              >
                                <Bell className="w-3.5 h-3.5" />
                                {phoneBellCount > 0 && (
                                  <span
                                    className="w-2 h-2 rounded-full absolute top-1.5 right-1.5"
                                    style={{
                                      backgroundColor: theme.accent,
                                      boxShadow: `0 0 8px ${theme.accent}`,
                                    }}
                                  />
                                )}
                              </button>
                            </div>

                            {/* Outlined Hero Card inside Phone */}
                            <div
                              className={`p-4 rounded-2xl border transition-colors ${
                                isDark
                                  ? "bg-black/25 border-white/[0.18]"
                                  : "bg-white/80 border-slate-200/90 shadow-sm"
                              }`}
                            >
                              <p
                                className="text-[10px] font-bold uppercase tracking-[0.14em]"
                                style={{ color: isDark ? theme.accent : theme.primary }}
                              >
                                Mode Aplikasi HP (PWA)
                              </p>
                              <h4 className={`font-display text-2xl font-extrabold tracking-tight mt-1.5 ${phoneTextMain}`}>
                                Android & iPhone
                              </h4>
                              <p className={`text-xs mt-1 ${phoneTextMuted}`}>
                                Tema {theme.label} · {isDark ? "Dark Mode" : "Light Mode"}
                              </p>
                            </div>

                            {/* 3 Interactive Feature Cards */}
                            <div className="space-y-2.5">
                              {phoneRows.map((row) => (
                                <button
                                  key={row.id}
                                  type="button"
                                  onClick={row.onClick}
                                  className={`w-full text-left px-3.5 py-3 rounded-2xl flex items-center justify-between gap-2.5 transition-all duration-150 active:scale-[0.985] ${phoneCardCls}`}
                                  style={
                                    row.active
                                      ? {
                                          borderColor: theme.phoneRim,
                                          boxShadow: `inset 0 0 0 1px ${theme.phoneGlow}`,
                                        }
                                      : undefined
                                  }
                                >
                                  <div className="min-w-0">
                                    <p className={`text-xs font-bold truncate ${phoneTextMain}`}>
                                      {row.title}
                                    </p>
                                    <p className={`text-[11px] truncate mt-0.5 ${phoneTextMuted}`}>
                                      {row.subtitle}
                                    </p>
                                  </div>
                                  <span
                                    className="px-2.5 py-1 rounded-lg text-[10px] font-extrabold whitespace-nowrap shrink-0 border"
                                    style={{
                                      backgroundColor: theme.chipBg,
                                      borderColor: theme.chipBorder,
                                      color: isDark ? theme.chipTextDark : theme.chipTextLight,
                                    }}
                                  >
                                    {row.tag}
                                  </span>
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Bottom Gradient CTA + Mobile Tab Bar + Home Gesture */}
                        <div className="px-4 pt-3 pb-2.5 space-y-3">
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.98 }}
                            onClick={handlePhoneCta}
                            className="w-full h-11 rounded-2xl text-xs font-extrabold flex items-center justify-center gap-2 transition-opacity hover:opacity-95"
                            style={{
                              background: theme.ctaGradient,
                              color: theme.ctaInk,
                              boxShadow: `0 8px 26px ${theme.phoneGlow}`,
                            }}
                          >
                            {isKasir ? (
                              <ShoppingCart className="w-4 h-4" />
                            ) : isLib ? (
                              <ScanBarcode className="w-4 h-4" />
                            ) : (
                              <PiggyBank className="w-4 h-4" />
                            )}
                            <span>{phoneCtaLabel}</span>
                          </motion.button>

                          <div
                            className={`pt-2 border-t grid grid-cols-4 gap-1 ${
                              isDark ? "border-white/[0.10]" : "border-slate-200/80"
                            }`}
                          >
                            {phoneBottomTabs.map(({ id, label, Icon, active, onClick }) => (
                              <button
                                key={id}
                                type="button"
                                onClick={onClick}
                                className={`flex flex-col items-center justify-center gap-0.5 py-1 rounded-xl transition-colors ${
                                  active
                                    ? isDark
                                      ? "text-white"
                                      : "text-[#061642]"
                                    : phoneTextMuted
                                }`}
                              >
                                <Icon
                                  className="w-4 h-4"
                                  style={
                                    active
                                      ? { color: isDark ? theme.accent : theme.primary }
                                      : undefined
                                  }
                                />
                                <span className="text-[10px] font-semibold">{label}</span>
                              </button>
                            ))}
                          </div>

                          <div aria-hidden="true" className="flex justify-center pt-0.5">
                            <span
                              className={`w-28 h-1 rounded-full ${
                                isDark ? "bg-white/40" : "bg-[#061642]/25"
                              }`}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="inline-flex items-center gap-1.5 text-xs text-zinc-400 text-center">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" style={{ color: theme.accent }} />
                  <span>Coba ketuk tombol di layar iPhone di atas</span>
                </p>
              </div>
            </motion.div>
          ) : (
            /* FULL INTERACTIVE FOCUSED PHONE VIEW */
            <motion.div
              key={`${activeApp.id}-mobile-focus`}
              initial={{ opacity: 0, y: 18, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.985 }}
              transition={{ duration: 0.28, ease: EASE_PRO }}
              className="flex flex-col items-center justify-center gap-4 py-4"
            >
              <div className="relative w-full max-w-[396px] mx-auto">
                <span
                  aria-hidden="true"
                  className="hidden sm:block absolute -left-[3px] top-[104px] w-[3px] h-7 rounded-l-sm"
                  style={{ backgroundColor: theme.phoneRim }}
                />
                <span
                  aria-hidden="true"
                  className="hidden sm:block absolute -left-[3px] top-[150px] w-[3px] h-12 rounded-l-sm"
                  style={{ backgroundColor: theme.phoneRim }}
                />
                <span
                  aria-hidden="true"
                  className="hidden sm:block absolute -left-[3px] top-[210px] w-[3px] h-12 rounded-l-sm"
                  style={{ backgroundColor: theme.phoneRim }}
                />
                <span
                  aria-hidden="true"
                  className="hidden sm:block absolute -right-[3px] top-[168px] w-[3px] h-16 rounded-r-sm"
                  style={{ backgroundColor: theme.phoneRim }}
                />

                <div
                  className="rounded-[52px] p-[3px] transition-all duration-300"
                  style={phoneOuterStyle}
                >
                  <div className="rounded-[49px] bg-[#04060b] p-[12px]">
                    <div
                      className={`rounded-[38px] overflow-hidden flex flex-col border border-white/10 transition-colors duration-300 ${
                        isDark ? "bg-[#070d19]" : "bg-[#f4f7fc]"
                      }`}
                    >
                      <div
                        className={`px-6 pt-3 pb-2 flex items-center justify-between gap-2 shrink-0 ${
                          isDark ? "bg-[#070d19] text-white" : "bg-[#f4f7fc] text-[#061642]"
                        }`}
                      >
                        <span className="font-mono-num text-[11px] font-bold tracking-tight">
                          9:41
                        </span>

                        <div
                          aria-hidden="true"
                          className="w-[88px] h-[23px] rounded-full bg-black border border-white/10 flex items-center justify-end pr-2 shrink-0"
                        >
                          <span className="w-2.5 h-2.5 rounded-full bg-[#0f172a] ring-1 ring-white/20 flex items-center justify-center">
                            <span
                              className="w-1.5 h-1.5 rounded-full"
                              style={{
                                backgroundColor: theme.phoneRim,
                                boxShadow: `0 0 8px ${theme.phoneRim}`,
                              }}
                            />
                          </span>
                        </div>

                        <div aria-hidden="true" className="flex items-center gap-1">
                          <Signal className="w-3 h-3" />
                          <Wifi className="w-3 h-3" />
                          <BatteryFull className="w-3.5 h-3.5 text-emerald-400" />
                        </div>
                      </div>

                      <div className="max-h-[640px] overflow-y-auto overscroll-contain">
                        {isKasir ? (
                          <KatalogKasirNotaApp
                            compact
                            appearance={appearance}
                            themeId={themeId}
                            activeTab={kasirTab}
                            onTabChange={setKasirTab}
                            onSnapshotChange={handleKasirSnapshot}
                          />
                        ) : isLib ? (
                          <LibraryOSApp
                            compact
                            appearance={appearance}
                            themeId={themeId}
                            activeTab={libTab}
                            onTabChange={setLibTab}
                            onSnapshotChange={handleLibSnapshot}
                          />
                        ) : (
                          <AnvaraDreamApp
                            compact
                            appearance={appearance}
                            themeId={themeId}
                            activeTab={dreamTab}
                            onTabChange={setDreamTab}
                            onSnapshotChange={handleDreamSnapshot}
                          />
                        )}
                      </div>

                      <div
                        aria-hidden="true"
                        className={`py-2.5 flex justify-center shrink-0 ${
                          isDark ? "bg-[#070d19]" : "bg-[#f4f7fc]"
                        }`}
                      >
                        <span
                          className={`w-28 h-1 rounded-full ${
                            isDark ? "bg-white/35" : "bg-[#061642]/25"
                          }`}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <p className="inline-flex items-center gap-1.5 text-xs text-zinc-400 text-center">
                <Sparkles className="w-3.5 h-3.5 shrink-0" style={{ color: theme.accent }} />
                <span>Mode layar HP penuh aktif — ganti mode Dark/Light & warna di atas</span>
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Official Developer Identity & Sandbox Safety Strip */}
        <Reveal
          delay={0.08}
          className="mt-6 pt-5 border-t border-white/[0.08] flex flex-col lg:flex-row lg:items-center justify-between gap-4"
        >
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
            {brand.useCustomLogo && brand.horizontalLogoUrl ? (
              <div className="inline-flex items-center justify-center bg-white rounded-xl px-3 py-1.5 ring-1 ring-white/15 shrink-0">
                <img
                  src={brand.horizontalLogoUrl}
                  alt={`Logo resmi ${brand.studioName}`}
                  referrerPolicy="no-referrer"
                  className="h-6 sm:h-7 w-auto object-contain"
                />
              </div>
            ) : (
              <MonogramLogo
                initials={brand.initials}
                style={brand.logoStyle}
                accentHex={accent.accent}
                size={32}
                logoUrl={brand.logoUrl}
                useCustomLogo={brand.useCustomLogo}
                alt={`Logo resmi ${brand.studioName}`}
              />
            )}

            <div className="text-center sm:text-left">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-200">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Dikembangkan oleh {brand.studioName}</span>
              </p>
              <p className="text-xs text-zinc-400 mt-0.5">
                Mode simulasi interaktif menggunakan data contoh — tidak menyentuh data asli.
              </p>
            </div>
          </div>

          <p className="text-xs text-center lg:text-right text-zinc-400 max-w-md lg:ml-auto">
            {activeApp.sandboxHint}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
