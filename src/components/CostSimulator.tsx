import { useState, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, MessageSquare } from "lucide-react";
import { BrandConfig, buildWhatsappUrl, getAccentPreset } from "../data/brandConfig";
import {
  SERVICE_PACKAGES,
  SIMULATOR_ADDONS,
  SIMULATOR_PLATFORMS,
  formatRupiah,
} from "../data/studioData";
import { EASE_PRO, Reveal } from "./MotionPrimitives";

interface CostSimulatorProps {
  brand: BrandConfig;
}

export function CostSimulator({ brand }: CostSimulatorProps) {
  const [platformId, setPlatformId] = useState<"web" | "apk" | "both">("web");
  const [packageId, setPackageId] = useState<string>("reguler");
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [notes, setNotes] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const accent = getAccentPreset(brand.accentId);

  const selectedPlatform =
    SIMULATOR_PLATFORMS.find((p) => p.id === platformId) || SIMULATOR_PLATFORMS[0];
  const selectedPackage =
    SERVICE_PACKAGES.find((p) => p.id === packageId) || SERVICE_PACKAGES[1];

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const { addonsTotal, estimatedMin, estimatedMax, dpEstimate, summaryMessage } =
    useMemo(() => {
      const activeAddonObjects = SIMULATOR_ADDONS.filter((a) =>
        selectedAddons.includes(a.id)
      );
      const addonsSum = activeAddonObjects.reduce((acc, a) => acc + a.priceNum, 0);
      const min =
        Math.round((selectedPackage.startPriceNum * selectedPlatform.multiplier) / 50_000) *
          50_000 +
        addonsSum;
      const max =
        Math.round((selectedPackage.maxPriceNum * selectedPlatform.multiplier) / 50_000) *
          50_000 +
        addonsSum;
      const dp = Math.round((min * 0.5) / 50_000) * 50_000;

      const addonNames = activeAddonObjects.length
        ? activeAddonObjects.map((a) => a.label).join(", ")
        : "Tidak ada tambahan";
      const noteLine = notes.trim() ? `\nCatatan kebutuhan: ${notes.trim()}` : "";

      const msg = [
        `Halo ${brand.studioName}, saya ingin konsultasi estimasi aplikasi:`,
        `- Platform: ${selectedPlatform.label}`,
        `- Skala Paket: ${selectedPackage.name} (${selectedPackage.subtitle})`,
        `- Opsi Tambahan: ${addonNames}`,
        `- Estimasi Jasa: ${formatRupiah(min)} – ${formatRupiah(max)}`,
        `- Target Waktu: ${selectedPackage.timeline} (${selectedPlatform.extraDays})`,
        noteLine,
      ]
        .filter(Boolean)
        .join("\n");

      return {
        addonsTotal: addonsSum,
        estimatedMin: min,
        estimatedMax: max,
        dpEstimate: dp,
        summaryMessage: msg,
      };
    }, [selectedAddons, selectedPackage, selectedPlatform, notes, brand.studioName]);

  const waHref = buildWhatsappUrl(brand.whatsappNumber, summaryMessage);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback no-op if clipboard permission blocked
    }
  };

  return (
    <section
      id="simulasi"
      className="py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto">
        <Reveal className="max-w-2xl mb-12">
          <p className="text-xs font-medium text-zinc-400 mb-3">
            Simulasi Cepat · 30 Detik
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
            Hitung Perkiraan Biaya & Jadwal Pengerjaan Anda
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 mt-3 leading-relaxed">
            Pilih platform target, skala paket, dan fitur tambahan untuk melihat
            kisaran investasi secara langsung sebelum mengirim pesan ke WhatsApp.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Controls */}
          <div className="lg:col-span-7 space-y-8">
            {/* Step 1: Platform */}
            <Reveal delay={0.04}>
              <h3 className="font-display text-sm font-semibold text-white mb-3">
                01. Pilih Jenis Platform
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {SIMULATOR_PLATFORMS.map((platform) => {
                  const active = platform.id === platformId;
                  return (
                    <motion.button
                      key={platform.id}
                      type="button"
                      whileTap={{ scale: 0.985 }}
                      onClick={() => setPlatformId(platform.id)}
                      className={`relative text-left p-4 rounded-xl border transition-colors duration-150 ${
                        active
                          ? "border-white/30"
                          : "bg-[#111114] border-white/[0.08] hover:border-white/20"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="sim-platform-active"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-xl bg-white/[0.08]"
                          aria-hidden="true"
                        />
                      )}
                      <div className="relative z-10">
                        <p className="font-display text-sm font-semibold text-white">
                          {platform.label}
                        </p>
                        <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                          {platform.desc}
                        </p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </Reveal>

            {/* Step 2: Package Scale */}
            <Reveal delay={0.08}>
              <h3 className="font-display text-sm font-semibold text-white mb-3">
                02. Pilih Skala Paket Acuan
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SERVICE_PACKAGES.map((pkg) => {
                  const active = pkg.id === packageId;
                  return (
                    <motion.button
                      key={pkg.id}
                      type="button"
                      whileTap={{ scale: 0.985 }}
                      onClick={() => setPackageId(pkg.id)}
                      className={`relative text-left p-4 rounded-xl border transition-colors duration-150 flex items-start justify-between gap-3 ${
                        active
                          ? "border-white/30"
                          : "bg-[#111114] border-white/[0.08] hover:border-white/20"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="sim-package-active"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-xl bg-white/[0.08]"
                          aria-hidden="true"
                        />
                      )}
                      <div className="relative z-10 min-w-0">
                        <p className="font-display text-sm font-semibold text-white">
                          {pkg.name}
                          {pkg.recommended && (
                            <span
                              className="ml-2 text-xs font-medium"
                              style={{ color: accent.accent }}
                            >
                              · Favorit
                            </span>
                          )}
                        </p>
                        <p className="text-xs text-zinc-400 mt-0.5 truncate">
                          {pkg.subtitle}
                        </p>
                      </div>
                      <span className="relative z-10 font-mono-num text-xs text-zinc-200 whitespace-nowrap shrink-0 mt-0.5">
                        {pkg.startPrice}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </Reveal>

            {/* Step 3: Add-ons */}
            <Reveal delay={0.12}>
              <h3 className="font-display text-sm font-semibold text-white mb-3">
                03. Opsi Tambahan (Opsional)
              </h3>
              <div className="divide-y divide-white/[0.06] rounded-xl bg-[#111114] border border-white/[0.08] overflow-hidden">
                {SIMULATOR_ADDONS.map((addon) => {
                  const checked = selectedAddons.includes(addon.id);
                  return (
                    <motion.button
                      key={addon.id}
                      type="button"
                      whileTap={{ scale: 0.995 }}
                      onClick={() => toggleAddon(addon.id)}
                      aria-pressed={checked}
                      className="w-full px-4 py-3.5 flex items-center justify-between gap-4 text-left hover:bg-white/[0.03] transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className="w-4.5 h-4.5 rounded border flex items-center justify-center shrink-0 transition-colors"
                          style={
                            checked
                              ? {
                                  backgroundColor: accent.accent,
                                  borderColor: accent.accent,
                                  color: accent.ink,
                                }
                              : {
                                  borderColor: "rgba(255,255,255,0.22)",
                                  backgroundColor: "transparent",
                                }
                          }
                        >
                          <AnimatePresence initial={false}>
                            {checked && (
                              <motion.span
                                initial={{ scale: 0.5, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.5, opacity: 0 }}
                                transition={{ duration: 0.14, ease: EASE_PRO }}
                                className="flex items-center justify-center"
                              >
                                <Check className="w-3 h-3 stroke-[3]" />
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </span>
                        <span className="text-sm text-zinc-200 truncate">
                          {addon.label}
                          {addon.recurringNote && (
                            <span className="text-xs text-zinc-500 ml-1.5">
                              ({addon.recurringNote})
                            </span>
                          )}
                        </span>
                      </div>
                      <span className="font-mono-num text-xs text-zinc-300 whitespace-nowrap shrink-0">
                        {addon.priceText}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </Reveal>

            {/* Step 4: Notes */}
            <Reveal delay={0.16}>
              <label
                htmlFor="simulator-notes"
                className="block font-display text-sm font-semibold text-white mb-2"
              >
                04. Ceritakan Singkat Kebutuhan Anda (Opsional)
              </label>
              <textarea
                id="simulator-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Contoh: Butuh aplikasi kasir & stok 2 cabang lengkap dengan cetak struk PDF dan rekap bulanan."
                className="w-full p-3.5 rounded-xl bg-[#111114] border border-white/[0.09] text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-white/30 focus:outline-none resize-none transition-colors"
              />
            </Reveal>
          </div>

          {/* Right Summary Card */}
          <Reveal
            delay={0.1}
            className="lg:col-span-5 lg:sticky lg:top-24 rounded-2xl bg-[#111114] border border-white/[0.1] p-6 space-y-6"
          >
            <div>
              <p className="text-xs font-medium text-zinc-400">
                Ringkasan Estimasi Sementara
              </p>
              <div className="overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={estimatedMin}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16, ease: EASE_PRO }}
                    className="font-mono-num text-2xl sm:text-3xl font-bold text-white mt-2"
                  >
                    {formatRupiah(estimatedMin)}
                  </motion.p>
                </AnimatePresence>
              </div>
              <p className="text-xs text-zinc-400 mt-1">
                Hingga <span className="font-mono-num text-zinc-200">{formatRupiah(estimatedMax)}</span>{" "}
                tergantung kompleksitas fitur
              </p>
            </div>

            <dl className="divide-y divide-white/[0.07] text-sm border-y border-white/[0.07]">
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-zinc-400">Platform Target</dt>
                <dd className="text-white font-medium text-right">
                  {selectedPlatform.label}
                </dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-zinc-400">Paket Acuan</dt>
                <dd className="text-white font-medium text-right">
                  {selectedPackage.name}
                </dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-zinc-400">Opsi Tambahan</dt>
                <dd className="font-mono-num text-zinc-200 text-right">
                  {addonsTotal > 0 ? formatRupiah(addonsTotal) : "—"}
                </dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-zinc-400">Estimasi Pengerjaan</dt>
                <dd className="text-zinc-200 text-right">
                  {selectedPackage.timeline}
                  {selectedPlatform.id !== "web" ? ` · ${selectedPlatform.extraDays}` : ""}
                </dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-zinc-400">Estimasi DP 50%</dt>
                <dd className="font-mono-num text-white font-semibold text-right">
                  {formatRupiah(dpEstimate)}
                </dd>
              </div>
            </dl>

            <div className="space-y-2.5">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-12 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: accent.accent,
                  color: accent.ink,
                }}
              >
                <MessageSquare className="w-4 h-4" />
                Kirim Estimasi ke WhatsApp
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="w-full h-10 rounded-xl border border-white/12 text-xs font-medium text-zinc-300 hover:bg-white/[0.05] flex items-center justify-center gap-2 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    Ringkasan Disalin
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Salin Ringkasan Estimasi
                  </>
                )}
              </button>
            </div>

            <p className="text-xs text-zinc-500 leading-relaxed">
              Skema termin aman: DP 50% sebelum kustomisasi dimulai dan pelunasan
              50% setelah uji coba sistem disetujui bersama.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
