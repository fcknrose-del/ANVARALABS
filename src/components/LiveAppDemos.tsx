import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  FileText,
  MapPin,
  Minus,
  Navigation,
  Package,
  Plus,
  Receipt,
  RotateCcw,
  ShoppingCart,
  Sparkles,
  Wallet,
} from "lucide-react";
import { formatRupiah } from "../data/studioData";
import { EASE_PRO } from "./MotionPrimitives";

/* ============================================================================
 * 1. ANVARALABS POS (KASIR WEB)
 * ========================================================================== */

export interface PosProduct {
  id: string;
  name: string;
  category: string;
  price: number;
}

export const POS_PRODUCTS: PosProduct[] = [
  { id: "kopi", name: "Kopi Susu Aren", category: "Minuman", price: 18_000 },
  { id: "roti", name: "Roti Bakar Keju", category: "Makanan", price: 22_000 },
  { id: "teh", name: "Teh Tarik Dingin", category: "Minuman", price: 15_000 },
  { id: "bento", name: "Nasi Bento Ayam", category: "Makanan", price: 28_000 },
  { id: "mineral", name: "Air Mineral 600ml", category: "Minuman", price: 5_000 },
  { id: "snack", name: "Paket Snack Box", category: "Paket", price: 35_000 },
];

export interface PosState {
  cart: Record<string, number>;
  paymentMethod: "Tunai" | "QRIS";
  cashPaid: number;
  receiptNo: string | null;
  lastPaidTotal: number;
  lastChange: number;
  onAdd: (id: string) => void;
  onDec: (id: string) => void;
  onSetPaymentMethod: (method: "Tunai" | "QRIS") => void;
  onSetCashPaid: (val: number) => void;
  onCheckout: () => void;
  onReset: () => void;
}

