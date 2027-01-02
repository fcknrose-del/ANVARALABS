import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  BatteryFull,
  FileText,
  MapPin,
  Package,
  ShoppingCart,
  Signal,
  Smartphone,
  Sparkles,
  Wifi,
} from "lucide-react";
import { BrandConfig, buildWhatsappUrl, getAccentPreset } from "../data/brandConfig";
import { STUDIO_MEDIA } from "../data/studioData";
import { MonogramLogo } from "./MonogramLogo";
import { EASE_PRO, Reveal } from "./MotionPrimitives";
import { ProjectScreenReel } from "./SystemMotionReel";
import {
  AbsensiDesktopDemo,
  AbsensiPhoneDemo,
  AbsensiState,
  AiDocDesktopDemo,
  AiDocPhoneDemo,
  AiDocState,
  DocTemplateId,
  FieldLogRow,
  GrosirDesktopDemo,
  GrosirItem,
  GrosirOrderLog,
  GrosirPhoneDemo,
  GrosirState,
  INITIAL_FIELD_LOGS,
  INITIAL_GROSIR_ITEMS,
  POS_PRODUCTS,
  PosDesktopDemo,
  PosPhoneDemo,
  PosState,
  buildGeneratedDoc,
  getGrosirPricing,
} from "./LiveAppDemos";

interface InteractivePortfolioProps {
  brand: BrandConfig;
}

type ProjectId = "anvaralabs-pos" | "anvaralabs-grosir" | "absensi" | "ai-doc";

interface DemoProject {
  id: ProjectId;
  tabLabel: string;
  tier: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  desktopUrl: string;
  phoneHeader: string;
  phoneSubtitle: string;
  hintText: string;
}

const DEMO_PROJECTS: DemoProject[] = [
  {
    id: "anvaralabs-pos",
    tabLabel: "ANVARALABS POS",
    tier: "Simulasi Interaktif · Kasir",
    title: "ANVARALABS POS — Aplikasi Kasir & Penjualan Web",
    summary:
      "Coba klik produk untuk menambah ke keranjang, atur jumlah di ponsel, pilih Tunai/QRIS, dan cetak struk otomatis.",
    image: STUDIO_MEDIA.koperasi,
    imageAlt: "Pratinjau dashboard aplikasi kasir ANVARALABS pada layar laptop gelap",
    desktopUrl: "anvaralabs.app/kasir",
    phoneHeader: "ANVARALABS POS",
    phoneSubtitle: "Keranjang & struk mobile",
    hintText:
      "Ketuk produk di sebelah kiri untuk mencoba alur kasir, atau atur jumlah item dari layar ini.",
  },
  {
    id: "anvaralabs-grosir",
    tabLabel: "ANVARALABS Grosir",
    tier: "Simulasi Interaktif · Stok",
    title: "ANVARALABS Grosir — Stok & Distribusi Multi-Harga",
    summary:
      "Coba ubah jumlah pembelian menjadi 5x atau 12x untuk melihat harga grosir & potongan otomatis serta pengurangan stok gudang.",
    image: STUDIO_MEDIA.heroDesk,
    imageAlt: "Stasiun kerja pengembangan aplikasi ANVARALABS Grosir",
    desktopUrl: "anvaralabs.app/grosir",
    phoneHeader: "ANVARALABS Grosir",
    phoneSubtitle: "Pantau harga & stok real-time",
    hintText:
      "Setiap nota yang dicatat otomatis memotong stok gudang dan menghitung hemat pelanggan.",
  },
  {
    id: "absensi",
    tabLabel: "Absensi & Kas APK",
    tier: "Simulasi Interaktif · Android APK",
    title: "Aplikasi Android Absensi Lokasi & Kas Lapangan",
    summary:
      "Kirim Check-in GPS atau ajukan klaim kas langsung dari layar APK ponsel di kanan, lalu setujui dari Dashboard Admin di kiri.",
    image: STUDIO_MEDIA.mobileApk,
    imageAlt: "Pengguna membuka aplikasi operasional Android APK di kantor",
    desktopUrl: "absensi.app/monitor",
    phoneHeader: "Absensi & Kas APK",
    phoneSubtitle: "Sinkron langsung ke Admin",
    hintText:
      "Tekan Check-In GPS atau Ajukan Kas di layar ini untuk melihat data masuk ke tabel kiri.",
  },
  {
    id: "ai-doc",
    tabLabel: "Generator Dokumen AI",
    tier: "Simulasi Interaktif · Otomasi",
    title: "Generator Perangkat Ajar & Dokumen Otomatis",
    summary:
      "Pilih template Surat Tugas, Modul Ajar, atau Proposal, ubah nama instansi/topik, lalu susun, salin, atau unduh hasilnya.",
    image: STUDIO_MEDIA.aiWorkflow,
    imageAlt: "Ruang kerja penyusunan dokumen otomatis dengan laptop dan buku catatan",
    desktopUrl: "dokumen-ai.app/wizard",
    phoneHeader: "Wizard Dokumen",
    phoneSubtitle: "Pratinjau & ekspor instan",
    hintText:
      "Hasil susunan dokumen di layar kiri langsung tampil rapi di pratinjau mobile ini.",
  },
];

