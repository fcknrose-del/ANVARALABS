import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  Check,
  Copy,
  Download,
  FileText,
  History,
  Minus,
  Plus,
  Receipt,
  RotateCcw,
  Search,
  ShoppingCart,
  Store,
  Trash2,
  Wand2,
} from "lucide-react";
import { EASE_PRO } from "../MotionPrimitives";

export type AppTab = "katalog" | "kasir" | "nota" | "riwayat";
export type SandboxAppearance = "light" | "dark";
export type SandboxThemeId = "aqua" | "cyber-gold" | "emerald" | "violet" | "rose";

export interface SandboxThemePreset {
  id: SandboxThemeId;
  label: string;
  swatch: string;
  swatchEnd: string;
  primary: string;
  primaryDark: string;
  accent: string;
  ctaGradient: string;
  ctaInk: string;
  phoneRim: string;
  phoneGlow: string;
  headerGradient: string;
  orbA: string;
  orbB: string;
  chipBg: string;
  chipBorder: string;
  chipTextDark: string;
  chipTextLight: string;
}

export const SANDBOX_THEMES: SandboxThemePreset[] = [
  {
    id: "aqua",
    label: "Aqua Blue",
    swatch: "#1548db",
    swatchEnd: "#00b8ff",
    primary: "#1548db",
    primaryDark: "#061642",
    accent: "#00b8ff",
    ctaGradient: "linear-gradient(135deg, #00b8ff 0%, #3b82f6 55%, #1d4ed8 100%)",
    ctaInk: "#041226",
    phoneRim: "#38bdf8",
    phoneGlow: "rgba(56, 189, 248, 0.36)",
    headerGradient: "linear-gradient(135deg, #061642 0%, #1548db 100%)",
    orbA: "#00b8ff",
    orbB: "#6d40ff",
    chipBg: "rgba(0, 184, 255, 0.16)",
    chipBorder: "rgba(56, 189, 248, 0.42)",
    chipTextDark: "#7dd3fc",
    chipTextLight: "#0369a1",
  },
  {
    id: "cyber-gold",
    label: "Cyan Gold",
    swatch: "#22d3ee",
    swatchEnd: "#facc15",
    primary: "#0891b2",
    primaryDark: "#082f49",
    accent: "#22d3ee",
    ctaGradient: "linear-gradient(95deg, #67e8f9 0%, #7dd3fc 42%, #facc15 100%)",
    ctaInk: "#061642",
    phoneRim: "#38bdf8",
    phoneGlow: "rgba(34, 211, 238, 0.42)",
    headerGradient: "linear-gradient(135deg, #062138 0%, #0e7490 100%)",
    orbA: "#22d3ee",
    orbB: "#facc15",
    chipBg: "rgba(34, 211, 238, 0.16)",
    chipBorder: "rgba(103, 232, 249, 0.45)",
    chipTextDark: "#67e8f9",
    chipTextLight: "#0e7490",
  },
  {
    id: "emerald",
    label: "Emerald Mint",
    swatch: "#059669",
    swatchEnd: "#2dd4bf",
    primary: "#059669",
    primaryDark: "#064e3b",
    accent: "#2dd4bf",
    ctaGradient: "linear-gradient(95deg, #5eead4 0%, #34d399 55%, #10b981 100%)",
    ctaInk: "#03261d",
    phoneRim: "#2dd4bf",
    phoneGlow: "rgba(45, 212, 191, 0.36)",
    headerGradient: "linear-gradient(135deg, #064e3b 0%, #059669 100%)",
    orbA: "#2dd4bf",
    orbB: "#10b981",
    chipBg: "rgba(45, 212, 191, 0.16)",
    chipBorder: "rgba(45, 212, 191, 0.42)",
    chipTextDark: "#5eead4",
    chipTextLight: "#047857",
  },
  {
    id: "violet",
    label: "Royal Violet",
    swatch: "#7c3aed",
    swatchEnd: "#c084fc",
    primary: "#7c3aed",
    primaryDark: "#2e1065",
    accent: "#c084fc",
    ctaGradient: "linear-gradient(95deg, #c084fc 0%, #a855f7 52%, #6366f1 100%)",
    ctaInk: "#17072e",
    phoneRim: "#a78bfa",
    phoneGlow: "rgba(167, 139, 250, 0.38)",
    headerGradient: "linear-gradient(135deg, #2e1065 0%, #7c3aed 100%)",
    orbA: "#a855f7",
    orbB: "#38bdf8",
    chipBg: "rgba(192, 132, 252, 0.16)",
    chipBorder: "rgba(192, 132, 252, 0.44)",
    chipTextDark: "#d8b4fe",
    chipTextLight: "#6d28d9",
  },
  {
    id: "rose",
    label: "Rose Coral",
    swatch: "#e11d74",
    swatchEnd: "#fb7185",
    primary: "#e11d74",
    primaryDark: "#4c0519",
    accent: "#fb7185",
    ctaGradient: "linear-gradient(95deg, #fda4af 0%, #fb7185 52%, #f43f5e 100%)",
    ctaInk: "#2d0413",
    phoneRim: "#fb7185",
    phoneGlow: "rgba(251, 113, 133, 0.38)",
    headerGradient: "linear-gradient(135deg, #4c0519 0%, #e11d74 100%)",
    orbA: "#fb7185",
    orbB: "#f59e0b",
    chipBg: "rgba(251, 113, 133, 0.16)",
    chipBorder: "rgba(251, 113, 133, 0.44)",
    chipTextDark: "#fda4af",
    chipTextLight: "#be123c",
  },
];

export function getSandboxTheme(id: SandboxThemeId): SandboxThemePreset {
  return SANDBOX_THEMES.find((t) => t.id === id) || SANDBOX_THEMES[0];
}

export interface SandboxSnapshot {
  cartCount: number;
  cartTotal: number;
  historyCount: number;
  lastInvoiceNo: string;
  lastInvoiceTotal: number;
  lastInvoiceStatus: "LUNAS" | "DP" | "BELUM BAYAR";
}

type CategoryFilter = "semua" | "akademik" | "desain" | "umkm";
type PayScheme = "lunas" | "dp" | "belum";
type PayMethod = "QRIS" | "Transfer Bank" | "Tunai";
type DiscountType = "nominal" | "percent";

interface ServiceVariant {
  key: string;
  name: string;
  desc: string;
  price: number;
  badge?: string;
}

interface ServiceItem {
  id: string;
  category: Exclude<CategoryFilter, "semua">;
  categoryLabel: string;
  title: string;
  accent: string;
  softBg: string;
  promoText: string;
  icon: "file" | "book" | "wand" | "store";
  variants: ServiceVariant[];
}

interface CartItem {
  id: string;
  serviceTitle: string;
  variantName: string;
  price: number;
  qty: number;
  note?: string;
  isCustom?: boolean;
}

