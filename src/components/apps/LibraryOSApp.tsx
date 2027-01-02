import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  BookOpen,
  Check,
  CreditCard,
  Download,
  LayoutDashboard,
  Plus,
  RefreshCw,
  RotateCcw,
  ScanBarcode,
  Search,
  Users,
} from "lucide-react";
import { EASE_PRO } from "../MotionPrimitives";
import {
  SandboxAppearance,
  SandboxThemeId,
  fmtRp,
  getSandboxTheme,
} from "./KatalogKasirNotaApp";

export type LibraryTab = "ringkasan" | "katalog" | "sirkulasi" | "kartu";

export interface LibrarySnapshot {
  totalTitles: number;
  availableCopies: number;
  activeLoans: number;
  overdueCount: number;
  unpaidFine: number;
  memberCount: number;
}

interface DemoBook {
  id: string;
  code: string;
  title: string;
  author: string;
  publisher: string;
  category: "Fiksi" | "Pelajaran" | "Cerita Rakyat" | "Ensiklopedia";
  rack: string;
  stock: number;
  available: number;
  borrowCount: number;
}

interface DemoMember {
  id: string;
  nis: string;
  name: string;
  role: "Siswa" | "Guru";
  className: string;
  active: boolean;
}

interface DemoLoan {
  id: string;
  loanNo: string;
  memberId: string;
  memberName: string;
  memberClass: string;
  bookId: string;
  bookTitle: string;
  borrowDate: string;
  dueDate: string;
  status: "Dipinjam" | "Terlambat" | "Kembali";
  lateDays: number;
  fine: number;
  finePaid: boolean;
}

const INITIAL_BOOKS: DemoBook[] = [
  {
    id: "bk-1",
    code: "LIB-001",
    title: "Laskar Pelangi (Edisi Pelajar)",
    author: "Andrea Hirata",
    publisher: "Bentang Pustaka",
    category: "Fiksi",
    rack: "Rak A-01",
    stock: 6,
    available: 4,
    borrowCount: 24,
  },
  {
    id: "bk-2",
    code: "LIB-002",
    title: "Ilmu Pengetahuan Alam & Sosial Kelas 5",
    author: "Tim Pustaka Nusantara",
    publisher: "Kemdikbud",
    category: "Pelajaran",
    rack: "Rak B-02",
    stock: 12,
    available: 9,
    borrowCount: 19,
  },
  {
    id: "bk-3",
    code: "LIB-003",
    title: "Cerita Rakyat Jawa Barat Bergambar",
    author: "Suryadi Rahman",
    publisher: "Balai Pustaka",
    category: "Cerita Rakyat",
    rack: "Rak A-03",
    stock: 5,
    available: 3,
    borrowCount: 17,
  },
  {
    id: "bk-4",
    code: "LIB-004",
    title: "Ensiklopedia Sains & Antariksa Anak",
    author: "Rina Wulandari",
    publisher: "Erlangga Kids",
    category: "Ensiklopedia",
    rack: "Rak C-01",
    stock: 4,
    available: 3,
    borrowCount: 14,
  },
  {
    id: "bk-5",
    code: "LIB-005",
    title: "Petualangan Si Kancil & Sahabat",
    author: "Dedi Kurniawan",
    publisher: "Balai Pustaka",
    category: "Cerita Rakyat",
    rack: "Rak A-03",
    stock: 8,
    available: 7,
    borrowCount: 21,
  },
];

const DEMO_MEMBERS: DemoMember[] = [
  { id: "m-1", nis: "2027-0101", name: "Nabila Putri (Contoh)", role: "Siswa", className: "Kelas 5A", active: true },
  { id: "m-2", nis: "2027-0102", name: "Rizky Ramadhan (Contoh)", role: "Siswa", className: "Kelas 6B", active: true },
  { id: "m-3", nis: "2027-0103", name: "Aulia Zahra (Contoh)", role: "Siswa", className: "Kelas 4A", active: true },
  { id: "m-4", nis: "2027-0104", name: "Bima Pratama (Contoh)", role: "Siswa", className: "Kelas 3C", active: true },
  { id: "m-5", nis: "G-001", name: "Ibu Sri Wahyuni (Contoh)", role: "Guru", className: "Wali Kelas 5", active: true },
];