export function PosDesktopDemo({
  state,
  accentHex,
  accentInk,
}: {
  state: PosState;
  accentHex: string;
  accentInk: string;
}) {
  const entries = POS_PRODUCTS.filter((p) => (state.cart[p.id] || 0) > 0);
  const subtotal = entries.reduce(
    (sum, item) => sum + item.price * (state.cart[item.id] || 0),
    0
  );
  const effectiveCash =
    state.paymentMethod === "QRIS" ? subtotal : state.cashPaid;
  const canPay =
    subtotal > 0 &&
    (state.paymentMethod === "QRIS" || effectiveCash >= subtotal);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-zinc-400">
          Klik menu produk di bawah untuk memasukkan ke keranjang kasir:
        </p>
        <button
          type="button"
          onClick={state.onReset}
          className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors whitespace-nowrap"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Kasir
        </button>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {POS_PRODUCTS.map((item) => {
          const qty = state.cart[item.id] || 0;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => state.onAdd(item.id)}
              className={`text-left p-3 rounded-xl border transition-all duration-150 active:scale-[0.985] ${
                qty > 0
                  ? "bg-white/[0.06] border-white/25"
                  : "bg-[#0b0b0e] border-white/[0.07] hover:border-white/20"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] text-zinc-500">{item.category}</span>
                {qty > 0 && (
                  <span
                    className="font-mono-num text-[11px] font-bold px-1.5 py-0.5 rounded"
                    style={{ backgroundColor: accentHex, color: accentInk }}
                  >
                    {qty}x
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm font-semibold text-white mt-1 truncate">
                {item.name}
              </p>
              <p className="font-mono-num text-xs text-zinc-300 mt-1">
                {formatRupiah(item.price)}
              </p>
            </button>
          );
        })}
      </div>

      {/* Checkout Bar */}
      <div className="p-3.5 rounded-xl bg-[#0b0b0e] border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {(["Tunai", "QRIS"] as const).map((method) => {
            const active = state.paymentMethod === method;
            return (
              <button
                key={method}
                type="button"
                onClick={() => state.onSetPaymentMethod(method)}
                className={`h-8 px-3 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                  active
                    ? "bg-white/12 text-white border border-white/20"
                    : "text-zinc-400 hover:text-white border border-white/[0.07]"
                }`}
              >
                {method}
              </button>
            );
          })}

          {state.paymentMethod === "Tunai" && (
            <div className="flex items-center gap-1.5">
              {[
                { label: "Pas", value: subtotal },
                { label: "50rb", value: 50_000 },
                { label: "100rb", value: 100_000 },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => state.onSetCashPaid(preset.value)}
                  className={`h-8 px-2.5 rounded-lg text-[11px] font-mono-num whitespace-nowrap border transition-colors ${
                    state.cashPaid === preset.value
                      ? "border-white/30 bg-white/10 text-white"
                      : "border-white/[0.07] text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3">
          <div className="text-left sm:text-right">
            <p className="text-[11px] text-zinc-400">Total Tagihan</p>
            <p className="font-mono-num text-sm font-bold text-white">
              {formatRupiah(subtotal)}
            </p>
          </div>
          <button
            type="button"
            disabled={!canPay}
            onClick={state.onCheckout}
            className="h-9 px-4 rounded-lg text-xs font-semibold whitespace-nowrap transition-opacity hover:opacity-90 disabled:opacity-40"
            style={{ backgroundColor: accentHex, color: accentInk }}
          >
            Bayar & Cetak Struk
          </button>
        </div>
      </div>
    </div>
  );
}

export function PosPhoneDemo({
  state,
  accentHex,
  accentInk,
  accentSoft,
  accentBorder,
}: {
  state: PosState;
  accentHex: string;
  accentInk: string;
  accentSoft: string;
  accentBorder: string;
}) {
  const [phoneView, setPhoneView] = useState<"keranjang" | "menu">("keranjang");
  const [copiedReceipt, setCopiedReceipt] = useState(false);

  const entries = POS_PRODUCTS.filter((p) => (state.cart[p.id] || 0) > 0);
  const totalQty = entries.reduce((sum, item) => sum + (state.cart[item.id] || 0), 0);
  const subtotal = entries.reduce(
    (sum, item) => sum + item.price * (state.cart[item.id] || 0),
    0
  );
  const effectiveCash =
    state.paymentMethod === "QRIS" ? subtotal : state.cashPaid;
  const canPay =
    subtotal > 0 &&
    (state.paymentMethod === "QRIS" || effectiveCash >= subtotal);

  const handleCopyReceipt = async () => {
    const text = [
      `ANVARALABS POS — STRUK #${state.receiptNo}`,
      `Metode: ${state.paymentMethod}`,
      `Total: ${formatRupiah(state.lastPaidTotal)}`,
      `Kembalian: ${formatRupiah(state.lastChange)}`,
      `Status: LUNAS`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopiedReceipt(true);
      window.setTimeout(() => setCopiedReceipt(false), 1800);
    } catch {
      // Ignore clipboard error
    }
  };

  if (state.receiptNo) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.22, ease: EASE_PRO }}
        className="space-y-3"
      >
        <div
          className="p-3.5 rounded-2xl border space-y-2.5"
          style={{ backgroundColor: accentSoft, borderColor: accentBorder }}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Pembayaran Berhasil
            </span>
            <span
              className="text-[10px] font-extrabold px-2 py-0.5 rounded-full"
              style={{ backgroundColor: accentHex, color: accentInk }}
            >
              LUNAS
            </span>
          </div>

          <div className="rounded-xl bg-[#070b12]/80 border border-white/10 p-3 space-y-1.5 text-[11px]">
            <div className="flex justify-between text-zinc-400">
              <span>No. Struk</span>
              <span className="font-mono-num font-bold text-white">#{state.receiptNo}</span>
            </div>
            <div className="flex justify-between text-zinc-400">
              <span>Metode</span>
              <span className="font-semibold text-zinc-200">{state.paymentMethod}</span>
            </div>
            <div className="pt-1.5 border-t border-dashed border-white/15 flex justify-between text-xs">
              <span className="text-zinc-300 font-semibold">Total Bayar</span>
              <span className="font-mono-num font-extrabold" style={{ color: accentHex }}>
                {formatRupiah(state.lastPaidTotal)}
              </span>
            </div>
            <div className="flex justify-between text-zinc-400">
              <span>Kembalian</span>
              <span className="font-mono-num text-emerald-300 font-bold">
                {formatRupiah(state.lastChange)}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopyReceipt}
            className="w-full h-8 rounded-lg bg-white/[0.08] hover:bg-white/[0.14] border border-white/12 text-[11px] font-semibold text-white inline-flex items-center justify-center gap-1.5 transition-colors"
          >
            {copiedReceipt ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                Struk Tersalin
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Salin Ringkasan Struk
              </>
            )}
          </button>
        </div>

        <button
          type="button"
          onClick={state.onReset}
          className="w-full h-9 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-opacity hover:opacity-90"
          style={{ backgroundColor: accentHex, color: accentInk }}
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Transaksi Baru
        </button>
      </motion.div>
    );
  }

  return (
    <div className="space-y-3">
      {/* Compact Phone Tab Switch */}
      <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/[0.08]">
        {(
          [
            { id: "keranjang", label: `Keranjang (${totalQty})` },
            { id: "menu", label: "Tambah Menu" },
          ] as const
        ).map((tab) => {
          const active = phoneView === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setPhoneView(tab.id)}
              className={`h-7 rounded-lg text-[11px] font-semibold transition-colors ${
                active
                  ? "bg-white/14 text-white"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {phoneView === "menu" ? (
        <div className="grid grid-cols-2 gap-2 max-h-[210px] overflow-y-auto pr-0.5">
          {POS_PRODUCTS.map((item) => {
            const qty = state.cart[item.id] || 0;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => state.onAdd(item.id)}
                className={`p-2.5 rounded-xl border text-left transition-all active:scale-[0.97] ${
                  qty > 0
                    ? "bg-white/[0.09] border-white/25"
                    : "bg-white/[0.03] border-white/[0.08] hover:border-white/20"
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[9px] text-zinc-400 truncate">{item.category}</span>
                  {qty > 0 && (
                    <span
                      className="text-[9px] font-mono-num font-bold px-1.5 rounded"
                      style={{ backgroundColor: accentHex, color: accentInk }}
                    >
                      {qty}×
                    </span>
                  )}
                </div>
                <p className="text-[11px] font-semibold text-white truncate mt-1">
                  {item.name}
                </p>
                <p className="font-mono-num text-[10px] text-zinc-300 mt-0.5">
                  {formatRupiah(item.price)}
                </p>
              </button>
            );
          })}
        </div>
      ) : entries.length === 0 ? (
        <div className="py-6 px-3 text-center border border-dashed border-white/12 rounded-xl space-y-2">
          <p className="text-[11px] text-zinc-400">
            Keranjang kosong. Tambah menu langsung dari tab atas atau layar kiri.
          </p>
          <button
            type="button"
            onClick={() => setPhoneView("menu")}
            className="text-[11px] font-semibold hover:underline"
            style={{ color: accentHex }}
          >
            + Pilih Produk Cepat
          </button>
        </div>
      ) : (
        <div className="space-y-1.5 max-h-[155px] overflow-y-auto pr-0.5">
          {entries.map((item) => {
            const qty = state.cart[item.id] || 0;
            return (
              <div
                key={item.id}
                className="px-2.5 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-white truncate">
                    {item.name}
                  </p>
                  <p className="font-mono-num text-[10px] text-zinc-400">
                    {formatRupiah(item.price * qty)}
                  </p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => state.onDec(item.id)}
                    aria-label={`Kurangi ${item.name}`}
                    className="w-6 h-6 rounded-lg bg-white/[0.08] hover:bg-white/[0.15] flex items-center justify-center text-white"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="font-mono-num text-[11px] font-bold w-5 text-center text-white">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => state.onAdd(item.id)}
                    aria-label={`Tambah ${item.name}`}
                    className="w-6 h-6 rounded-lg bg-white/[0.08] hover:bg-white/[0.15] flex items-center justify-center text-white"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Interactive Payment Panel inside Phone */}
      <div
        className="p-3 rounded-2xl border space-y-2.5 text-xs"
        style={{ backgroundColor: accentSoft, borderColor: accentBorder }}
      >
        <div className="grid grid-cols-2 gap-1">
          {(["Tunai", "QRIS"] as const).map((method) => {
            const active = state.paymentMethod === method;
            return (
              <button
                key={method}
                type="button"
                onClick={() => state.onSetPaymentMethod(method)}
                className={`h-7 rounded-lg text-[11px] font-bold transition-colors ${
                  active
                    ? "bg-white/20 text-white border border-white/25"
                    : "bg-black/25 text-zinc-400 border border-white/10"
                }`}
              >
                {method}
              </button>
            );
          })}
        </div>

        {state.paymentMethod === "Tunai" && subtotal > 0 && (
          <div className="grid grid-cols-3 gap-1">
            {[
              { label: "Pas", val: subtotal },
              { label: "50rb", val: 50_000 },
              { label: "100rb", val: 100_000 },
            ].map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => state.onSetCashPaid(p.val)}
                className={`h-6 rounded-md font-mono-num text-[10px] font-semibold border transition-colors ${
                  state.cashPaid === p.val
                    ? "border-white/40 bg-white/15 text-white"
                    : "border-white/10 bg-black/20 text-zinc-400"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        )}

        <div className="pt-1.5 border-t border-white/10 space-y-0.5 text-[11px]">
          <div className="flex justify-between text-zinc-200">
            <span>Total Tagihan</span>
            <span className="font-mono-num font-extrabold text-white">
              {formatRupiah(subtotal)}
            </span>
          </div>
          {state.paymentMethod === "Tunai" && subtotal > 0 && (
            <div className="flex justify-between text-[10px] text-zinc-300">
              <span>Bayar {formatRupiah(state.cashPaid)}</span>
              <span className={state.cashPaid >= subtotal ? "text-emerald-300 font-bold" : "text-rose-300 font-bold"}>
                {state.cashPaid >= subtotal
                  ? `Kembali ${formatRupiah(state.cashPaid - subtotal)}`
                  : "Kurang"}
              </span>
            </div>
          )}
        </div>

        <button
          type="button"
          disabled={!canPay}
          onClick={state.onCheckout}
          className="w-full h-9 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-opacity hover:opacity-92 disabled:opacity-40"
          style={{ backgroundColor: accentHex, color: accentInk }}
        >
          <Receipt className="w-3.5 h-3.5" />
          Bayar & Cetak Struk
        </button>
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. ANVARALABS GROSIR (STOK & HARGA BERTINGKAT)
 * ========================================================================== */

export interface GrosirItem {
  id: string;
  name: string;
  stock: number;
  retailPrice: number;
  grosirPrice: number;
  partaiPrice: number;
}

export const INITIAL_GROSIR_ITEMS: GrosirItem[] = [
  {
    id: "beras",
    name: "Beras Premium 5kg",
    stock: 48,
    retailPrice: 74_000,
    grosirPrice: 68_500,
    partaiPrice: 64_000,
  },
  {
    id: "minyak",
    name: "Minyak Goreng 2L",
    stock: 64,
    retailPrice: 36_000,
    grosirPrice: 33_500,
    partaiPrice: 31_500,
  },
  {
    id: "gula",
    name: "Gula Pasir 1kg",
    stock: 90,
    retailPrice: 17_500,
    grosirPrice: 16_200,
    partaiPrice: 15_000,
  },
  {
    id: "mie",
    name: "Mie Instan 1 Dus",
    stock: 35,
    retailPrice: 118_000,
    grosirPrice: 112_000,
    partaiPrice: 106_000,
  },
];

export interface GrosirOrderLog {
  id: string;
  customer: string;
  itemName: string;
  qty: number;
  tierLabel: string;
  total: number;
}

export interface GrosirState {
  items: GrosirItem[];
  selectedId: string;
  qty: number;
  customerName: string;
  logs: GrosirOrderLog[];
  onSelect: (id: string) => void;
  onChangeQty: (next: number) => void;
  onChangeCustomer: (val: string) => void;
  onRecordOrder: () => void;
  onReset: () => void;
}

export function getGrosirPricing(item: GrosirItem, qty: number) {
  if (qty >= 12) {
    return { tierLabel: "Partai (>=12)", unitPrice: item.partaiPrice };
  }
  if (qty >= 5) {
    return { tierLabel: "Grosir (>=5)", unitPrice: item.grosirPrice };
  }
  return { tierLabel: "Eceran (1–4)", unitPrice: item.retailPrice };
}

export function GrosirDesktopDemo({
  state,
  accentHex,
  accentInk,
}: {
  state: GrosirState;
  accentHex: string;
  accentInk: string;
}) {
  const activeItem =
    state.items.find((i) => i.id === state.selectedId) || state.items[0];
  const { tierLabel, unitPrice } = getGrosirPricing(activeItem, state.qty);
  const total = unitPrice * state.qty;
  const savings = (activeItem.retailPrice - unitPrice) * state.qty;
  const canOrder = state.qty > 0 && state.qty <= activeItem.stock;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-zinc-400">
          Pilih barang lalu ubah jumlah beli untuk melihat perubahan harga bertingkat otomatis:
        </p>
        <button
          type="button"
          onClick={state.onReset}
          className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors whitespace-nowrap"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Stok
        </button>
      </div>

      {/* Product Selector Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {state.items.map((item) => {
          const active = item.id === activeItem.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => state.onSelect(item.id)}
              className={`text-left p-3 rounded-xl border transition-colors ${
                active
                  ? "bg-white/[0.07] border-white/25"
                  : "bg-[#0b0b0e] border-white/[0.07] hover:border-white/20"
              }`}
            >
              <p className="text-xs font-semibold text-white truncate">
                {item.name}
              </p>
              <p className="font-mono-num text-[11px] text-zinc-400 mt-1">
                Stok: <span className="text-zinc-200">{item.stock}</span>
              </p>
            </button>
          );
        })}
      </div>

      {/* Live Tier Matrix + Quantity Stepper */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {[
          { label: "Eceran (1–4)", price: activeItem.retailPrice, active: state.qty < 5 },
          {
            label: "Grosir (5–11)",
            price: activeItem.grosirPrice,
            active: state.qty >= 5 && state.qty < 12,
          },
          { label: "Partai (>=12)", price: activeItem.partaiPrice, active: state.qty >= 12 },
        ].map((tier) => (
          <div
            key={tier.label}
            className={`px-3 py-2.5 rounded-xl border transition-colors ${
              tier.active
                ? "bg-white/[0.06] border-white/25"
                : "bg-[#0b0b0e] border-white/[0.06] opacity-70"
            }`}
          >
            <p className="text-[11px] text-zinc-400">{tier.label}</p>
            <p
              className="font-mono-num text-sm font-bold mt-0.5"
              style={{ color: tier.active ? accentHex : "#e4e4e7" }}
            >
              {formatRupiah(tier.price)}
            </p>
          </div>
        ))}
      </div>

      {/* Order Action Bar */}
      <div className="p-3.5 rounded-xl bg-[#0b0b0e] border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            value={state.customerName}
            onChange={(e) => state.onChangeCustomer(e.target.value)}
            placeholder="Nama toko pelanggan"
            aria-label="Nama toko pelanggan"
            className="h-8 w-40 px-2.5 rounded-lg bg-[#111114] border border-white/12 text-xs text-white placeholder:text-zinc-500 focus:border-white/30 focus:outline-none"
          />

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => state.onChangeQty(Math.max(1, state.qty - 1))}
              className="h-8 w-8 rounded-lg border border-white/10 text-zinc-200 hover:bg-white/[0.06] flex items-center justify-center"
              aria-label="Kurangi jumlah"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="font-mono-num text-xs font-bold text-white w-9 text-center">
              {state.qty}
            </span>
            <button
              type="button"
              onClick={() =>
                state.onChangeQty(Math.min(activeItem.stock, state.qty + 1))
              }
              className="h-8 w-8 rounded-lg border border-white/10 text-zinc-200 hover:bg-white/[0.06] flex items-center justify-center"
              aria-label="Tambah jumlah"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
            {[5, 12].map((jump) => (
              <button
                key={jump}
                type="button"
                onClick={() =>
                  state.onChangeQty(Math.min(activeItem.stock, jump))
                }
                className="h-8 px-2.5 rounded-lg border border-white/10 text-[11px] font-mono-num text-zinc-300 hover:bg-white/[0.06]"
              >
                {jump}x
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3">
          <div className="text-left sm:text-right">
            <p className="text-[11px] text-zinc-400">
              {tierLabel}
              {savings > 0 ? ` · Hemat ${formatRupiah(savings)}` : ""}
            </p>
            <p className="font-mono-num text-sm font-bold text-white">
              {formatRupiah(total)}
            </p>
          </div>
          <button
            type="button"
            disabled={!canOrder}
            onClick={state.onRecordOrder}
            className="h-9 px-4 rounded-lg text-xs font-semibold whitespace-nowrap transition-opacity hover:opacity-90 disabled:opacity-40"
            style={{ backgroundColor: accentHex, color: accentInk }}
          >
            Catat Nota Grosir
          </button>
        </div>
      </div>
    </div>
  );
}

export function GrosirPhoneDemo({
  state,
  accentHex,
  accentInk,
  accentSoft,
  accentBorder,
}: {
  state: GrosirState;
  accentHex: string;
  accentInk: string;
  accentSoft: string;
  accentBorder: string;
}) {
  const activeItem =
    state.items.find((i) => i.id === state.selectedId) || state.items[0];
  const { tierLabel, unitPrice } = getGrosirPricing(activeItem, state.qty);
  const total = unitPrice * state.qty;
  const savings = (activeItem.retailPrice - unitPrice) * state.qty;
  const canOrder = state.qty > 0 && state.qty <= activeItem.stock;

  return (
    <div className="space-y-2.5">
      {/* Interactive Product Pill Selector */}
      <div className="grid grid-cols-2 gap-1.5">
        {state.items.map((item) => {
          const selected = item.id === activeItem.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => state.onSelect(item.id)}
              className={`px-2.5 py-1.5 rounded-xl border text-left transition-all ${
                selected
                  ? "bg-white/12 border-white/30 text-white"
                  : "bg-white/[0.03] border-white/[0.08] text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <p className="text-[10px] font-bold truncate">{item.name}</p>
              <p className="font-mono-num text-[9px] text-zinc-400">
                Stok {item.stock}
              </p>
            </button>
          );
        })}
      </div>

      {/* Live Tier + Stepper Panel */}
      <div
        className="p-3 rounded-2xl border space-y-2.5 text-xs"
        style={{ backgroundColor: accentSoft, borderColor: accentBorder }}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-bold text-white text-[11px] truncate">
            <Package className="w-3.5 h-3.5 shrink-0" style={{ color: accentHex }} />
            {tierLabel}
          </span>
          {savings > 0 && (
            <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 whitespace-nowrap">
              Hemat {formatRupiah(savings)}
            </span>
          )}
        </div>

        {/* Qty Stepper + Quick Jump */}
        <div className="flex items-center justify-between gap-1.5">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => state.onChangeQty(Math.max(1, state.qty - 1))}
              className="w-6 h-6 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
              aria-label="Kurangi qty grosir"
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="font-mono-num text-xs font-extrabold text-white w-7 text-center">
              {state.qty}
            </span>
            <button
              type="button"
              onClick={() =>
                state.onChangeQty(Math.min(activeItem.stock, state.qty + 1))
              }
              className="w-6 h-6 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
              aria-label="Tambah qty grosir"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>
          <div className="flex items-center gap-1">
            {[1, 5, 12].map((jump) => (
              <button
                key={jump}
                type="button"
                onClick={() => state.onChangeQty(Math.min(activeItem.stock, jump))}
                className={`h-6 px-2 rounded-md text-[10px] font-mono-num font-bold border ${
                  state.qty === jump
                    ? "bg-white/20 border-white/35 text-white"
                    : "bg-black/25 border-white/10 text-zinc-400"
                }`}
              >
                {jump}x
              </button>
            ))}
          </div>
        </div>

        <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px]">
          <span className="text-zinc-300">{formatRupiah(unitPrice)} / unit</span>
          <span className="font-mono-num font-extrabold text-white text-xs">
            {formatRupiah(total)}
          </span>
        </div>

        <button
          type="button"
          disabled={!canOrder}
          onClick={state.onRecordOrder}
          className="w-full h-8 rounded-xl text-[11px] font-extrabold transition-opacity hover:opacity-90 disabled:opacity-40"
          style={{ backgroundColor: accentHex, color: accentInk }}
        >
          Catat Nota Grosir
        </button>
      </div>

      {/* Scrollable Recent Warehouse Logs */}
      <div>
        <div className="flex items-center justify-between text-[10px] text-zinc-400 mb-1.5">
          <span>Riwayat Nota Gudang</span>
          <span className="font-mono-num text-zinc-300">{state.logs.length} nota</span>
        </div>
        <div className="space-y-1.5 max-h-[112px] overflow-y-auto pr-0.5">
          {state.logs.map((log) => (
            <div
              key={log.id}
              className="px-2.5 py-2 rounded-xl bg-white/[0.04] border border-white/[0.07] flex items-center justify-between gap-2 text-[10px]"
            >
              <div className="min-w-0">
                <p className="font-semibold text-white truncate">
                  {log.customer} · {log.qty}×
                </p>
                <p className="text-zinc-400 truncate">{log.itemName}</p>
              </div>
              <span className="font-mono-num font-bold text-zinc-200 whitespace-nowrap shrink-0">
                {formatRupiah(log.total)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 3. ABSENSI GPS & KAS LAPANGAN (ANDROID APK)
 * ========================================================================== */

export interface FieldLogRow {
  id: string;
  employee: string;
  type: "Absen GPS" | "Kas Lapangan";
  detail: string;
  time: string;
  status: "Tercatat" | "Menunggu" | "Disetujui";
}

export const INITIAL_FIELD_LOGS: FieldLogRow[] = [
  {
    id: "f1",
    employee: "Sinta Wijaya",
    type: "Absen GPS",
    detail: "Kantor Pusat · Radius 14m",
    time: "08:01",
    status: "Tercatat",
  },
  {
    id: "f2",
    employee: "Dedi Kurniawan",
    type: "Kas Lapangan",
    detail: "BBM Pengiriman · Rp 50.000",
    time: "09:15",
    status: "Menunggu",
  },
];

export interface AbsensiState {
  logs: FieldLogRow[];
  employeeName: string;
  locationZone: string;
  phoneMode: "absen" | "kas";
  expenseLabel: string;
  expenseNominal: number;
  onChangeEmployee: (val: string) => void;
  onChangeZone: (val: string) => void;
  onChangePhoneMode: (mode: "absen" | "kas") => void;
  onSelectExpensePreset: (label: string, nominal: number) => void;
  onCheckIn: () => void;
  onSubmitExpense: () => void;
  onApproveExpense: (id: string) => void;
}

export function AbsensiDesktopDemo({
  state,
  accentHex,
}: {
  state: AbsensiState;
  accentHex: string;
}) {
  return (
    <div className="space-y-3">
      <p className="text-xs text-zinc-400">
        Dashboard Admin sinkron langsung — coba kirim absen atau klaim kas dari{" "}
        <strong className="text-zinc-200">Layar Ponsel APK</strong> di sebelah kanan, lalu klik{" "}
        <strong className="text-zinc-200">Setujui</strong> di tabel ini:
      </p>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="text-zinc-500 border-b border-white/[0.06]">
              <th className="py-2 pr-3 font-medium">Pegawai</th>
              <th className="py-2 pr-3 font-medium">Aktivitas</th>
              <th className="py-2 pr-3 font-medium">Jam</th>
              <th className="py-2 text-right font-medium">Status / Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.05]">
            <AnimatePresence initial={false}>
              {state.logs.map((row) => (
                <motion.tr
                  key={row.id}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, ease: EASE_PRO }}
                  className="text-zinc-300"
                >
                  <td className="py-2.5 pr-3 font-medium text-white whitespace-nowrap">
                    {row.employee}
                  </td>
                  <td className="py-2.5 pr-3 min-w-[170px]">
                    <span className="text-zinc-200">{row.detail}</span>
                  </td>
                  <td className="py-2.5 pr-3 font-mono-num text-zinc-400 whitespace-nowrap">
                    {row.time}
                  </td>
                  <td className="py-2.5 text-right whitespace-nowrap">
                    {row.status === "Menunggu" ? (
                      <button
                        type="button"
                        onClick={() => state.onApproveExpense(row.id)}
                        className="px-2.5 py-1 rounded-md text-[11px] font-semibold border border-white/20 text-white hover:bg-white/10 transition-colors"
                      >
                        Setujui
                      </button>
                    ) : (
                      <span
                        className="inline-flex items-center gap-1 text-xs"
                        style={{ color: accentHex }}
                      >
                        <Check className="w-3.5 h-3.5" />
                        {row.status}
                      </span>
                    )}
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function AbsensiPhoneDemo({
  state,
  accentHex,
  accentInk,
  accentSoft,
  accentBorder,
}: {
  state: AbsensiState;
  accentHex: string;
  accentInk: string;
  accentSoft: string;
  accentBorder: string;
}) {
  const [feedback, setFeedback] = useState("");
  const waitingCount = state.logs.filter((l) => l.status === "Menunggu").length;
  const approvedCount = state.logs.filter((l) => l.status === "Disetujui").length;
  const recordedCount = state.logs.filter((l) => l.status === "Tercatat").length;

  const flash = (msg: string) => {
    setFeedback(msg);
    window.setTimeout(() => setFeedback((prev) => (prev === msg ? "" : prev)), 2000);
  };

  return (
    <div className="space-y-2.5">
      {/* Mode Switch with Spring Pill */}
      <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/[0.08]">
        {(
          [
            { id: "absen", label: "Absen GPS", icon: MapPin },
            { id: "kas", label: "Kas Lapangan", icon: Wallet },
          ] as const
        ).map((tab) => {
          const active = state.phoneMode === tab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => state.onChangePhoneMode(tab.id)}
              className={`relative h-8 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1.5 transition-colors ${
                active ? "text-white" : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="apk-mode-pill"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-white/14 border border-white/15"
                  aria-hidden="true"
                />
              )}
              <Icon className="w-3.5 h-3.5 relative z-10" style={active ? { color: accentHex } : undefined} />
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Live GPS Radar Card */}
      <div
        className="p-2.5 rounded-xl border flex items-center justify-between gap-2"
        style={{ backgroundColor: accentSoft, borderColor: accentBorder }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className="relative flex h-3 w-3 shrink-0">
            <span
              className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60"
              style={{ backgroundColor: accentHex }}
            />
            <span
              className="relative inline-flex rounded-full h-3 w-3"
              style={{ backgroundColor: accentHex }}
            />
          </span>
          <div className="min-w-0">
            <p className="text-[10px] font-bold text-white truncate">
              {state.locationZone}
            </p>
            <p className="font-mono-num text-[9px] text-zinc-300 flex items-center gap-1">
              <Navigation className="w-2.5 h-2.5" />
              -6.7320, 107.0432 · Akurasi Tinggi
            </p>
          </div>
        </div>
        <Clock className="w-3.5 h-3.5 text-zinc-300 shrink-0" />
      </div>

      <div>
        <label className="block text-[10px] font-semibold text-zinc-400 mb-1">
          Nama Petugas Lapangan
        </label>
        <input
          type="text"
          value={state.employeeName}
          onChange={(e) => state.onChangeEmployee(e.target.value)}
          className="w-full h-8 px-2.5 rounded-lg bg-white/[0.05] border border-white/14 text-xs text-white focus:border-white/30 focus:outline-none"
        />
      </div>

      {state.phoneMode === "absen" ? (
        <div className="space-y-2">
          <div className="space-y-1.5">
            {["Kantor Pusat · Radius 14m", "Kunjungan Klien · Radius 32m"].map(
              (zone) => {
                const active = state.locationZone === zone;
                return (
                  <button
                    key={zone}
                    type="button"
                    onClick={() => state.onChangeZone(zone)}
                    className={`w-full text-left px-2.5 py-2 rounded-xl border text-[11px] flex items-center justify-between transition-colors ${
                      active
                        ? "border-white/30 bg-white/[0.09] text-white font-semibold"
                        : "border-white/[0.07] text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    <span className="truncate">{zone}</span>
                    {active && <Check className="w-3.5 h-3.5 shrink-0" style={{ color: accentHex }} />}
                  </button>
                );
              }
            )}
          </div>
          <button
            type="button"
            onClick={() => {
              state.onCheckIn();
              flash("Absen GPS terkirim ke Dashboard Admin!");
            }}
            className="w-full h-9 rounded-xl text-xs font-extrabold transition-opacity hover:opacity-92"
            style={{ backgroundColor: accentHex, color: accentInk }}
          >
            Check-In GPS Sekarang
          </button>
        </div>
      ) : (
        <div className="space-y-2">
          <div className="space-y-1.5">
            {[
              { label: "BBM Kurir", nominal: 50_000 },
              { label: "Parkir & Tol", nominal: 25_000 },
              { label: "ATK Lapangan", nominal: 40_000 },
            ].map((preset) => {
              const active = state.expenseLabel === preset.label;
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() =>
                    state.onSelectExpensePreset(preset.label, preset.nominal)
                  }
                  className={`w-full px-2.5 py-2 rounded-xl border text-[11px] flex justify-between items-center transition-colors ${
                    active
                      ? "border-white/30 bg-white/[0.09] text-white font-semibold"
                      : "border-white/[0.07] text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  <span>{preset.label}</span>
                  <span className="font-mono-num">
                    {formatRupiah(preset.nominal)}
                  </span>
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => {
              state.onSubmitExpense();
              flash("Pengajuan kas masuk antrean Admin!");
            }}
            className="w-full h-9 rounded-xl text-xs font-extrabold transition-opacity hover:opacity-92"
            style={{ backgroundColor: accentHex, color: accentInk }}
          >
            Ajukan Kas ({formatRupiah(state.expenseNominal)})
          </button>
        </div>
      )}

      {feedback && (
        <motion.p
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center text-[10px] font-semibold text-emerald-300"
        >
          {feedback}
        </motion.p>
      )}

      {/* Live Sync Status Strip */}
      <div className="grid grid-cols-3 gap-1.5 pt-1">
        {[
          { label: "Tercatat", count: recordedCount, color: "text-sky-300" },
          { label: "Menunggu", count: waitingCount, color: "text-amber-300" },
          { label: "Disetujui", count: approvedCount, color: "text-emerald-300" },
        ].map((st) => (
          <div
            key={st.label}
            className="py-1.5 px-2 rounded-lg bg-white/[0.04] border border-white/[0.07] text-center"
          >
            <p className={`font-mono-num text-xs font-extrabold ${st.color}`}>
              {st.count}
            </p>
            <p className="text-[9px] text-zinc-400">{st.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
 * 4. GENERATOR DOKUMEN AI (WIZARD DOKUMEN)
 * ========================================================================== */

export type DocTemplateId = "surat" | "modul" | "proposal";

export interface AiDocState {
  template: DocTemplateId;
  orgName: string;
  topic: string;
  picName: string;
  generatedText: string;
  copied: boolean;
  onChangeTemplate: (t: DocTemplateId) => void;
  onChangeOrg: (v: string) => void;
  onChangeTopic: (v: string) => void;
  onChangePic: (v: string) => void;
  onGenerate: () => void;
  onCopy: () => void;
  onDownload: () => void;
}

export function buildGeneratedDoc(
  template: DocTemplateId,
  orgName: string,
  topic: string,
  picName: string
): string {
  const org = orgName.trim() || "Instansi Mitra ANVARALABS";
  const subj = topic.trim() || "Implementasi Sistem Operasional Terpadu";
  const pic = picName.trim() || "Penanggung Jawab Program";
  const dateStr = new Date().toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  if (template === "modul") {
    return [
      `PERANGKAT & MODUL AJAR TERSTRUKTUR`,
      `Satuan Pendidikan : ${org}`,
      `Materi Pokok      : ${subj}`,
      `Penyusun          : ${pic}`,
      `Tanggal Susun     : ${dateStr}`,
      ``,
      `1. Tujuan Pembelajaran`,
      `Peserta didik mampu memahami konsep ${subj} serta mempraktikkan penerapannya secara mandiri dan kolaboratif.`,
      ``,
      `2. Alur Kegiatan Inti`,
      `- Pembukaan & apersepsi studi kasus lapangan (15 menit)`,
      `- Eksplorasi praktik terstruktur & diskusi kelompok (45 menit)`,
      `- Evaluasi hasil & umpan balik terukur (20 menit)`,
      ``,
      `3. Lampiran Penilaian`,
      `Rubrik pencapaian kompetensi dan lembar kerja siap cetak.`,
    ].join("\n");
  }

  if (template === "proposal") {
    return [
      `RINGKASAN PROPOSAL KERJA SAMA`,
      `Pemrakarsa        : ${org}`,
      `Program           : ${subj}`,
      `Penanggung Jawab  : ${pic}`,
      `Tanggal           : ${dateStr}`,
      ``,
      `1. Latar Belakang`,
      `Dibutuhkan tata kelola ${subj} yang cepat, terdokumentasi rapi, dan mudah dipantau secara berkala.`,
      ``,
      `2. Ruang Lingkup Pelaksanaan`,
      `- Penyusunan standar alur kerja & pelaporan digital`,
      `- Pendampingan tim pelaksana hingga sistem berjalan stabil`,
      `- Evaluasi capaian berkala setiap akhir bulan`,
      ``,
      `3. Penutup`,
      `Demikian ringkasan proposal ini disusun untuk ditindaklanjuti bersama.`,
    ].join("\n");
  }

  return [
    `SURAT TUGAS RESMI`,
    `Instansi          : ${org}`,
    `Nomor             : 042/ST/${new Date().getFullYear()}`,
    `Tanggal           : ${dateStr}`,
    ``,
    `Menugaskan kepada : ${pic}`,
    `Keperluan         : ${subj}`,
    ``,
    `Agar melaksanakan tugas dimaksud dengan penuh tanggung jawab serta menyampaikan laporan tertulis setelah kegiatan selesai.`,
    ``,
    `Ditetapkan oleh Pimpinan ${org}`,
  ].join("\n");
}

export function AiDocDesktopDemo({
  state,
  accentHex,
  accentInk,
}: {
  state: AiDocState;
  accentHex: string;
  accentInk: string;
}) {
  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap gap-1.5">
        {(
          [
            { id: "surat", label: "Surat Tugas" },
            { id: "modul", label: "Modul Ajar" },
            { id: "proposal", label: "Proposal Usaha" },
          ] as const
        ).map((tpl) => {
          const active = state.template === tpl.id;
          return (
            <button
              key={tpl.id}
              type="button"
              onClick={() => state.onChangeTemplate(tpl.id)}
              className={`h-8 px-3 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                active
                  ? "bg-white/12 text-white border border-white/20"
                  : "bg-[#0b0b0e] text-zinc-400 hover:text-white border border-white/[0.07]"
              }`}
            >
              {tpl.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <input
          type="text"
          value={state.orgName}
          onChange={(e) => state.onChangeOrg(e.target.value)}
          placeholder="Nama instansi / toko"
          aria-label="Nama instansi"
          className="h-9 px-3 rounded-lg bg-[#0b0b0e] border border-white/10 text-xs text-white placeholder:text-zinc-500 focus:border-white/30 focus:outline-none"
        />
        <input
          type="text"
          value={state.topic}
          onChange={(e) => state.onChangeTopic(e.target.value)}
          placeholder="Topik / keperluan"
          aria-label="Topik atau keperluan"
          className="h-9 px-3 rounded-lg bg-[#0b0b0e] border border-white/10 text-xs text-white placeholder:text-zinc-500 focus:border-white/30 focus:outline-none"
        />
        <input
          type="text"
          value={state.picName}
          onChange={(e) => state.onChangePic(e.target.value)}
          placeholder="Nama penyusun / petugas"
          aria-label="Nama penanggung jawab"
          className="h-9 px-3 rounded-lg bg-[#0b0b0e] border border-white/10 text-xs text-white placeholder:text-zinc-500 focus:border-white/30 focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={state.onGenerate}
          className="h-9 px-4 rounded-lg text-xs font-semibold whitespace-nowrap transition-opacity hover:opacity-90"
          style={{ backgroundColor: accentHex, color: accentInk }}
        >
          Susun Ulang Dokumen
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={state.onCopy}
            className="h-8 px-3 rounded-lg border border-white/12 text-xs text-zinc-200 hover:bg-white/[0.05] inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            {state.copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                Tersalin
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Salin Teks
              </>
            )}
          </button>
          <button
            type="button"
            onClick={state.onDownload}
            className="h-8 px-3 rounded-lg border border-white/12 text-xs text-zinc-200 hover:bg-white/[0.05] inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            Unduh .TXT
          </button>
        </div>
      </div>

      <pre className="p-3.5 rounded-xl bg-[#0b0b0e] border border-white/[0.08] font-mono-num text-[11px] leading-relaxed text-zinc-200 whitespace-pre-wrap max-h-[175px] overflow-y-auto">
        {state.generatedText}
      </pre>
    </div>
  );
}

export function AiDocPhoneDemo({
  state,
  accentHex,
  accentInk,
  accentSoft,
  accentBorder,
}: {
  state: AiDocState;
  accentHex: string;
  accentInk: string;
  accentSoft: string;
  accentBorder: string;
}) {
  const lines = state.generatedText.split("\n");
  const wordCount = state.generatedText.trim().split(/\s+/).filter(Boolean).length;

  return (
    <div className="space-y-2.5">
      {/* Interactive Template Switcher inside Phone */}
      <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/[0.08]">
        {(
          [
            { id: "surat", label: "Surat" },
            { id: "modul", label: "Modul" },
            { id: "proposal", label: "Proposal" },
          ] as const
        ).map((tpl) => {
          const active = state.template === tpl.id;
          return (
            <button
              key={tpl.id}
              type="button"
              onClick={() => state.onChangeTemplate(tpl.id)}
              className={`h-7 rounded-lg text-[10px] font-bold transition-colors ${
                active
                  ? "bg-white/15 text-white"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {tpl.label}
            </button>
          );
        })}
      </div>

      {/* Document Meta Header */}
      <div
        className="p-3 rounded-xl border flex items-center justify-between gap-2"
        style={{ backgroundColor: accentSoft, borderColor: accentBorder }}
      >
        <div className="min-w-0">
          <p className="inline-flex items-center gap-1 text-[11px] font-bold text-white">
            <Sparkles className="w-3 h-3 shrink-0" style={{ color: accentHex }} />
            <span className="truncate">{state.orgName || "Instansi"}</span>
          </p>
          <p className="font-mono-num text-[9px] text-zinc-300 mt-0.5">
            {wordCount} kata · Format Siap Cetak
          </p>
        </div>
        <FileText className="w-4 h-4 shrink-0" style={{ color: accentHex }} />
      </div>

      {/* Scrollable Paper Document Preview */}
      <div className="p-3 rounded-xl bg-[#070b12]/90 border border-white/10 space-y-1 text-[10px] leading-relaxed text-zinc-300 max-h-[175px] overflow-y-auto font-mono-num">
        {lines.map((line, i) => (
          <p
            key={i}
            className={
              i === 0
                ? "font-bold text-white pb-1 border-b border-white/10 mb-1"
                : line.trim() === ""
                  ? "h-1.5"
                  : ""
            }
          >
            {line}
          </p>
        ))}
      </div>

      {/* Direct Copy & Download Actions inside Phone */}
      <div className="grid grid-cols-2 gap-1.5">
        <button
          type="button"
          onClick={state.onCopy}
          className="h-8 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/[0.12] text-[11px] font-bold text-white inline-flex items-center justify-center gap-1.5 transition-colors"
        >
          {state.copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              Tersalin
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              Salin
            </>
          )}
        </button>
        <button
          type="button"
          onClick={state.onDownload}
          className="h-8 rounded-xl text-[11px] font-extrabold inline-flex items-center justify-center gap-1.5 transition-opacity hover:opacity-90"
          style={{ backgroundColor: accentHex, color: accentInk }}
        >
          <Download className="w-3.5 h-3.5" />
          Unduh .TXT
        </button>
      </div>
    </div>
  );
}