interface SandboxInvoice {
  id: string;
  invoiceNo: string;
  createdAt: string;
  customerName: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  rushFee: number;
  total: number;
  paidAmount: number;
  remainingAmount: number;
  changeAmount: number;
  payMethod: PayMethod;
  payStatus: "LUNAS" | "DP" | "BELUM BAYAR";
  note: string;
}

const SANDBOX_SERVICES: ServiceItem[] = [
  {
    id: "makalah",
    category: "akademik",
    categoryLabel: "Tugas Kuliah & Akademik",
    title: "Jasa Pembuatan Makalah",
    accent: "#1548db",
    softBg: "rgba(21, 72, 219, 0.14)",
    promoText: "Tersedia paket komplit bonus PPT siap tampil",
    icon: "file",
    variants: [
      {
        key: "makalah_standar",
        name: "Makalah Standar (DOCX & PDF)",
        desc: "Struktur lengkap rapi & siap kumpul",
        price: 35_000,
      },
      {
        key: "makalah_komplit",
        name: "Paket Komplit (Makalah + PPT)",
        desc: "Termasuk slide presentasi PPT siap tampil",
        price: 55_000,
        badge: "TERLARIS",
      },
    ],
  },
  {
    id: "resensi",
    category: "akademik",
    categoryLabel: "Tugas Kuliah & Literasi",
    title: "Jasa Membuat Resensi",
    accent: "#7c3aed",
    softBg: "rgba(124, 58, 237, 0.14)",
    promoText: "Paket komplit bonus PDF E-Book Resmi + PPT",
    icon: "book",
    variants: [
      {
        key: "resensi_standar",
        name: "Resensi Buku/Artikel (Standar)",
        desc: "Ringkasan, analisis, kelebihan & kekurangan",
        price: 25_000,
      },
      {
        key: "resensi_komplit",
        name: "Paket Komplit (Resensi + E-Book + PPT)",
        desc: "Lengkap file PDF E-Book resmi & PPT",
        price: 45_000,
        badge: "KOMPLIT",
      },
    ],
  },
  {
    id: "desain_sosmed",
    category: "desain",
    categoryLabel: "Desain Kreatif & Sosmed",
    title: "Poster, Banner, Pamflet & Reels IG",
    accent: "#e11d74",
    softBg: "rgba(225, 29, 116, 0.14)",
    promoText: "Multi-format siap posting IG, WA & cetak",
    icon: "wand",
    variants: [
      {
        key: "desain_poster",
        name: "Edit / Desain Poster",
        desc: "Event, ulang tahun, pengumuman",
        price: 25_000,
      },
      {
        key: "desain_banner",
        name: "Desain Banner / Spanduk",
        desc: "Resolusi tajam siap cetak",
        price: 30_000,
      },
      {
        key: "desain_pamflet",
        name: "Desain Pamflet / Flyer",
        desc: "Informasi padat, rapi & menarik",
        price: 25_000,
      },
      {
        key: "desain_reels",
        name: "Desain / Edit Reels IG",
        desc: "Rasio 9:16 vertikal siap unggah",
        price: 45_000,
        badge: "TRENDING",
      },
    ],
  },
  {
    id: "umkm",
    category: "umkm",
    categoryLabel: "Branding & Promosi UMKM",
    title: "Poster Promosi UMKM",
    accent: "#0d9488",
    softBg: "rgba(13, 148, 136, 0.14)",
    promoText: "Bebas request warna, foto produk & gaya desain",
    icon: "store",
    variants: [
      {
        key: "umkm_satuan",
        name: "Poster UMKM (Satuan)",
        desc: "1 desain promosi produk feed IG/WA",
        price: 25_000,
      },
      {
        key: "umkm_cetak_feed",
        name: "Poster UMKM (Feed + Cetak)",
        desc: "File digital + cetak CMYK/PDF tajam",
        price: 40_000,
      },
      {
        key: "umkm_paket3",
        name: "Paket Hemat 3 Poster UMKM",
        desc: "Lebih hemat untuk promo diskon & menu",
        price: 65_000,
        badge: "HEMAT",
      },
    ],
  },
];

const INITIAL_HISTORY: SandboxInvoice[] = [
  {
    id: "demo-1",
    invoiceNo: "INV-2027-0101",
    createdAt: "2 Jan 2027, 09:15",
    customerName: "Dina Kartika (Contoh)",
    items: [
      {
        id: "d1",
        serviceTitle: "Jasa Pembuatan Makalah",
        variantName: "Paket Komplit (Makalah + PPT)",
        price: 55_000,
        qty: 1,
      },
    ],
    subtotal: 55_000,
    discount: 5_000,
    rushFee: 0,
    total: 50_000,
    paidAmount: 50_000,
    remainingAmount: 0,
    changeAmount: 0,
    payMethod: "QRIS",
    payStatus: "LUNAS",
    note: "Data contoh simulasi (bukan transaksi asli).",
  },
  {
    id: "demo-2",
    invoiceNo: "INV-2027-0102",
    createdAt: "2 Jan 2027, 11:40",
    customerName: "Kopi Senja UMKM (Contoh)",
    items: [
      {
        id: "d2",
        serviceTitle: "Poster Promosi UMKM",
        variantName: "Paket Hemat 3 Poster UMKM",
        price: 65_000,
        qty: 1,
      },
      {
        id: "d3",
        serviceTitle: "Desain Kreatif & Sosmed",
        variantName: "Desain / Edit Reels IG",
        price: 45_000,
        qty: 1,
      },
    ],
    subtotal: 110_000,
    discount: 0,
    rushFee: 15_000,
    total: 125_000,
    paidAmount: 60_000,
    remainingAmount: 65_000,
    changeAmount: 0,
    payMethod: "Transfer Bank",
    payStatus: "DP",
    note: "DP awal untuk prioritas pengerjaan — data contoh.",
  },
];

export function fmtRp(num: number): string {
  return `Rp ${Math.round(Number(num) || 0).toLocaleString("id-ID")}`;
}

function nowLabel(): string {
  try {
    return new Date().toLocaleString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "Hari ini";
  }
}

function ServiceIcon({ icon, color }: { icon: ServiceItem["icon"]; color: string }) {
  const cls = "w-4 h-4 shrink-0";
  if (icon === "book") return <BookOpen className={cls} style={{ color }} />;
  if (icon === "wand") return <Wand2 className={cls} style={{ color }} />;
  if (icon === "store") return <Store className={cls} style={{ color }} />;
  return <FileText className={cls} style={{ color }} />;
}

interface KatalogKasirNotaAppProps {
  compact?: boolean;
  appearance?: SandboxAppearance;
  themeId?: SandboxThemeId;
  activeTab?: AppTab;
  onTabChange?: (tab: AppTab) => void;
  onSnapshotChange?: (snapshot: SandboxSnapshot) => void;
}