export function InteractivePortfolio({ brand }: InteractivePortfolioProps) {
  const [activeId, setActiveId] = useState<ProjectId>("anvaralabs-pos");
  const accent = getAccentPreset(brand.accentId);

  // 1. Live state: POS
  const [posCart, setPosCart] = useState<Record<string, number>>({
    kopi: 2,
    roti: 1,
  });
  const [posPayment, setPosPayment] = useState<"Tunai" | "QRIS">("Tunai");
  const [posCashPaid, setPosCashPaid] = useState<number>(100_000);
  const [posReceipt, setPosReceipt] = useState<{
    no: string;
    total: number;
    change: number;
  } | null>(null);

  const posState: PosState = {
    cart: posCart,
    paymentMethod: posPayment,
    cashPaid: posCashPaid,
    receiptNo: posReceipt?.no || null,
    lastPaidTotal: posReceipt?.total || 0,
    lastChange: posReceipt?.change || 0,
    onAdd: (id) => {
      setPosReceipt(null);
      setPosCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
    },
    onDec: (id) => {
      setPosReceipt(null);
      setPosCart((prev) => {
        const next = (prev[id] || 0) - 1;
        if (next <= 0) {
          const copy = { ...prev };
          delete copy[id];
          return copy;
        }
        return { ...prev, [id]: next };
      });
    },
    onSetPaymentMethod: (method) => {
      setPosReceipt(null);
      setPosPayment(method);
    },
    onSetCashPaid: (val) => {
      setPosReceipt(null);
      setPosCashPaid(val);
    },
    onCheckout: () => {
      const total = POS_PRODUCTS.reduce(
        (sum, p) => sum + p.price * (posCart[p.id] || 0),
        0
      );
      if (total <= 0) return;
      const paid = posPayment === "QRIS" ? total : posCashPaid;
      if (paid < total) return;
      setPosReceipt({
        no: `POS-${Math.floor(1040 + Math.random() * 890)}`,
        total,
        change: Math.max(0, paid - total),
      });
    },
    onReset: () => {
      setPosReceipt(null);
      setPosCart({ kopi: 1 });
      setPosPayment("Tunai");
      setPosCashPaid(50_000);
    },
  };

  // 2. Live state: Grosir
  const [grosirItems, setGrosirItems] =
    useState<GrosirItem[]>(INITIAL_GROSIR_ITEMS);
  const [grosirSelectedId, setGrosirSelectedId] = useState<string>("beras");
  const [grosirQty, setGrosirQty] = useState<number>(6);
  const [grosirCustomer, setGrosirCustomer] = useState<string>("Toko Berkah");
  const [grosirLogs, setGrosirLogs] = useState<GrosirOrderLog[]>([
    {
      id: "g0",
      customer: "Warung Sari",
      itemName: "Minyak Goreng 2L",
      qty: 12,
      tierLabel: "Partai (>=12)",
      total: 378_000,
    },
  ]);

  const grosirState: GrosirState = {
    items: grosirItems,
    selectedId: grosirSelectedId,
    qty: grosirQty,
    customerName: grosirCustomer,
    logs: grosirLogs,
    onSelect: (id) => {
      setGrosirSelectedId(id);
      const found = grosirItems.find((i) => i.id === id);
      if (found && grosirQty > found.stock) {
        setGrosirQty(Math.max(1, found.stock));
      }
    },
    onChangeQty: setGrosirQty,
    onChangeCustomer: setGrosirCustomer,
    onRecordOrder: () => {
      const target =
        grosirItems.find((i) => i.id === grosirSelectedId) || grosirItems[0];
      if (!target || grosirQty <= 0 || grosirQty > target.stock) return;
      const { tierLabel, unitPrice } = getGrosirPricing(target, grosirQty);
      const total = unitPrice * grosirQty;
      setGrosirItems((prev) =>
        prev.map((item) =>
          item.id === target.id
            ? { ...item, stock: Math.max(0, item.stock - grosirQty) }
            : item
        )
      );
      setGrosirLogs((prev) => [
        {
          id: `g-${Date.now()}`,
          customer: grosirCustomer.trim() || "Pelanggan Umum",
          itemName: target.name,
          qty: grosirQty,
          tierLabel,
          total,
        },
        ...prev.slice(0, 4),
      ]);
      const nextStock = Math.max(0, target.stock - grosirQty);
      if (nextStock === 0) {
        setGrosirQty(0);
      } else if (grosirQty > nextStock) {
        setGrosirQty(nextStock);
      }
    },
    onReset: () => {
      setGrosirItems(INITIAL_GROSIR_ITEMS);
      setGrosirQty(6);
    },
  };

  // 3. Live state: Absensi & Kas APK
  const [fieldLogs, setFieldLogs] = useState<FieldLogRow[]>(INITIAL_FIELD_LOGS);
  const [employeeName, setEmployeeName] = useState<string>("Raka Pratama");
  const [locationZone, setLocationZone] = useState<string>(
    "Kantor Pusat · Radius 14m"
  );
  const [phoneMode, setPhoneMode] = useState<"absen" | "kas">("absen");
  const [expenseLabel, setExpenseLabel] = useState<string>("BBM Kurir");
  const [expenseNominal, setExpenseNominal] = useState<number>(50_000);

  const nowTime = () =>
    new Date().toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
    });

  const absensiState: AbsensiState = {
    logs: fieldLogs,
    employeeName,
    locationZone,
    phoneMode,
    expenseLabel,
    expenseNominal,
    onChangeEmployee: setEmployeeName,
    onChangeZone: setLocationZone,
    onChangePhoneMode: setPhoneMode,
    onSelectExpensePreset: (label, nominal) => {
      setExpenseLabel(label);
      setExpenseNominal(nominal);
    },
    onCheckIn: () => {
      setFieldLogs((prev) => [
        {
          id: `abs-${Date.now()}`,
          employee: employeeName.trim() || "Petugas Lapangan",
          type: "Absen GPS",
          detail: locationZone,
          time: nowTime(),
          status: "Tercatat",
        },
        ...prev.slice(0, 5),
      ]);
    },
    onSubmitExpense: () => {
      setFieldLogs((prev) => [
        {
          id: `kas-${Date.now()}`,
          employee: employeeName.trim() || "Petugas Lapangan",
          type: "Kas Lapangan",
          detail: `${expenseLabel} · Rp ${expenseNominal.toLocaleString("id-ID")}`,
          time: nowTime(),
          status: "Menunggu",
        },
        ...prev.slice(0, 5),
      ]);
    },
    onApproveExpense: (id) => {
      setFieldLogs((prev) =>
        prev.map((row) =>
          row.id === id ? { ...row, status: "Disetujui" } : row
        )
      );
    },
  };

  // 4. Live state: Generator Dokumen AI
  const [docTemplate, setDocTemplate] = useState<DocTemplateId>("surat");
  const [docOrg, setDocOrg] = useState<string>("SMK Nusantara Cianjur");
  const [docTopic, setDocTopic] = useState<string>(
    "Pendampingan Sistem Informasi Sekolah"
  );
  const [docPic, setDocPic] = useState<string>("Hendra Wijaya, S.Kom");
  const [docText, setDocText] = useState<string>(() =>
    buildGeneratedDoc(
      "surat",
      "SMK Nusantara Cianjur",
      "Pendampingan Sistem Informasi Sekolah",
      "Hendra Wijaya, S.Kom"
    )
  );
  const [docCopied, setDocCopied] = useState<boolean>(false);

  const aiDocState: AiDocState = {
    template: docTemplate,
    orgName: docOrg,
    topic: docTopic,
    picName: docPic,
    generatedText: docText,
    copied: docCopied,
    onChangeTemplate: (tpl) => {
      setDocTemplate(tpl);
      setDocText(buildGeneratedDoc(tpl, docOrg, docTopic, docPic));
    },
    onChangeOrg: (val) => {
      setDocOrg(val);
      setDocText(buildGeneratedDoc(docTemplate, val, docTopic, docPic));
    },
    onChangeTopic: (val) => {
      setDocTopic(val);
      setDocText(buildGeneratedDoc(docTemplate, docOrg, val, docPic));
    },
    onChangePic: (val) => {
      setDocPic(val);
      setDocText(buildGeneratedDoc(docTemplate, docOrg, docTopic, val));
    },
    onGenerate: () => {
      setDocText(buildGeneratedDoc(docTemplate, docOrg, docTopic, docPic));
    },
    onCopy: async () => {
      try {
        await navigator.clipboard.writeText(docText);
        setDocCopied(true);
        window.setTimeout(() => setDocCopied(false), 1800);
      } catch {
        // Ignore clipboard errors
      }
    },
    onDownload: () => {
      const blob = new Blob([docText], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `anvaralabs-${docTemplate}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    },
  };

  const project =
    DEMO_PROJECTS.find((item) => item.id === activeId) || DEMO_PROJECTS[0];

  const ActionIcon =
    activeId === "anvaralabs-pos"
      ? ShoppingCart
      : activeId === "anvaralabs-grosir"
        ? Package
        : activeId === "absensi"
          ? MapPin
          : FileText;

  const customAppWaHref = buildWhatsappUrl(
    brand.whatsappNumber,
    `Halo ${brand.studioName}, saya baru mencoba simulasi "${project.tabLabel}" di situs Anda dan ingin konsultasi pembuatan aplikasi serupa.`
  );

  return (
    <section
      id="portofolio"
      className="section-lit-border py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-zinc-400 mb-3">
              Simulasi Aplikasi Langsung · {brand.studioName}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
              Coba Langsung Jenis Aplikasi yang Kami Bangun
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 mt-3 leading-relaxed">
              Pilih kategori aplikasi di bawah untuk mencoba langsung alur{" "}
              <strong className="text-zinc-200">ANVARALABS POS</strong>,{" "}
              <strong className="text-zinc-200">ANVARALABS Grosir</strong>,{" "}
              <strong className="text-zinc-200">Absensi & Kas APK</strong>, dan{" "}
              <strong className="text-zinc-200">Generator Dokumen AI</strong>{" "}
              tanpa perlu install apa pun.
            </p>
          </div>

          <a
            href={customAppWaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-xl border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors"
          >
            Pesan Aplikasi Seperti Ini
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </Reveal>

        {/* Interactive segmented filter tabs with sliding active indicator */}
        <Reveal delay={0.05}>
          <div
            role="tablist"
            aria-label="Pilih simulasi aplikasi"
            className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-[#111114] border border-white/[0.08] mb-6"
          >
            {DEMO_PROJECTS.map((item) => {
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveId(item.id)}
                  className={`relative px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive ? "text-white" : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="portfolio-tab-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-white/12 border border-white/10"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{item.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 14, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.99 }}
            transition={{ duration: 0.24, ease: EASE_PRO }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
          >
            {/* Desktop Interactive Sandbox Window */}
            <div className="lg:col-span-8 rounded-2xl bg-[#111114] border border-white/[0.09] overflow-hidden flex flex-col">
              {/* Browser Chrome */}
              <div className="px-4 py-3 border-b border-white/[0.07] bg-[#0d0d10] flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 min-w-0">
                  <MonogramLogo
                    initials={brand.initials}
                    style={brand.logoStyle}
                    accentHex={accent.accent}
                    size={22}
                    logoUrl={brand.logoUrl}
                    useCustomLogo={brand.useCustomLogo}
                    alt={`Logo ${brand.studioName}`}
                  />
                  <span className="text-xs font-medium text-zinc-300 truncate">
                    {brand.studioName} — {project.desktopUrl}
                  </span>
                </div>
                <span className="text-xs text-zinc-400 whitespace-nowrap shrink-0">
                  {project.tier}
                </span>
              </div>

              {/* Crisp Animated Project Header Photo */}
              <ProjectScreenReel
                projectId={project.id}
                image={project.image}
                imageAlt={project.imageAlt}
                title={project.title}
                summary={project.summary}
                accentHex={accent.accent}
              />

              {/* Live Working Interactive App Workspace */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                {project.id === "anvaralabs-pos" && (
                  <PosDesktopDemo
                    state={posState}
                    accentHex={accent.accent}
                    accentInk={accent.ink}
                  />
                )}
                {project.id === "anvaralabs-grosir" && (
                  <GrosirDesktopDemo
                    state={grosirState}
                    accentHex={accent.accent}
                    accentInk={accent.ink}
                  />
                )}
                {project.id === "absensi" && (
                  <AbsensiDesktopDemo
                    state={absensiState}
                    accentHex={accent.accent}
                  />
                )}
                {project.id === "ai-doc" && (
                  <AiDocDesktopDemo
                    state={aiDocState}
                    accentHex={accent.accent}
                    accentInk={accent.ink}
                  />
                )}
              </div>
            </div>

            {/* Realistic Physical Smartphone Hardware Mockup */}
            <div className="lg:col-span-4 flex flex-col items-center justify-between gap-4">
              <div className="flex items-center justify-center gap-2 text-xs text-zinc-400">
                <Smartphone className="w-3.5 h-3.5" style={{ color: accent.accent }} />
                <span>Simulasi Layar HP Interaktif</span>
              </div>

              {/* Metallic Glowing Chassis with Side Hardware Buttons */}
              <div className="relative w-full max-w-[336px] mx-auto">
                {/* Left Side Buttons (Silent + Volume Up/Down) */}
                <span
                  aria-hidden="true"
                  className="hidden sm:block absolute -left-[3px] top-[96px] w-[3px] h-6 rounded-l-sm"
                  style={{ backgroundColor: accent.accent, opacity: 0.7 }}
                />
                <span
                  aria-hidden="true"
                  className="hidden sm:block absolute -left-[3px] top-[138px] w-[3px] h-11 rounded-l-sm"
                  style={{ backgroundColor: accent.accent, opacity: 0.7 }}
                />
                <span
                  aria-hidden="true"
                  className="hidden sm:block absolute -left-[3px] top-[194px] w-[3px] h-11 rounded-l-sm"
                  style={{ backgroundColor: accent.accent, opacity: 0.7 }}
                />
                {/* Right Side Power Button */}
                <span
                  aria-hidden="true"
                  className="hidden sm:block absolute -right-[3px] top-[156px] w-[3px] h-14 rounded-r-sm"
                  style={{ backgroundColor: accent.accent, opacity: 0.7 }}
                />

                {/* Luminous Titanium Rim */}
                <div
                  className="rounded-[50px] p-[3px] transition-all duration-300"
                  style={{
                    background: `linear-gradient(160deg, ${accent.accent} 0%, #27272a 48%, ${accent.accent} 100%)`,
                    boxShadow: `0 0 0 1px ${accent.border}, 0 0 32px ${accent.soft}, 0 26px 72px rgba(0,0,0,0.8)`,
                  }}
                >
                  {/* Deep Glass Bezel */}
                  <div className="rounded-[47px] bg-[#04060b] p-[11px]">
                    {/* Active Smartphone OLED Screen */}
                    <div
                      className="rounded-[37px] border border-white/[0.11] overflow-hidden flex flex-col justify-between min-h-[590px]"
                      style={{
                        background:
                          "radial-gradient(ellipse 95% 42% at 50% 0%, rgba(20, 38, 66, 0.85) 0%, #090b12 56%, #06080d 100%)",
                      }}
                    >
                      <div>
                        {/* Smartphone Top Status Bar + Dynamic Camera Island */}
                        <div className="px-6 pt-3 pb-2 flex items-center justify-between gap-2">
                          <span className="font-mono-num text-[11px] font-bold text-white tracking-tight">
                            9:41
                          </span>

                          {/* Camera Pill Notch with Glowing Lens */}
                          <div
                            aria-hidden="true"
                            className="w-[84px] h-[22px] rounded-full bg-black border border-white/[0.1] flex items-center justify-end pr-2 shrink-0"
                          >
                            <span className="w-2.5 h-2.5 rounded-full bg-[#0f172a] ring-1 ring-white/20 flex items-center justify-center">
                              <span
                                className="w-1.5 h-1.5 rounded-full"
                                style={{
                                  backgroundColor: accent.accent,
                                  boxShadow: `0 0 8px ${accent.accent}`,
                                }}
                              />
                            </span>
                          </div>

                          <div
                            aria-hidden="true"
                            className="flex items-center gap-1 text-white"
                          >
                            <Signal className="w-3 h-3" />
                            <Wifi className="w-3 h-3" />
                            <BatteryFull className="w-3.5 h-3.5 text-emerald-400" />
                          </div>
                        </div>

                        {/* Mobile App Content Viewport */}
                        <div className="px-3.5 pt-2 pb-3">
                          {/* Phone app header with official ANVARALABS logo */}
                          <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/[0.09]">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div
                                className="rounded-full p-[1.5px] shrink-0"
                                style={{
                                  backgroundColor: accent.accent,
                                  boxShadow: `0 0 12px ${accent.soft}`,
                                }}
                              >
                                <MonogramLogo
                                  initials={brand.initials}
                                  style={brand.logoStyle}
                                  accentHex={accent.accent}
                                  size={30}
                                  logoUrl={brand.logoUrl}
                                  useCustomLogo={brand.useCustomLogo}
                                  alt={`Logo resmi ${brand.studioName}`}
                                />
                              </div>
                              <div className="min-w-0">
                                <p className="font-display text-sm font-bold text-white truncate leading-tight">
                                  {project.phoneHeader}
                                </p>
                                <p className="text-[10px] text-zinc-400 truncate">
                                  {project.phoneSubtitle}
                                </p>
                              </div>
                            </div>
                            <span
                              className="w-7 h-7 rounded-full border flex items-center justify-center shrink-0"
                              style={{
                                backgroundColor: accent.soft,
                                borderColor: accent.border,
                              }}
                            >
                              <ActionIcon
                                className="w-3.5 h-3.5"
                                style={{ color: accent.accent }}
                              />
                            </span>
                          </div>

                          {project.id === "anvaralabs-pos" && (
                            <PosPhoneDemo
                              state={posState}
                              accentHex={accent.accent}
                              accentInk={accent.ink}
                              accentSoft={accent.soft}
                              accentBorder={accent.border}
                            />
                          )}
                          {project.id === "anvaralabs-grosir" && (
                            <GrosirPhoneDemo
                              state={grosirState}
                              accentHex={accent.accent}
                              accentInk={accent.ink}
                              accentSoft={accent.soft}
                              accentBorder={accent.border}
                            />
                          )}
                          {project.id === "absensi" && (
                            <AbsensiPhoneDemo
                              state={absensiState}
                              accentHex={accent.accent}
                              accentInk={accent.ink}
                              accentSoft={accent.soft}
                              accentBorder={accent.border}
                            />
                          )}
                          {project.id === "ai-doc" && (
                            <AiDocPhoneDemo
                              state={aiDocState}
                              accentHex={accent.accent}
                              accentInk={accent.ink}
                              accentSoft={accent.soft}
                              accentBorder={accent.border}
                            />
                          )}
                        </div>
                      </div>

                      {/* Bottom App Switcher Bar + Home Gesture Indicator */}
                      <div className="px-3 pb-2.5 pt-2 border-t border-white/[0.08] bg-black/25 space-y-2">
                        <div className="grid grid-cols-4 gap-1">
                          {(
                            [
                              { id: "anvaralabs-pos", label: "POS", Icon: ShoppingCart },
                              { id: "anvaralabs-grosir", label: "Grosir", Icon: Package },
                              { id: "absensi", label: "Absen", Icon: MapPin },
                              { id: "ai-doc", label: "Dokumen", Icon: FileText },
                            ] as const
                          ).map(({ id, label, Icon }) => {
                            const active = activeId === id;
                            return (
                              <button
                                key={id}
                                type="button"
                                onClick={() => setActiveId(id)}
                                className={`flex flex-col items-center justify-center gap-0.5 py-1 rounded-xl transition-colors ${
                                  active ? "text-white" : "text-zinc-500 hover:text-zinc-300"
                                }`}
                              >
                                <Icon
                                  className="w-3.5 h-3.5"
                                  style={active ? { color: accent.accent } : undefined}
                                />
                                <span className="text-[9px] font-semibold">{label}</span>
                              </button>
                            );
                          })}
                        </div>

                        <div aria-hidden="true" className="flex justify-center">
                          <span className="w-28 h-1 rounded-full bg-white/35" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <p className="inline-flex items-center gap-1.5 text-xs text-zinc-400 text-center max-w-[310px]">
                <Sparkles className="w-3.5 h-3.5 shrink-0" style={{ color: accent.accent }} />
                <span>{project.hintText}</span>
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