const INITIAL_LOANS: DemoLoan[] = [
  {
    id: "ln-1",
    loanNo: "PJM-0201",
    memberId: "m-1",
    memberName: "Nabila Putri (Contoh)",
    memberClass: "Kelas 5A",
    bookId: "bk-1",
    bookTitle: "Laskar Pelangi (Edisi Pelajar)",
    borrowDate: "28 Des 2026",
    dueDate: "04 Jan 2027",
    status: "Dipinjam",
    lateDays: 0,
    fine: 0,
    finePaid: true,
  },
  {
    id: "ln-2",
    loanNo: "PJM-0202",
    memberId: "m-2",
    memberName: "Rizky Ramadhan (Contoh)",
    memberClass: "Kelas 6B",
    bookId: "bk-3",
    bookTitle: "Cerita Rakyat Jawa Barat Bergambar",
    borrowDate: "24 Des 2026",
    dueDate: "31 Des 2026",
    status: "Terlambat",
    lateDays: 2,
    fine: 2_000,
    finePaid: false,
  },
  {
    id: "ln-3",
    loanNo: "PJM-0203",
    memberId: "m-3",
    memberName: "Aulia Zahra (Contoh)",
    memberClass: "Kelas 4A",
    bookId: "bk-4",
    bookTitle: "Ensiklopedia Sains & Antariksa Anak",
    borrowDate: "22 Des 2026",
    dueDate: "29 Des 2026",
    status: "Kembali",
    lateDays: 0,
    fine: 0,
    finePaid: true,
  },
];

const CARD_COLOR_PRESETS = [
  { id: "crimson", label: "Merah Sekolah", bg: "linear-gradient(135deg, #7f1d1d 0%, #b92335 60%, #e11d48 100%)", accent: "#fde047" },
  { id: "sky", label: "Biru Langit", bg: "linear-gradient(135deg, #0c4a6e 0%, #0284c7 62%, #00b8ff 100%)", accent: "#a5f3fc" },
  { id: "green", label: "Hijau Pustaka", bg: "linear-gradient(135deg, #064e3b 0%, #059669 62%, #10b981 100%)", accent: "#a7f3d0" },
  { id: "slate", label: "Navy Elegan", bg: "linear-gradient(135deg, #061642 0%, #1e3a8a 62%, #3b82f6 100%)", accent: "#fde047" },
] as const;

function FakeBarcode({ code, dark = false }: { code: string; dark?: boolean }) {
  // Deterministic crisp SVG barcode lines from text code
  const bars = useMemo(() => {
    const out: number[] = [];
    for (let i = 0; i < 34; i++) {
      const charCode = code.charCodeAt(i % code.length);
      out.push(((charCode * (i + 3)) % 3) + 1);
    }
    return out;
  }, [code]);

  let x = 0;
  return (
    <div className="inline-flex flex-col items-center">
      <svg
        width="136"
        height="34"
        viewBox="0 0 136 34"
        aria-label={`Barcode ${code}`}
        className="block"
      >
        {bars.map((w, idx) => {
          const width = w === 3 ? 3 : w === 2 ? 2 : 1;
          const pos = x;
          x += width + (idx % 2 === 0 ? 1.5 : 2);
          if (pos > 134) return null;
          return (
            <rect
              key={idx}
              x={pos}
              y={0}
              width={width}
              height={32}
              rx={0.5}
              fill={dark ? "#ffffff" : "#0f172a"}
            />
          );
        })}
      </svg>
      <span
        className={`font-mono-num text-[9px] tracking-[0.2em] mt-0.5 font-semibold ${
          dark ? "text-white/80" : "text-slate-700"
        }`}
      >
        {code}
      </span>
    </div>
  );
}

interface LibraryOSAppProps {
  compact?: boolean;
  appearance?: SandboxAppearance;
  themeId?: SandboxThemeId;
  activeTab?: LibraryTab;
  onTabChange?: (tab: LibraryTab) => void;
  onSnapshotChange?: (snapshot: LibrarySnapshot) => void;
}