export function KatalogKasirNotaApp({
  compact = false,
  appearance = "dark",
  themeId = "aqua",
  activeTab: controlledTab,
  onTabChange,
  onSnapshotChange,
}: KatalogKasirNotaAppProps) {
  const [innerTab, setInnerTab] = useState<AppTab>("katalog");
  const activeTab = controlledTab ?? innerTab;
  const setActiveTab = (tab: AppTab) => {
    setInnerTab(tab);
    onTabChange?.(tab);
  };

  const isDark = appearance === "dark";
  const theme = getSandboxTheme(themeId);

  const [catFilter, setCatFilter] = useState<CategoryFilter>("semua");
  const [toast, setToast] = useState<string>("");

  // Cart & Custom item state
  const [cart, setCart] = useState<CartItem[]>([
    {
      id: "init-makalah",
      serviceTitle: "Jasa Pembuatan Makalah",
      variantName: "Paket Komplit (Makalah + PPT)",
      price: 55_000,
      qty: 1,
    },
  ]);
  const [customOpen, setCustomOpen] = useState(false);
  const [customName, setCustomName] = useState("");
  const [customPrice, setCustomPrice] = useState(30_000);

  // Cashier checkout state
  const [customerName, setCustomerName] = useState("Pelanggan Demo");
  const [discountType, setDiscountType] = useState<DiscountType>("nominal");
  const [discountValue, setDiscountValue] = useState(0);
  const [rushFee, setRushFee] = useState(0);
  const [payScheme, setPayScheme] = useState<PayScheme>("lunas");
  const [payMethod, setPayMethod] = useState<PayMethod>("QRIS");
  const [paidInput, setPaidInput] = useState(55_000);
  const [checkoutNote, setCheckoutNote] = useState("");

  // History & active invoice state
  const [history, setHistory] = useState<SandboxInvoice[]>(INITIAL_HISTORY);
  const [activeInvoice, setActiveInvoice] = useState<SandboxInvoice>(INITIAL_HISTORY[0]);
  const [historySearch, setHistorySearch] = useState("");
  const [historyStatus, setHistoryStatus] = useState<"SEMUA" | "LUNAS" | "DP" | "BELUM BAYAR">("SEMUA");
  const [copiedNota, setCopiedNota] = useState(false);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? "" : prev));
    }, 2200);
  };

  const visibleServices = useMemo(() => {
    if (catFilter === "semua") return SANDBOX_SERVICES;
    return SANDBOX_SERVICES.filter((s) => s.category === catFilter);
  }, [catFilter]);

  const totals = useMemo(() => {
    const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
    const rawDisc = Math.max(0, Number(discountValue) || 0);
    const discount = Math.min(
      subtotal,
      discountType === "percent"
        ? Math.round((subtotal * Math.min(rawDisc, 100)) / 100)
        : rawDisc
    );
    const rush = Math.max(0, Number(rushFee) || 0);
    const total = Math.max(0, subtotal - discount + rush);
    const paidAmount =
      payScheme === "belum"
        ? 0
        : payScheme === "lunas"
          ? Math.max(total, Number(paidInput) || total)
          : Math.max(0, Number(paidInput) || 0);

    let payStatus: SandboxInvoice["payStatus"] = "BELUM BAYAR";
    let remainingAmount = total;
    let changeAmount = 0;

    if (total === 0) {
      payStatus = payScheme === "lunas" ? "LUNAS" : "BELUM BAYAR";
      remainingAmount = 0;
    } else if (paidAmount >= total) {
      payStatus = "LUNAS";
      remainingAmount = 0;
      changeAmount = paidAmount - total;
    } else if (paidAmount > 0) {
      payStatus = "DP";
      remainingAmount = total - paidAmount;
    }

    return {
      subtotal,
      discount,
      rushFee: rush,
      total,
      paidAmount,
      remainingAmount,
      changeAmount,
      payStatus,
    };
  }, [cart, discountType, discountValue, rushFee, payScheme, paidInput]);

  const totalQty = useMemo(() => cart.reduce((acc, i) => acc + i.qty, 0), [cart]);

  useEffect(() => {
    onSnapshotChange?.({
      cartCount: totalQty,
      cartTotal: totals.total,
      historyCount: history.length,
      lastInvoiceNo: activeInvoice.invoiceNo,
      lastInvoiceTotal: activeInvoice.total,
      lastInvoiceStatus: activeInvoice.payStatus,
    });
  }, [
    totalQty,
    totals.total,
    history.length,
    activeInvoice.invoiceNo,
    activeInvoice.total,
    activeInvoice.payStatus,
    onSnapshotChange,
  ]);

  const filteredHistory = useMemo(() => {
    const q = historySearch.trim().toLowerCase();
    return history.filter((inv) => {
      const okStatus = historyStatus === "SEMUA" || inv.payStatus === historyStatus;
      const okQ =
        !q ||
        inv.customerName.toLowerCase().includes(q) ||
        inv.invoiceNo.toLowerCase().includes(q) ||
        inv.items.some((i) => i.variantName.toLowerCase().includes(q));
      return okStatus && okQ;
    });
  }, [history, historySearch, historyStatus]);

  const addVariantToCart = (service: ServiceItem, variant: ServiceVariant) => {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.id === variant.key);
      if (idx >= 0) {
        return prev.map((item, i) =>
          i === idx ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: variant.key,
          serviceTitle: service.title,
          variantName: variant.name,
          price: variant.price,
          qty: 1,
        },
      ];
    });
    showToast(`${variant.name} ditambahkan ke Kasir`);
  };

  const addCustomService = () => {
    const label = customName.trim();
    if (!label) return;
    setCart((prev) => [
      ...prev,
      {
        id: `custom-${Date.now()}`,
        serviceTitle: "Jasa Custom",
        variantName: label,
        price: Math.max(0, Number(customPrice) || 0),
        qty: 1,
        isCustom: true,
      },
    ]);
    setCustomName("");
    setCustomPrice(30_000);
    setCustomOpen(false);
    showToast("Jasa custom ditambahkan ke Kasir");
  };

  const updateCartItem = (id: string, patch: Partial<CartItem>) => {
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  };

  const removeCartItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCreateInvoice = () => {
    if (cart.length === 0) {
      showToast("Keranjang masih kosong. Pilih layanan dulu.");
      return;
    }
    const seq = 103 + history.length;
    const inv: SandboxInvoice = {
      id: `inv-${Date.now()}`,
      invoiceNo: `INV-2027-0${seq}`,
      createdAt: nowLabel(),
      customerName: customerName.trim() || "Pelanggan Umum",
      items: cart.map((i) => ({ ...i })),
      subtotal: totals.subtotal,
      discount: totals.discount,
      rushFee: totals.rushFee,
      total: totals.total,
      paidAmount: totals.paidAmount,
      remainingAmount: totals.remainingAmount,
      changeAmount: totals.changeAmount,
      payMethod,
      payStatus: totals.payStatus,
      note: checkoutNote.trim() || "Simulasi demo Anvara Labs — bukan transaksi asli.",
    };
    setHistory((prev) => [inv, ...prev]);
    setActiveInvoice(inv);
    setCart([]);
    setDiscountValue(0);
    setRushFee(0);
    setCheckoutNote("");
    setActiveTab("nota");
    showToast(`Nota ${inv.invoiceNo} berhasil dibuat!`);
  };

  const buildWaNotaText = (inv: SandboxInvoice) => {
    const lines = [
      `*ANVARA LABS (MODE SIMULASI)*`,
      `No. Nota: ${inv.invoiceNo}`,
      `Tanggal: ${inv.createdAt}`,
      `Pelanggan: ${inv.customerName}`,
      `-------------------------`,
      ...inv.items.map(
        (i) => `- ${i.variantName} (${i.qty}x) = ${fmtRp(i.price * i.qty)}`
      ),
      `-------------------------`,
      `Subtotal: ${fmtRp(inv.subtotal)}`,
      inv.discount > 0 ? `Diskon: -${fmtRp(inv.discount)}` : "",
      inv.rushFee > 0 ? `Biaya Kilat: +${fmtRp(inv.rushFee)}` : "",
      `*Total: ${fmtRp(inv.total)}*`,
      `Metode: ${inv.payMethod}`,
      `Status: *${inv.payStatus}*`,
      `Dibayar: ${fmtRp(inv.paidAmount)}`,
      inv.remainingAmount > 0 ? `Sisa Tagihan: ${fmtRp(inv.remainingAmount)}` : "",
      inv.changeAmount > 0 ? `Kembalian: ${fmtRp(inv.changeAmount)}` : "",
    ].filter(Boolean);
    return lines.join("\n");
  };

  const handleCopyNota = async (inv: SandboxInvoice) => {
    try {
      await navigator.clipboard.writeText(buildWaNotaText(inv));
      setCopiedNota(true);
      showToast("Format nota WhatsApp tersalin");
      window.setTimeout(() => setCopiedNota(false), 1800);
    } catch {
      showToast("Gagal menyalin teks nota");
    }
  };

  const handleDownloadNotaPng = (inv: SandboxInvoice) => {
    const width = 640;
    const height = 520 + inv.items.length * 46;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const grad = ctx.createLinearGradient(0, 0, width, height);
    if (isDark) {
      grad.addColorStop(0, "#0b1120");
      grad.addColorStop(1, "#0f172a");
    } else {
      grad.addColorStop(0, "#eef6ff");
      grad.addColorStop(1, "#e2ecff");
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = isDark ? "#111827" : "#ffffff";
    ctx.beginPath();
    ctx.roundRect(28, 28, width - 56, height - 56, 24);
    ctx.fill();

    // Header bar matching active color theme
    const hdrGrad = ctx.createLinearGradient(28, 28, width - 28, 130);
    hdrGrad.addColorStop(0, theme.primaryDark);
    hdrGrad.addColorStop(1, theme.primary);
    ctx.fillStyle = hdrGrad;
    ctx.beginPath();
    ctx.roundRect(28, 28, width - 56, 108, [24, 24, 0, 0]);
    ctx.fill();

    // Draw official ANVARALABS logo on PNG header if available
    const drawTextHeader = (offsetX: number) => {
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 24px sans-serif";
      ctx.fillText("ANVARALABS", offsetX, 76);
      ctx.fillStyle = "#e2e8f0";
      ctx.font = "14px sans-serif";
      ctx.fillText(`Katalog Jasa & Kasir Nota (${theme.label})`, offsetX, 102);
    };

    const finalizeAndDownload = () => {
      ctx.fillStyle = isDark ? "#64748b" : "#94a3b8";
      ctx.font = "12px sans-serif";
      ctx.fillText("Nota tiruan mode sandbox — dikembangkan oleh ANVARALABS.", 56, height - 54);
      const url = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = url;
      a.download = `${inv.invoiceNo}-${theme.id}-${appearance}.png`;
      a.click();
      showToast("Nota contoh (.PNG) berhasil diunduh");
    };

    drawTextHeader(116);

    ctx.textAlign = "right";
    ctx.fillStyle = theme.accent;
    ctx.font = "bold 16px monospace";
    ctx.fillText(inv.invoiceNo, width - 56, 76);
    ctx.fillStyle = "#e0f2fe";
    ctx.font = "13px sans-serif";
    ctx.fillText(inv.createdAt, width - 56, 102);
    ctx.textAlign = "left";

    ctx.fillStyle = isDark ? "#f8fafc" : "#0f172a";
    ctx.font = "bold 15px sans-serif";
    ctx.fillText(`Pelanggan: ${inv.customerName}`, 56, 174);
    ctx.fillStyle = isDark ? "#94a3b8" : "#475569";
    ctx.font = "13px sans-serif";
    ctx.fillText(`Metode: ${inv.payMethod}  ·  Status: ${inv.payStatus}`, 56, 198);

    let y = 236;
    ctx.strokeStyle = isDark ? "#1e293b" : "#e2e8f0";
    ctx.beginPath();
    ctx.moveTo(56, y - 16);
    ctx.lineTo(width - 56, y - 16);
    ctx.stroke();

    inv.items.forEach((item) => {
      ctx.fillStyle = isDark ? "#f8fafc" : "#061642";
      ctx.font = "bold 14px sans-serif";
      ctx.fillText(`${item.variantName} (${item.qty}x)`, 56, y);
      ctx.textAlign = "right";
      ctx.font = "bold 14px monospace";
      ctx.fillText(fmtRp(item.price * item.qty), width - 56, y);
      ctx.textAlign = "left";
      ctx.fillStyle = isDark ? "#94a3b8" : "#64748b";
      ctx.font = "12px sans-serif";
      ctx.fillText(item.serviceTitle, 56, y + 18);
      y += 46;
    });

    ctx.strokeStyle = isDark ? "#334155" : "#cbd5e1";
    ctx.beginPath();
    ctx.moveTo(56, y - 4);
    ctx.lineTo(width - 56, y - 4);
    ctx.stroke();

    y += 26;
    const drawSummary = (
      label: string,
      val: string,
      bold = false,
      color = isDark ? "#f8fafc" : "#061642"
    ) => {
      ctx.fillStyle = bold ? color : isDark ? "#94a3b8" : "#475569";
      ctx.font = bold ? "bold 17px sans-serif" : "14px sans-serif";
      ctx.fillText(label, 56, y);
      ctx.textAlign = "right";
      ctx.font = bold ? "bold 17px monospace" : "14px monospace";
      ctx.fillText(val, width - 56, y);
      ctx.textAlign = "left";
      y += 28;
    };

    drawSummary("Subtotal", fmtRp(inv.subtotal));
    if (inv.discount > 0) drawSummary("Diskon", `- ${fmtRp(inv.discount)}`, false, "#fb7185");
    if (inv.rushFee > 0) drawSummary("Biaya Kilat", `+ ${fmtRp(inv.rushFee)}`);
    drawSummary("TOTAL TAGIHAN", fmtRp(inv.total), true, isDark ? theme.accent : theme.primary);
    drawSummary("Dibayar", fmtRp(inv.paidAmount));
    if (inv.remainingAmount > 0) drawSummary("Sisa Tagihan", fmtRp(inv.remainingAmount), true, "#fb7185");
    if (inv.changeAmount > 0) drawSummary("Kembalian", fmtRp(inv.changeAmount), false, "#2dd4bf");

    const logoImg = new Image();
    logoImg.crossOrigin = "anonymous";
    logoImg.onload = () => {
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.roundRect(54, 56, 48, 48, 12);
      ctx.fill();
      ctx.drawImage(logoImg, 58, 60, 40, 40);
      finalizeAndDownload();
    };
    logoImg.onerror = () => finalizeAndDownload();
    logoImg.src = "/anvara-icon.png";
  };

  const navItems: { id: AppTab; label: string; icon: typeof FileText; badge?: number }[] = [
    { id: "katalog", label: "Katalog", icon: FileText },
    { id: "kasir", label: "Kasir", icon: ShoppingCart, badge: totalQty > 0 ? totalQty : undefined },
    { id: "nota", label: "Nota", icon: Receipt },
    { id: "riwayat", label: "Riwayat", icon: History, badge: history.length },
  ];

  const statusTone = (status: SandboxInvoice["payStatus"]) => {
    if (isDark) {
      if (status === "LUNAS") return "bg-emerald-500/15 text-emerald-300 border-emerald-400/30";
      if (status === "DP") return "bg-amber-500/15 text-amber-300 border-amber-400/30";
      return "bg-rose-500/15 text-rose-300 border-rose-400/30";
    }
    if (status === "LUNAS") return "bg-emerald-100 text-emerald-800 border-emerald-200";
    if (status === "DP") return "bg-amber-100 text-amber-800 border-amber-200";
    return "bg-rose-100 text-rose-800 border-rose-200";
  };

  // Surface token classes adapting cleanly between Light & Dark modes
  const textMain = isDark ? "text-white" : "text-[#061642]";
  const textMuted = isDark ? "text-zinc-400" : "text-slate-500";
  const textSub = isDark ? "text-zinc-300" : "text-slate-600";
  const cardCls = isDark
    ? "bg-white/[0.05] backdrop-blur-md border border-white/[0.11] shadow-[0_8px_28px_rgba(0,0,0,0.28)]"
    : "bg-white/82 backdrop-blur-md border border-white shadow-[0_6px_24px_rgba(6,22,66,0.06)]";
  const subCardCls = isDark
    ? "bg-[#09111f]/70 border border-white/[0.08]"
    : "bg-slate-50/90 border border-slate-200/70";
  const inputCls = isDark
    ? "bg-[#070d18] border border-white/[0.14] text-white placeholder:text-zinc-500 focus:outline-none"
    : "bg-slate-50 border border-slate-200 text-[#061642] placeholder:text-slate-400 focus:outline-none";

  const rootBg = isDark
    ? "linear-gradient(155deg, #070d19 0%, #0b1526 52%, #071221 100%)"
    : "linear-gradient(155deg, #f3f7ff 0%, #e7f0ff 42%, #eefaf9 100%)";

  const headerCls = isDark
    ? "bg-[#070d18]/80 border-white/[0.08]"
    : "bg-white/75 border-white/80";

  const tabBarCls = isDark
    ? "bg-white/[0.05] border-white/[0.10]"
    : "bg-white/70 border-white/90";

  return (
    <div
      className={`relative w-full overflow-hidden transition-colors duration-300 ${textMain} ${
        compact ? "min-h-[560px]" : "min-h-[545px]"
      }`}
      style={{ background: rootBg }}
    >
      {/* Dynamic Theme Ambient Orbs */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-20 -right-16 w-64 h-64 rounded-full blur-3xl transition-opacity duration-300 ${
          isDark ? "opacity-28" : "opacity-50"
        }`}
        style={{ background: `radial-gradient(circle, ${theme.orbA} 0%, transparent 72%)` }}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-24 -left-16 w-72 h-72 rounded-full blur-3xl transition-opacity duration-300 ${
          isDark ? "opacity-22" : "opacity-40"
        }`}
        style={{ background: `radial-gradient(circle, ${theme.orbB} 0%, transparent 74%)` }}
      />

      {/* Sticky Top App Header (Liquid Glass) */}
      <div
        className={`relative z-10 px-4 py-3 backdrop-blur-xl border-b flex items-center justify-between gap-3 ${headerCls}`}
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
              Anvara Labs
            </p>
            <p className={`text-[11px] font-medium truncate ${textMuted}`}>
              Katalog Jasa & Kasir Nota · {theme.label}
            </p>
          </div>
        </div>

        <span
          className="text-[10px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap shrink-0 border"
          style={{
            backgroundColor: theme.chipBg,
            borderColor: theme.chipBorder,
            color: isDark ? theme.chipTextDark : theme.chipTextLight,
          }}
        >
          {isDark ? "Dark" : "Light"} · Data Contoh
        </span>
      </div>

      {/* App Navigation Tabs */}
      <div className="relative z-10 px-3 pt-3">
        <div
          className={`grid grid-cols-4 gap-1 p-1 rounded-2xl backdrop-blur-md border shadow-sm ${tabBarCls}`}
        >
          {navItems.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative h-9 px-2 rounded-xl text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors ${
                  active
                    ? "text-white"
                    : isDark
                      ? "text-zinc-400 hover:text-white"
                      : "text-slate-600 hover:text-[#061642]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={compact ? "kkn-tab-mobile" : "kkn-tab-desktop"}
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-xl shadow-sm"
                    style={{ background: theme.headerGradient }}
                    aria-hidden="true"
                  />
                )}
                <Icon className="relative z-10 w-3.5 h-3.5 shrink-0" />
                <span className="relative z-10">{tab.label}</span>
                {tab.badge !== undefined && (
                  <span
                    className="relative z-10 min-w-[16px] h-4 px-1 rounded-full text-[10px] font-mono-num flex items-center justify-center font-bold"
                    style={
                      active
                        ? { backgroundColor: theme.accent, color: theme.ctaInk }
                        : {
                            backgroundColor: theme.chipBg,
                            color: isDark ? theme.chipTextDark : theme.chipTextLight,
                          }
                    }
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Transient Toast Banner */}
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

      {/* Main Content Area */}
      <div className="relative z-10 p-3.5 sm:p-4 max-h-[455px] overflow-y-auto">
        <AnimatePresence mode="wait">
          {/* 1. KATALOG JASA */}
          {activeTab === "katalog" && (
            <motion.div
              key="tab-katalog"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: EASE_PRO }}
              className="space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { id: "semua", label: "Semua" },
                      { id: "akademik", label: "Akademik" },
                      { id: "desain", label: "Desain" },
                      { id: "umkm", label: "UMKM" },
                    ] as const
                  ).map((cat) => {
                    const active = catFilter === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setCatFilter(cat.id)}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors border ${
                          active
                            ? "text-white border-transparent"
                            : isDark
                              ? "bg-white/[0.05] text-zinc-300 border-white/[0.10] hover:bg-white/[0.10]"
                              : "bg-white/75 text-slate-600 border-white hover:bg-white"
                        }`}
                        style={
                          active
                            ? { background: theme.primary, borderColor: theme.primary }
                            : undefined
                        }
                      >
                        {cat.label}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setCustomOpen((p) => !p)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border transition-colors ${
                    isDark
                      ? "bg-white/[0.08] text-white border-white/[0.16] hover:bg-white/[0.14]"
                      : "bg-white/90 text-[#061642] border-slate-200 hover:bg-white"
                  }`}
                >
                  <Plus className="w-3 h-3" />
                  Jasa Custom
                </button>
              </div>

              {customOpen && (
                <div className={`p-3 rounded-2xl space-y-2 ${cardCls}`}>
                  <p className={`text-[11px] font-bold ${textMain}`}>
                    Tambah Jasa Custom ke Kasir
                  </p>
                  <div
                    className={`grid gap-2 ${compact ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-12"}`}
                  >
                    <input
                      type="text"
                      value={customName}
                      onChange={(e) => setCustomName(e.target.value)}
                      placeholder="Contoh: Edit Video TikTok 60 detik"
                      className={`h-9 px-3 rounded-xl text-xs ${inputCls} ${
                        compact ? "" : "sm:col-span-6"
                      }`}
                    />
                    <input
                      type="number"
                      min={0}
                      step={5000}
                      value={customPrice}
                      onChange={(e) => setCustomPrice(Number(e.target.value) || 0)}
                      className={`h-9 px-3 rounded-xl text-xs font-mono-num font-bold ${inputCls} ${
                        compact ? "" : "sm:col-span-3"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={addCustomService}
                      className={`h-9 px-3 rounded-xl text-xs font-extrabold ${
                        compact ? "" : "sm:col-span-3"
                      }`}
                      style={{ background: theme.ctaGradient, color: theme.ctaInk }}
                    >
                      Tambahkan
                    </button>
                  </div>
                </div>
              )}

              <div
                className={`grid gap-3 ${compact ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2"}`}
              >
                {visibleServices.map((svc) => (
                  <div key={svc.id} className={`rounded-2xl p-3.5 space-y-2.5 ${cardCls}`}>
                    <div className="flex items-start gap-2.5">
                      <span
                        className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
                        style={{ backgroundColor: svc.softBg }}
                      >
                        <ServiceIcon icon={svc.icon} color={isDark ? theme.accent : svc.accent} />
                      </span>
                      <div className="min-w-0">
                        <p className={`text-[10px] font-bold uppercase tracking-wider ${textMuted}`}>
                          {svc.categoryLabel}
                        </p>
                        <h4 className={`font-display text-sm font-extrabold leading-snug ${textMain}`}>
                          {svc.title}
                        </h4>
                        <p className={`text-[11px] mt-0.5 ${textMuted}`}>{svc.promoText}</p>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      {svc.variants.map((v) => (
                        <div
                          key={v.key}
                          className={`p-2.5 rounded-xl flex items-center justify-between gap-2 ${subCardCls}`}
                        >
                          <div className="min-w-0">
                            <p className={`text-xs font-bold truncate ${textMain}`}>
                              {v.name}
                              {v.badge && (
                                <span
                                  className="ml-1.5 text-[9px] font-extrabold px-1.5 py-0.5 rounded text-white align-middle"
                                  style={{ backgroundColor: theme.primary }}
                                >
                                  {v.badge}
                                </span>
                              )}
                            </p>
                            <p className={`text-[11px] truncate ${textMuted}`}>
                              {fmtRp(v.price)} · {v.desc}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => addVariantToCart(svc, v)}
                            className="h-8 px-2.5 rounded-lg text-[11px] font-extrabold whitespace-nowrap shrink-0 transition-opacity hover:opacity-90 active:scale-[0.97]"
                            style={{ background: theme.ctaGradient, color: theme.ctaInk }}
                          >
                            + Kasir
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* 2. KASIR & PEMBAYARAN */}
          {activeTab === "kasir" && (
            <motion.div
              key="tab-kasir"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: EASE_PRO }}
              className="space-y-3"
            >
              {cart.length === 0 ? (
                <div className={`py-10 px-4 rounded-2xl text-center space-y-2.5 ${cardCls}`}>
                  <p className={`font-display text-sm font-extrabold ${textMain}`}>
                    Keranjang masih kosong
                  </p>
                  <p className={`text-xs ${textMuted}`}>
                    Pilih layanan dari katalog atau tambahkan jasa custom.
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab("katalog")}
                    className="h-9 px-4 rounded-full text-xs font-extrabold"
                    style={{ background: theme.ctaGradient, color: theme.ctaInk }}
                  >
                    Buka Katalog Jasa
                  </button>
                </div>
              ) : (
                <div
                  className={`grid gap-3 ${compact ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-12"}`}
                >
                  {/* Cart items */}
                  <div className={`space-y-2 ${compact ? "" : "lg:col-span-7"}`}>
                    {cart.map((item) => (
                      <div key={item.id} className={`p-3 rounded-2xl space-y-2 ${cardCls}`}>
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className={`text-xs font-extrabold leading-snug ${textMain}`}>
                              {item.variantName}
                            </p>
                            <p className={`text-[11px] ${textMuted}`}>{item.serviceTitle}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeCartItem(item.id)}
                            aria-label={`Hapus ${item.variantName}`}
                            className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                              isDark
                                ? "bg-rose-500/15 hover:bg-rose-500/25 text-rose-300"
                                : "bg-rose-50 hover:bg-rose-100 text-rose-600"
                            }`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-2">
                          <input
                            type="number"
                            min={0}
                            step={1000}
                            value={item.price}
                            onChange={(e) =>
                              updateCartItem(item.id, {
                                price: Math.max(0, Number(e.target.value) || 0),
                              })
                            }
                            aria-label="Harga satuan"
                            className={`w-28 h-8 px-2.5 rounded-lg text-xs font-mono-num font-bold ${inputCls}`}
                          />
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() =>
                                item.qty <= 1
                                  ? removeCartItem(item.id)
                                  : updateCartItem(item.id, { qty: item.qty - 1 })
                              }
                              className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                                isDark
                                  ? "bg-white/10 hover:bg-white/15 text-white"
                                  : "bg-slate-100 hover:bg-slate-200 text-[#061642]"
                              }`}
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className={`font-mono-num text-xs font-bold w-6 text-center ${textMain}`}>
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateCartItem(item.id, { qty: item.qty + 1 })
                              }
                              className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                                isDark
                                  ? "bg-white/10 hover:bg-white/15 text-white"
                                  : "bg-slate-100 hover:bg-slate-200 text-[#061642]"
                              }`}
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Checkout Form */}
                  <div
                    className={`p-3.5 rounded-2xl space-y-2.5 ${cardCls} ${
                      compact ? "" : "lg:col-span-5"
                    }`}
                  >
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Nama Pelanggan"
                      className={`w-full h-8 px-2.5 rounded-lg text-xs font-semibold ${inputCls}`}
                    />

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className={`block text-[10px] font-bold mb-0.5 ${textMuted}`}>
                          Diskon ({discountType === "percent" ? "%" : "Rp"})
                        </label>
                        <div className="flex gap-1">
                          <input
                            type="number"
                            min={0}
                            value={discountValue}
                            onChange={(e) => setDiscountValue(Number(e.target.value) || 0)}
                            className={`w-full h-8 px-2 rounded-lg text-xs font-mono-num font-bold ${inputCls}`}
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setDiscountType((t) =>
                                t === "nominal" ? "percent" : "nominal"
                              )
                            }
                            className={`h-8 px-2 rounded-lg text-[10px] font-bold shrink-0 ${
                              isDark
                                ? "bg-white/10 text-white"
                                : "bg-slate-100 text-[#061642]"
                            }`}
                          >
                            {discountType === "nominal" ? "Rp" : "%"}
                          </button>
                        </div>
                      </div>
                      <div>
                        <label className={`block text-[10px] font-bold mb-0.5 ${textMuted}`}>
                          Biaya Kilat
                        </label>
                        <input
                          type="number"
                          min={0}
                          step={5000}
                          value={rushFee}
                          onChange={(e) => setRushFee(Number(e.target.value) || 0)}
                          className={`w-full h-8 px-2 rounded-lg text-xs font-mono-num font-bold ${inputCls}`}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-1">
                      {(["lunas", "dp", "belum"] as const).map((scheme) => {
                        const active = payScheme === scheme;
                        return (
                          <button
                            key={scheme}
                            type="button"
                            onClick={() => {
                              setPayScheme(scheme);
                              if (scheme === "dp") setPaidInput(Math.round(totals.total / 2));
                              if (scheme === "lunas") setPaidInput(totals.total);
                              if (scheme === "belum") setPaidInput(0);
                            }}
                            className={`h-7 rounded-lg text-[10px] font-bold uppercase border transition-colors ${
                              active
                                ? "text-white border-transparent"
                                : isDark
                                  ? "bg-white/[0.04] text-zinc-300 border-white/10"
                                  : "bg-slate-50 text-slate-600 border-slate-200"
                            }`}
                            style={
                              active
                                ? { backgroundColor: theme.primary, borderColor: theme.primary }
                                : undefined
                            }
                          >
                            {scheme === "belum" ? "Belum" : scheme}
                          </button>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-3 gap-1">
                      {(["QRIS", "Transfer Bank", "Tunai"] as const).map((m) => {
                        const active = payMethod === m;
                        return (
                          <button
                            key={m}
                            type="button"
                            onClick={() => setPayMethod(m)}
                            className={`h-7 rounded-lg text-[10px] font-bold border transition-colors truncate px-1 ${
                              active
                                ? "text-white border-transparent"
                                : isDark
                                  ? "bg-white/[0.04] text-zinc-300 border-white/10"
                                  : "bg-white text-slate-600 border-slate-200"
                            }`}
                            style={
                              active
                                ? { backgroundColor: theme.primaryDark, borderColor: theme.accent }
                                : undefined
                            }
                          >
                            {m === "Transfer Bank" ? "Transfer" : m}
                          </button>
                        );
                      })}
                    </div>

                    {payScheme !== "belum" && (
                      <div>
                        <label className={`block text-[10px] font-bold mb-0.5 ${textMuted}`}>
                          Nominal Dibayar
                        </label>
                        <input
                          type="number"
                          min={0}
                          step={5000}
                          value={paidInput}
                          onChange={(e) => setPaidInput(Number(e.target.value) || 0)}
                          className={`w-full h-8 px-2.5 rounded-lg text-xs font-mono-num font-bold ${inputCls}`}
                        />
                      </div>
                    )}

                    <div
                      className={`pt-2 border-t space-y-1 text-xs ${
                        isDark ? "border-white/10" : "border-slate-200"
                      }`}
                    >
                      <div className={`flex justify-between ${textSub}`}>
                        <span>Total</span>
                        <span
                          className="font-mono-num font-extrabold"
                          style={{ color: isDark ? theme.accent : theme.primary }}
                        >
                          {fmtRp(totals.total)}
                        </span>
                      </div>
                      <div className={`flex justify-between text-[11px] ${textMuted}`}>
                        <span>
                          {totals.remainingAmount > 0 ? "Sisa Tagihan" : "Kembalian"}
                        </span>
                        <span className={`font-mono-num font-bold ${textMain}`}>
                          {fmtRp(
                            totals.remainingAmount > 0
                              ? totals.remainingAmount
                              : totals.changeAmount
                          )}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleCreateInvoice}
                      className="w-full h-9 rounded-xl text-xs font-extrabold shadow-sm transition-opacity hover:opacity-92"
                      style={{ background: theme.ctaGradient, color: theme.ctaInk }}
                    >
                      Simpan & Buat Nota
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* 3. NOTA DIGITAL */}
          {activeTab === "nota" && (
            <motion.div
              key="tab-nota"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: EASE_PRO }}
              className="space-y-3"
            >
              <div
                className={`rounded-2xl shadow-md overflow-hidden border ${
                  isDark
                    ? "bg-[#0d1628]/90 border-white/[0.12]"
                    : "bg-white border-slate-200/80"
                }`}
              >
                <div
                  className="px-4 py-3.5 text-white flex items-center justify-between gap-2"
                  style={{ background: theme.headerGradient }}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-white p-1 flex items-center justify-center shrink-0 shadow-sm">
                      <img
                        src="/anvara-icon.png"
                        alt="Logo resmi ANVARALABS"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display text-sm font-extrabold leading-tight">ANVARALABS</p>
                      <p className="text-[11px] text-white/80">
                        Nota Resmi (Mode Simulasi)
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p
                      className="font-mono-num text-xs font-bold"
                      style={{ color: theme.accent }}
                    >
                      {activeInvoice.invoiceNo}
                    </p>
                    <p className="text-[10px] text-white/80">{activeInvoice.createdAt}</p>
                  </div>
                </div>

                <div className="p-4 space-y-3 text-xs">
                  <div
                    className={`flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b ${
                      isDark ? "border-white/10" : "border-slate-100"
                    }`}
                  >
                    <div>
                      <p className={`text-[10px] uppercase font-bold ${textMuted}`}>
                        Pelanggan
                      </p>
                      <p className={`font-bold ${textMain}`}>{activeInvoice.customerName}</p>
                    </div>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${statusTone(
                        activeInvoice.payStatus
                      )}`}
                    >
                      {activeInvoice.payStatus}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    {activeInvoice.items.map((item) => (
                      <div key={item.id} className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className={`font-semibold truncate ${textMain}`}>
                            {item.variantName}{" "}
                            <span className={`font-normal ${textMuted}`}>×{item.qty}</span>
                          </p>
                          <p className={`text-[11px] ${textMuted}`}>{item.serviceTitle}</p>
                        </div>
                        <span className={`font-mono-num font-bold whitespace-nowrap ${textMain}`}>
                          {fmtRp(item.price * item.qty)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div
                    className={`pt-2.5 border-t border-dashed space-y-1 ${
                      isDark ? "border-white/15" : "border-slate-200"
                    }`}
                  >
                    <div className={`flex justify-between ${textMuted}`}>
                      <span>Subtotal</span>
                      <span className="font-mono-num">
                        {fmtRp(activeInvoice.subtotal)}
                      </span>
                    </div>
                    {activeInvoice.discount > 0 && (
                      <div className="flex justify-between text-rose-400">
                        <span>Diskon</span>
                        <span className="font-mono-num">
                          - {fmtRp(activeInvoice.discount)}
                        </span>
                      </div>
                    )}
                    {activeInvoice.rushFee > 0 && (
                      <div className={`flex justify-between ${textMuted}`}>
                        <span>Biaya Kilat</span>
                        <span className="font-mono-num">
                          + {fmtRp(activeInvoice.rushFee)}
                        </span>
                      </div>
                    )}
                    <div
                      className="flex justify-between font-extrabold text-sm pt-1"
                      style={{ color: isDark ? theme.accent : theme.primary }}
                    >
                      <span>Total</span>
                      <span className="font-mono-num">{fmtRp(activeInvoice.total)}</span>
                    </div>
                    <div className={`flex justify-between text-[11px] ${textMuted}`}>
                      <span>Dibayar ({activeInvoice.payMethod})</span>
                      <span className={`font-mono-num font-bold ${textMain}`}>
                        {fmtRp(activeInvoice.paidAmount)}
                      </span>
                    </div>
                    {activeInvoice.remainingAmount > 0 && (
                      <div className="flex justify-between text-[11px] font-bold text-rose-400">
                        <span>Sisa Tagihan</span>
                        <span className="font-mono-num">
                          {fmtRp(activeInvoice.remainingAmount)}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => handleDownloadNotaPng(activeInvoice)}
                      className="flex-1 h-9 px-3 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
                      style={{ background: theme.ctaGradient, color: theme.ctaInk }}
                    >
                      <Download className="w-3.5 h-3.5" />
                      Unduh Nota PNG
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopyNota(activeInvoice)}
                      className={`flex-1 h-9 px-3 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors ${
                        isDark
                          ? "border-white/15 bg-white/[0.06] hover:bg-white/[0.12] text-white"
                          : "border-slate-300 bg-white hover:bg-slate-50 text-[#061642]"
                      }`}
                    >
                      {copiedNota ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          Tersalin
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Salin WA
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* 4. RIWAYAT TRANSAKSI */}
          {activeTab === "riwayat" && (
            <motion.div
              key="tab-riwayat"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: EASE_PRO }}
              className="space-y-3"
            >
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative flex-1 min-w-[160px]">
                  <Search className={`w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 ${textMuted}`} />
                  <input
                    type="search"
                    value={historySearch}
                    onChange={(e) => setHistorySearch(e.target.value)}
                    placeholder="Cari nama atau nomor nota..."
                    className={`w-full h-8 pl-8 pr-3 rounded-xl text-xs ${inputCls}`}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setHistory(INITIAL_HISTORY);
                    setActiveInvoice(INITIAL_HISTORY[0]);
                    showToast("Riwayat demo direset");
                  }}
                  className={`h-8 px-2.5 rounded-xl border text-[11px] font-bold inline-flex items-center gap-1 transition-colors ${
                    isDark
                      ? "bg-white/[0.06] border-white/12 text-zinc-300 hover:bg-white/[0.12]"
                      : "bg-white/80 border-slate-200 text-slate-600 hover:bg-white"
                  }`}
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(["SEMUA", "LUNAS", "DP", "BELUM BAYAR"] as const).map((st) => {
                  const active = historyStatus === st;
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setHistoryStatus(st)}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold border transition-colors ${
                        active
                          ? "text-white border-transparent"
                          : isDark
                            ? "bg-white/[0.05] text-zinc-300 border-white/10 hover:bg-white/[0.10]"
                            : "bg-white/75 text-slate-600 border-white hover:bg-white"
                      }`}
                      style={
                        active
                          ? { backgroundColor: theme.primary, borderColor: theme.primary }
                          : undefined
                      }
                    >
                      {st}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-2">
                {filteredHistory.length === 0 ? (
                  <p className={`py-6 text-center text-xs rounded-2xl ${cardCls} ${textMuted}`}>
                    Tidak ada transaksi contoh yang cocok.
                  </p>
                ) : (
                  filteredHistory.map((inv) => (
                    <div
                      key={inv.id}
                      className={`p-3 rounded-2xl flex items-center justify-between gap-2 ${cardCls}`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setActiveInvoice(inv);
                          setActiveTab("nota");
                        }}
                        className="text-left min-w-0 flex-1"
                      >
                        <div className="flex items-center gap-2 flex-wrap">
                          <span
                            className="font-mono-num text-[11px] font-bold"
                            style={{ color: isDark ? theme.accent : theme.primary }}
                          >
                            {inv.invoiceNo}
                          </span>
                          <span
                            className={`px-1.5 py-0.5 rounded-full text-[9px] font-extrabold border ${statusTone(
                              inv.payStatus
                            )}`}
                          >
                            {inv.payStatus}
                          </span>
                        </div>
                        <p className={`text-xs font-bold truncate mt-0.5 ${textMain}`}>
                          {inv.customerName}
                        </p>
                        <p className={`text-[11px] truncate ${textMuted}`}>
                          {inv.items.length} item · {inv.payMethod} · {inv.createdAt}
                        </p>
                      </button>

                      <div className="text-right shrink-0">
                        <p className={`font-mono-num text-xs font-extrabold ${textMain}`}>
                          {fmtRp(inv.total)}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveInvoice(inv);
                            setActiveTab("nota");
                          }}
                          className="text-[10px] font-bold hover:underline"
                          style={{ color: isDark ? theme.accent : theme.primary }}
                        >
                          Buka Nota
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