export function LibraryOSApp({
  compact = false,
  appearance = "dark",
  themeId = "rose",
  activeTab: controlledTab,
  onTabChange,
  onSnapshotChange,
}: LibraryOSAppProps) {
  const [innerTab, setInnerTab] = useState<LibraryTab>("ringkasan");
  const activeTab = controlledTab ?? innerTab;
  const setActiveTab = (tab: LibraryTab) => {
    setInnerTab(tab);
    onTabChange?.(tab);
  };

  const isDark = appearance === "dark";
  const theme = getSandboxTheme(themeId);

  const [books, setBooks] = useState<DemoBook[]>(INITIAL_BOOKS);
  const [loans, setLoans] = useState<DemoLoan[]>(INITIAL_LOANS);
  const [toast, setToast] = useState("");

  // Catalog search & add form
  const [bookSearch, setBookSearch] = useState("");
  const [catFilter, setCatFilter] = useState<"Semua" | DemoBook["category"]>("Semua");
  const [showAddBook, setShowAddBook] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newAuthor, setNewAuthor] = useState("");
  const [newRack, setNewRack] = useState("Rak D-01");
  const [newStock, setNewStock] = useState(5);

  // Circulation form
  const [selectedMemberId, setSelectedMemberId] = useState(DEMO_MEMBERS[0].id);
  const [selectedBookId, setSelectedBookId] = useState(INITIAL_BOOKS[1].id);

  // ID-1 Duplex Card state
  const [cardMemberId, setCardMemberId] = useState(DEMO_MEMBERS[0].id);
  const [cardColorId, setCardColorId] = useState<(typeof CARD_COLOR_PRESETS)[number]["id"]>("crimson");
  const [cardSide, setCardSide] = useState<"depan" | "belakang">("depan");

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((prev) => (prev === msg ? "" : prev)), 2200);
  };

  const stats = useMemo<LibrarySnapshot>(() => {
    const availableCopies = books.reduce((s, b) => s + b.available, 0);
    const activeLoans = loans.filter((l) => l.status !== "Kembali").length;
    const overdueCount = loans.filter((l) => l.status === "Terlambat").length;
    const unpaidFine = loans
      .filter((l) => !l.finePaid)
      .reduce((s, l) => s + l.fine, 0);
    return {
      totalTitles: books.length,
      availableCopies,
      activeLoans,
      overdueCount,
      unpaidFine,
      memberCount: DEMO_MEMBERS.length,
    };
  }, [books, loans]);

  useEffect(() => {
    onSnapshotChange?.(stats);
  }, [stats, onSnapshotChange]);

  const filteredBooks = useMemo(() => {
    const q = bookSearch.trim().toLowerCase();
    return books.filter((b) => {
      const okCat = catFilter === "Semua" || b.category === catFilter;
      const okQ =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.rack.toLowerCase().includes(q) ||
        b.code.toLowerCase().includes(q);
      return okCat && okQ;
    });
  }, [books, bookSearch, catFilter]);

  const popularBooks = useMemo(
    () => [...books].sort((a, b) => b.borrowCount - a.borrowCount).slice(0, 3),
    [books]
  );

  const selectedCardMember =
    DEMO_MEMBERS.find((m) => m.id === cardMemberId) || DEMO_MEMBERS[0];
  const cardPreset =
    CARD_COLOR_PRESETS.find((c) => c.id === cardColorId) || CARD_COLOR_PRESETS[0];

  const handleAddBook = () => {
    if (!newTitle.trim()) {
      showToast("Judul buku wajib diisi.");
      return;
    }
    const nextCode = `LIB-00${books.length + 1}`;
    const stockNum = Math.max(1, Number(newStock) || 1);
    const created: DemoBook = {
      id: `bk-${Date.now()}`,
      code: nextCode,
      title: newTitle.trim(),
      author: newAuthor.trim() || "Penulis Contoh",
      publisher: "Pustaka Sekolah",
      category: "Pelajaran",
      rack: newRack.trim() || "Rak D-01",
      stock: stockNum,
      available: stockNum,
      borrowCount: 0,
    };
    setBooks((prev) => [created, ...prev]);
    setNewTitle("");
    setNewAuthor("");
    setNewStock(5);
    setShowAddBook(false);
    showToast(`Buku "${created.title}" ditambahkan`);
  };

  const handleBorrowBook = (overrideBookId?: string) => {
    const member = DEMO_MEMBERS.find((m) => m.id === selectedMemberId) || DEMO_MEMBERS[0];
    const book = books.find((b) => b.id === (overrideBookId || selectedBookId));
    if (!book) return;
    if (book.available <= 0) {
      showToast("Stok buku habis. Pilih judul lain.");
      return;
    }
    const seq = 204 + loans.length;
    const newLoan: DemoLoan = {
      id: `ln-${Date.now()}`,
      loanNo: `PJM-0${seq}`,
      memberId: member.id,
      memberName: member.name,
      memberClass: member.className,
      bookId: book.id,
      bookTitle: book.title,
      borrowDate: "Hari ini",
      dueDate: "+7 hari",
      status: "Dipinjam",
      lateDays: 0,
      fine: 0,
      finePaid: true,
    };
    setLoans((prev) => [newLoan, ...prev]);
    setBooks((prev) =>
      prev.map((b) =>
        b.id === book.id
          ? { ...b, available: Math.max(0, b.available - 1), borrowCount: b.borrowCount + 1 }
          : b
      )
    );
    showToast(`${book.title} dipinjamkan ke ${member.name.replace(" (Contoh)", "")}`);
  };

  const handleReturnLoan = (loanId: string) => {
    const target = loans.find((l) => l.id === loanId);
    if (!target || target.status === "Kembali") return;
    setLoans((prev) =>
      prev.map((l) =>
        l.id === loanId ? { ...l, status: "Kembali", finePaid: true } : l
      )
    );
    setBooks((prev) =>
      prev.map((b) =>
        b.id === target.bookId
          ? { ...b, available: Math.min(b.stock, b.available + 1) }
          : b
      )
    );
    showToast(`Pengembalian ${target.loanNo} tercatat & stok kembali`);
  };

  const handleExtendLoan = (loanId: string) => {
    setLoans((prev) =>
      prev.map((l) =>
        l.id === loanId && l.status === "Dipinjam"
          ? { ...l, dueDate: "+14 hari (Diperpanjang)" }
          : l
      )
    );
    showToast("Masa pinjam diperpanjang 7 hari");
  };

  const handleDownloadCardPng = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 680;
    canvas.height = 420;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const grad = ctx.createLinearGradient(0, 0, 680, 420);
    if (cardColorId === "crimson") {
      grad.addColorStop(0, "#7f1d1d");
      grad.addColorStop(1, "#e11d48");
    } else if (cardColorId === "sky") {
      grad.addColorStop(0, "#0c4a6e");
      grad.addColorStop(1, "#00b8ff");
    } else if (cardColorId === "green") {
      grad.addColorStop(0, "#064e3b");
      grad.addColorStop(1, "#10b981");
    } else {
      grad.addColorStop(0, "#061642");
      grad.addColorStop(1, "#3b82f6");
    }

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(24, 24, 632, 372, 28);
    ctx.fill();

    ctx.fillStyle = "rgba(255,255,255,0.14)";
    ctx.fillRect(24, 118, 632, 2);

    ctx.fillStyle = "#fde047";
    ctx.font = "bold 16px sans-serif";
    ctx.fillText("KARTU PERPUSTAKAAN DIGITAL (ID-1 SIMULASI)", 58, 68);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 24px sans-serif";
    ctx.fillText("SDN CIPANAS 1 · CIANJUR", 58, 100);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 28px sans-serif";
    ctx.fillText(selectedCardMember.name, 58, 190);
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.font = "18px sans-serif";
    ctx.fillText(`${selectedCardMember.role}  ·  ${selectedCardMember.className}`, 58, 224);
    ctx.font = "bold 18px monospace";
    ctx.fillText(`ID Anggota: ${selectedCardMember.nis}`, 58, 260);

    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.roundRect(58, 294, 220, 68, 12);
    ctx.fill();
    ctx.fillStyle = "#0f172a";
    let bx = 76;
    for (let i = 0; i < 32; i++) {
      const w = ((selectedCardMember.nis.charCodeAt(i % selectedCardMember.nis.length) + i) % 3) + 1;
      ctx.fillRect(bx, 306, w, 34);
      bx += w + 2.5;
    }
    ctx.font = "bold 11px monospace";
    ctx.fillText(selectedCardMember.nis, 78, 355);

    ctx.textAlign = "right";
    ctx.fillStyle = "rgba(255,255,255,0.75)";
    ctx.font = "13px sans-serif";
    ctx.fillText("LibraryOS — Contoh Kartu", 622, 362);

    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = `kartu-id1-${selectedCardMember.nis}.png`;
    a.click();
    showToast("Kartu ID-1 contoh (.PNG) diunduh");
  };

  // Surface Tokens
  const textMain = isDark ? "text-white" : "text-slate-900";
  const textMuted = isDark ? "text-zinc-400" : "text-slate-500";
  const cardCls = isDark
    ? "bg-white/[0.05] backdrop-blur-md border border-white/[0.10]"
    : "bg-white/90 border border-slate-200/80 shadow-sm";
  const subCardCls = isDark
    ? "bg-[#0a101d]/75 border border-white/[0.08]"
    : "bg-slate-50 border border-slate-200/70";
  const inputCls = isDark
    ? "bg-[#080d17] border border-white/[0.14] text-white placeholder:text-zinc-500 focus:outline-none"
    : "bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none";

  const rootBg = isDark
    ? "linear-gradient(155deg, #0b111c 0%, #111827 55%, #0c111b 100%)"
    : "linear-gradient(155deg, #f8fafc 0%, #f1f5f9 55%, #fef2f2 100%)";

  const navItems: { id: LibraryTab; label: string; Icon: typeof LayoutDashboard; badge?: number }[] = [
    { id: "ringkasan", label: "Ringkasan", Icon: LayoutDashboard },
    { id: "katalog", label: "Katalog", Icon: BookOpen, badge: books.length },
    { id: "sirkulasi", label: "Sirkulasi", Icon: ScanBarcode, badge: stats.activeLoans },
    { id: "kartu", label: "Kartu ID-1", Icon: CreditCard },
  ];

  const statusTone = (st: DemoLoan["status"]) => {
    if (isDark) {
      if (st === "Kembali") return "bg-emerald-500/15 text-emerald-300 border-emerald-400/30";
      if (st === "Terlambat") return "bg-rose-500/15 text-rose-300 border-rose-400/30";
      return "bg-sky-500/15 text-sky-300 border-sky-400/30";
    }
    if (st === "Kembali") return "bg-emerald-100 text-emerald-800 border-emerald-200";
    if (st === "Terlambat") return "bg-rose-100 text-rose-800 border-rose-200";
    return "bg-sky-100 text-sky-800 border-sky-200";
  };

  return (
    <div
      className={`relative w-full overflow-hidden transition-colors duration-300 ${textMain} ${
        compact ? "min-h-[560px]" : "min-h-[545px]"
      }`}
      style={{ background: rootBg }}
    >
      {/* Dynamic Ambient Orbs */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-20 -right-16 w-64 h-64 rounded-full blur-3xl ${
          isDark ? "opacity-25" : "opacity-35"
        }`}
        style={{ background: `radial-gradient(circle, ${theme.orbA} 0%, transparent 72%)` }}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-24 -left-16 w-72 h-72 rounded-full blur-3xl ${
          isDark ? "opacity-20" : "opacity-28"
        }`}
        style={{ background: `radial-gradient(circle, ${theme.orbB} 0%, transparent 72%)` }}
      />

      {/* Top School App Header */}
      <div
        className={`relative z-10 px-4 py-3 backdrop-blur-xl border-b flex items-center justify-between gap-3 ${
          isDark ? "bg-[#090f1b]/82 border-white/[0.08]" : "bg-white/85 border-slate-200/80"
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
              LibraryOS — SDN Cipanas 1
            </p>
            <p className={`text-[11px] truncate ${textMuted}`}>
              Jl. Raya Cipanas No. 1, Cianjur · Perpustakaan Digital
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
          Data Contoh
        </span>
      </div>

      {/* Navigation Tabs */}
      <div className="relative z-10 px-3 pt-3">
        <div
          className={`grid grid-cols-4 gap-1 p-1 rounded-2xl border ${
            isDark ? "bg-white/[0.05] border-white/[0.10]" : "bg-white/80 border-slate-200/80"
          }`}
        >
          {navItems.map(({ id, label, Icon, badge }) => {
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
                      : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={compact ? "lib-tab-mobile" : "lib-tab-desktop"}
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-xl shadow-sm"
                    style={{ background: theme.headerGradient }}
                    aria-hidden="true"
                  />
                )}
                <Icon className="relative z-10 w-3.5 h-3.5 shrink-0" />
                <span className="relative z-10 truncate">{label}</span>
                {badge !== undefined && !compact && (
                  <span
                    className="relative z-10 hidden sm:inline-flex min-w-[16px] h-4 px-1 rounded-full text-[10px] font-mono-num items-center justify-center font-bold"
                    style={
                      active
                        ? { backgroundColor: theme.accent, color: theme.ctaInk }
                        : {
                            backgroundColor: theme.chipBg,
                            color: isDark ? theme.chipTextDark : theme.chipTextLight,
                          }
                    }
                  >
                    {badge}
                  </span>
                )}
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
              key="lib-ringkasan"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: EASE_PRO }}
              className="space-y-3"
            >
              <div className={`grid gap-2.5 ${compact ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-4"}`}>
                {[
                  { label: "Katalog Judul", value: `${stats.totalTitles}`, sub: `${stats.availableCopies} eks. tersedia` },
                  { label: "Anggota Aktif", value: `${stats.memberCount}`, sub: "Siswa & guru" },
                  { label: "Sedang Dipinjam", value: `${stats.activeLoans}`, sub: `${stats.overdueCount} terlambat` },
                  { label: "Denda Belum Lunas", value: fmtRp(stats.unpaidFine), sub: "Rp 1.000 / hari" },
                ].map((kpi) => (
                  <div key={kpi.label} className={`p-3 rounded-2xl ${cardCls}`}>
                    <p className={`text-[10px] font-bold uppercase tracking-wider ${textMuted}`}>
                      {kpi.label}
                    </p>
                    <p
                      className="font-mono-num text-base sm:text-lg font-extrabold mt-1"
                      style={{ color: isDark ? theme.accent : theme.primary }}
                    >
                      {kpi.value}
                    </p>
                    <p className={`text-[10px] mt-0.5 ${textMuted}`}>{kpi.sub}</p>
                  </div>
                ))}
              </div>

              <div className={`grid gap-3 ${compact ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-12"}`}>
                {/* Recent Loans */}
                <div className={`p-3.5 rounded-2xl ${cardCls} ${compact ? "" : "lg:col-span-7"}`}>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <h4 className={`font-display text-xs font-extrabold ${textMain}`}>
                      Sirkulasi Terbaru
                    </h4>
                    <button
                      type="button"
                      onClick={() => setActiveTab("sirkulasi")}
                      className="text-[10px] font-bold hover:underline"
                      style={{ color: isDark ? theme.accent : theme.primary }}
                    >
                      Kelola →
                    </button>
                  </div>
                  <div className="space-y-2">
                    {loans.slice(0, 4).map((ln) => (
                      <div
                        key={ln.id}
                        className={`p-2.5 rounded-xl flex items-center justify-between gap-2 ${subCardCls}`}
                      >
                        <div className="min-w-0">
                          <p className={`text-xs font-bold truncate ${textMain}`}>
                            {ln.bookTitle}
                          </p>
                          <p className={`text-[10px] truncate ${textMuted}`}>
                            {ln.memberName.replace(" (Contoh)", "")} · {ln.memberClass} · {ln.loanNo}
                          </p>
                        </div>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold border whitespace-nowrap shrink-0 ${statusTone(
                            ln.status
                          )}`}
                        >
                          {ln.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Popular Books */}
                <div className={`p-3.5 rounded-2xl ${cardCls} ${compact ? "" : "lg:col-span-5"}`}>
                  <h4 className={`font-display text-xs font-extrabold mb-2.5 ${textMain}`}>
                    Buku Populer Siswa
                  </h4>
                  <div className="space-y-2.5">
                    {popularBooks.map((b, i) => {
                      const pct = Math.min(100, Math.round((b.borrowCount / 26) * 100));
                      return (
                        <div key={b.id} className="space-y-1">
                          <div className="flex items-center justify-between gap-2 text-[11px]">
                            <span className={`font-bold truncate ${textMain}`}>
                              {i + 1}. {b.title}
                            </span>
                            <span className={`font-mono-num shrink-0 ${textMuted}`}>
                              {b.borrowCount}×
                            </span>
                          </div>
                          <div
                            className={`h-1.5 rounded-full overflow-hidden ${
                              isDark ? "bg-white/10" : "bg-slate-200"
                            }`}
                          >
                            <div
                              className="h-full rounded-full transition-all duration-300"
                              style={{ width: `${pct}%`, background: theme.ctaGradient }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* 2. KATALOG BUKU */}
          {activeTab === "katalog" && (
            <motion.div
              key="lib-katalog"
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
                    value={bookSearch}
                    onChange={(e) => setBookSearch(e.target.value)}
                    placeholder="Cari judul, penulis, ID, atau rak..."
                    className={`w-full h-8 pl-8 pr-3 rounded-xl text-xs ${inputCls}`}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setShowAddBook((p) => !p)}
                  className="h-8 px-3 rounded-xl text-[11px] font-extrabold inline-flex items-center gap-1 shrink-0"
                  style={{ background: theme.ctaGradient, color: theme.ctaInk }}
                >
                  <Plus className="w-3.5 h-3.5" />
                  Tambah Buku
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(["Semua", "Fiksi", "Pelajaran", "Cerita Rakyat", "Ensiklopedia"] as const).map(
                  (c) => {
                    const active = catFilter === c;
                    return (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setCatFilter(c)}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold border transition-colors ${
                          active
                            ? "text-white border-transparent"
                            : isDark
                              ? "bg-white/[0.05] text-zinc-300 border-white/10"
                              : "bg-white text-slate-600 border-slate-200"
                        }`}
                        style={
                          active
                            ? { backgroundColor: theme.primary, borderColor: theme.primary }
                            : undefined
                        }
                      >
                        {c}
                      </button>
                    );
                  }
                )}
              </div>

              {showAddBook && (
                <div className={`p-3 rounded-2xl space-y-2 ${cardCls}`}>
                  <p className={`text-[11px] font-bold ${textMain}`}>
                    Daftarkan Buku Baru (Simulasi)
                  </p>
                  <div className={`grid gap-2 ${compact ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-12"}`}>
                    <input
                      type="text"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder="Judul Buku"
                      className={`h-8 px-2.5 rounded-lg text-xs ${inputCls} ${compact ? "" : "sm:col-span-4"}`}
                    />
                    <input
                      type="text"
                      value={newAuthor}
                      onChange={(e) => setNewAuthor(e.target.value)}
                      placeholder="Penulis"
                      className={`h-8 px-2.5 rounded-lg text-xs ${inputCls} ${compact ? "" : "sm:col-span-3"}`}
                    />
                    <input
                      type="text"
                      value={newRack}
                      onChange={(e) => setNewRack(e.target.value)}
                      placeholder="Rak"
                      className={`h-8 px-2.5 rounded-lg text-xs ${inputCls} ${compact ? "" : "sm:col-span-2"}`}
                    />
                    <input
                      type="number"
                      min={1}
                      value={newStock}
                      onChange={(e) => setNewStock(Number(e.target.value) || 1)}
                      className={`h-8 px-2 rounded-lg text-xs font-mono-num font-bold ${inputCls} ${compact ? "" : "sm:col-span-1"}`}
                    />
                    <button
                      type="button"
                      onClick={handleAddBook}
                      className={`h-8 px-3 rounded-lg text-xs font-extrabold ${compact ? "" : "sm:col-span-2"}`}
                      style={{ background: theme.ctaGradient, color: theme.ctaInk }}
                    >
                      Simpan
                    </button>
                  </div>
                </div>
              )}

              <div className="space-y-2">
                {filteredBooks.map((b) => (
                  <div
                    key={b.id}
                    className={`p-3 rounded-2xl flex items-center justify-between gap-3 ${cardCls}`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className="font-mono-num text-[10px] font-bold"
                          style={{ color: isDark ? theme.accent : theme.primary }}
                        >
                          {b.code}
                        </span>
                        <span className={`text-[10px] font-semibold ${textMuted}`}>
                          {b.rack} · {b.category}
                        </span>
                      </div>
                      <p className={`text-xs font-extrabold truncate mt-0.5 ${textMain}`}>
                        {b.title}
                      </p>
                      <p className={`text-[11px] truncate ${textMuted}`}>
                        {b.author} · {b.publisher}
                      </p>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <div className="text-right">
                        <p className={`font-mono-num text-xs font-extrabold ${textMain}`}>
                          {b.available}/{b.stock}
                        </p>
                        <p className={`text-[9px] uppercase font-bold ${textMuted}`}>
                          Tersedia
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={b.available <= 0}
                        onClick={() => {
                          setSelectedBookId(b.id);
                          handleBorrowBook(b.id);
                        }}
                        className="h-8 px-2.5 rounded-lg text-[11px] font-extrabold whitespace-nowrap disabled:opacity-40"
                        style={{ background: theme.ctaGradient, color: theme.ctaInk }}
                      >
                        Pinjam
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* 3. SIRKULASI */}
          {activeTab === "sirkulasi" && (
            <motion.div
              key="lib-sirkulasi"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: EASE_PRO }}
              className="space-y-3"
            >
              {/* Quick Borrow Form */}
              <div className={`p-3.5 rounded-2xl space-y-2.5 ${cardCls}`}>
                <div className="flex items-center justify-between gap-2">
                  <p className={`text-xs font-extrabold ${textMain}`}>
                    Catat Peminjaman Baru (Scan / Pilih)
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setBooks(INITIAL_BOOKS);
                      setLoans(INITIAL_LOANS);
                      showToast("Data sirkulasi direset");
                    }}
                    className={`text-[10px] font-bold inline-flex items-center gap-1 ${textMuted} hover:underline`}
                  >
                    <RotateCcw className="w-3 h-3" /> Reset
                  </button>
                </div>
                <div className={`grid gap-2 ${compact ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-12"}`}>
                  <select
                    value={selectedMemberId}
                    onChange={(e) => setSelectedMemberId(e.target.value)}
                    aria-label="Pilih anggota"
                    className={`h-9 px-2.5 rounded-xl text-xs font-semibold ${inputCls} ${
                      compact ? "" : "sm:col-span-5"
                    }`}
                  >
                    {DEMO_MEMBERS.map((m) => (
                      <option key={m.id} value={m.id} className="bg-slate-900 text-white">
                        {m.name} — {m.className}
                      </option>
                    ))}
                  </select>
                  <select
                    value={selectedBookId}
                    onChange={(e) => setSelectedBookId(e.target.value)}
                    aria-label="Pilih buku"
                    className={`h-9 px-2.5 rounded-xl text-xs font-semibold ${inputCls} ${
                      compact ? "" : "sm:col-span-4"
                    }`}
                  >
                    {books.map((b) => (
                      <option key={b.id} value={b.id} className="bg-slate-900 text-white">
                        {b.title} (Sisa {b.available})
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => handleBorrowBook()}
                    className={`h-9 px-3 rounded-xl text-xs font-extrabold ${compact ? "" : "sm:col-span-3"}`}
                    style={{ background: theme.ctaGradient, color: theme.ctaInk }}
                  >
                    Catat Pinjam
                  </button>
                </div>
              </div>

              {/* Active Loans List */}
              <div className="space-y-2">
                {loans.map((ln) => (
                  <div key={ln.id} className={`p-3 rounded-2xl space-y-2 ${cardCls}`}>
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span
                            className="font-mono-num text-[10px] font-bold"
                            style={{ color: isDark ? theme.accent : theme.primary }}
                          >
                            {ln.loanNo}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold border ${statusTone(
                              ln.status
                            )}`}
                          >
                            {ln.status}
                          </span>
                        </div>
                        <p className={`text-xs font-extrabold mt-0.5 truncate ${textMain}`}>
                          {ln.bookTitle}
                        </p>
                        <p className={`text-[11px] ${textMuted}`}>
                          {ln.memberName} · Jatuh tempo: {ln.dueDate}
                        </p>
                      </div>

                      {ln.fine > 0 && !ln.finePaid && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-rose-400 whitespace-nowrap">
                          <AlertCircle className="w-3 h-3" />
                          {fmtRp(ln.fine)}
                        </span>
                      )}
                    </div>

                    {ln.status !== "Kembali" && (
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => handleReturnLoan(ln.id)}
                          className="h-7 px-3 rounded-lg text-[10px] font-extrabold"
                          style={{ background: theme.ctaGradient, color: theme.ctaInk }}
                        >
                          Kembalikan{ln.fine > 0 && !ln.finePaid ? " & Lunasi Denda" : ""}
                        </button>
                        {ln.status === "Dipinjam" && (
                          <button
                            type="button"
                            onClick={() => handleExtendLoan(ln.id)}
                            className={`h-7 px-3 rounded-lg text-[10px] font-bold border ${
                              isDark
                                ? "bg-white/[0.06] border-white/15 text-zinc-200 hover:bg-white/[0.12]"
                                : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                            }`}
                          >
                            Perpanjang +7 Hari
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* 4. KARTU ID-1 DUPLEX */}
          {activeTab === "kartu" && (
            <motion.div
              key="lib-kartu"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: EASE_PRO }}
              className="space-y-3"
            >
              <div className={`p-3 rounded-2xl flex flex-wrap items-center justify-between gap-2 ${cardCls}`}>
                <div className="flex items-center gap-2 min-w-0">
                  <Users className={`w-4 h-4 shrink-0 ${textMuted}`} />
                  <select
                    value={cardMemberId}
                    onChange={(e) => setCardMemberId(e.target.value)}
                    aria-label="Pilih anggota untuk kartu"
                    className={`h-8 px-2.5 rounded-lg text-xs font-semibold ${inputCls}`}
                  >
                    {DEMO_MEMBERS.map((m) => (
                      <option key={m.id} value={m.id} className="bg-slate-900 text-white">
                        {m.name} ({m.className})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-2">
                  {CARD_COLOR_PRESETS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      title={c.label}
                      aria-label={`Warna kartu ${c.label}`}
                      onClick={() => setCardColorId(c.id)}
                      className={`w-5 h-5 rounded-full transition-transform hover:scale-110 ${
                        cardColorId === c.id ? "ring-2 ring-white ring-offset-1 ring-offset-slate-900" : "opacity-80"
                      }`}
                      style={{ background: c.bg }}
                    />
                  ))}
                </div>
              </div>

              {/* ID-1 Card Preview (Duplex Front / Back) */}
              <div className="max-w-[420px] mx-auto space-y-2.5">
                <motion.div
                  key={cardSide}
                  initial={{ opacity: 0, rotateY: 16, scale: 0.98 }}
                  animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                  transition={{ duration: 0.28, ease: EASE_PRO }}
                  className="rounded-2xl p-4 sm:p-5 text-white shadow-[0_18px_46px_rgba(0,0,0,0.42)] border border-white/20 min-h-[214px] flex flex-col justify-between"
                  style={{ background: cardPreset.bg }}
                >
                  {cardSide === "depan" ? (
                    <>
                      <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-white/20">
                        <div>
                          <p
                            className="text-[9px] font-extrabold uppercase tracking-[0.16em]"
                            style={{ color: cardPreset.accent }}
                          >
                            Kartu Anggota Perpustakaan · ID-1
                          </p>
                          <p className="font-display text-sm sm:text-base font-extrabold leading-tight">
                            SDN CIPANAS 1 · CIANJUR
                          </p>
                        </div>
                        <span className="text-[10px] font-bold bg-white/15 px-2 py-0.5 rounded-full">
                          {selectedCardMember.role}
                        </span>
                      </div>

                      <div className="my-2">
                        <p className="font-display text-base sm:text-lg font-extrabold leading-tight">
                          {selectedCardMember.name}
                        </p>
                        <p className="text-xs text-white/85 mt-0.5">
                          {selectedCardMember.className} · ID: {selectedCardMember.nis}
                        </p>
                      </div>

                      <div className="flex items-end justify-between gap-2">
                        <div className="bg-white rounded-lg px-2.5 py-1.5">
                          <FakeBarcode code={selectedCardMember.nis} />
                        </div>
                        <span className="text-[10px] text-white/80 font-mono-num">
                          Aktif 2027
                        </span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div>
                        <p
                          className="text-[9px] font-extrabold uppercase tracking-[0.16em]"
                          style={{ color: cardPreset.accent }}
                        >
                          Tampak Belakang · Tata Tertib
                        </p>
                        <p className="font-display text-sm font-extrabold mt-0.5">
                          Perpustakaan SDN Cipanas 1
                        </p>
                      </div>
                      <ul className="space-y-1 text-[11px] text-white/90 list-disc pl-4 leading-snug">
                        <li>Wajib dibawa saat meminjam atau mengembalikan buku.</li>
                        <li>Batas peminjaman maksimal 7 hari (bisa diperpanjang 1×).</li>
                        <li>Keterlambatan dikenakan denda edukasi Rp 1.000/hari.</li>
                        <li>Kartu tiruan mode sandbox — bukan identitas asli.</li>
                      </ul>
                      <p className="text-[10px] text-white/75 border-t border-white/20 pt-2">
                        Jl. Raya Cipanas No. 1, Cianjur, Jawa Barat
                      </p>
                    </>
                  )}
                </motion.div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setCardSide((s) => (s === "depan" ? "belakang" : "depan"))}
                    className={`flex-1 h-9 px-3 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 ${
                      isDark
                        ? "bg-white/[0.06] border-white/15 text-white hover:bg-white/[0.12]"
                        : "bg-white border-slate-300 text-slate-800 hover:bg-slate-50"
                    }`}
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Balik ({cardSide === "depan" ? "Belakang" : "Depan"})
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadCardPng}
                    className="flex-1 h-9 px-3 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-1.5"
                    style={{ background: theme.ctaGradient, color: theme.ctaInk }}
                  >
                    <Download className="w-3.5 h-3.5" />
                    Unduh Kartu PNG
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
