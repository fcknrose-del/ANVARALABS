import { useState, useEffect } from "react";
import { MotionConfig, motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  MessageSquare,
} from "lucide-react";
import {
  DEFAULT_BRAND,
  buildLogoSvgMarkup,
  buildWhatsappUrl,
  getAccentPreset,
} from "./data/brandConfig";
import {
  FAQ_ITEMS,
  OPERATIONAL_COSTS,
  PROCESS_STEPS,
  SERVICE_PACKAGES,
  SOLUTIONS,
  STUDIO_MEDIA,
  SolutionCategory,
} from "./data/studioData";
import { Navbar } from "./components/Navbar";
import { MonogramLogo } from "./components/MonogramLogo";
import { FinishedAppsShowcase } from "./components/FinishedAppsShowcase";
import { InteractivePortfolio } from "./components/InteractivePortfolio";
import { TransactionProofSection } from "./components/TransactionProofSection";
import { CostSimulator } from "./components/CostSimulator";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { ErrorBoundary } from "./components/ErrorBoundary";
import {
  EASE_PRO,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "./components/MotionPrimitives";
import { HeroSystemVideo } from "./components/SystemMotionReel";
import { AmbientBackdrop } from "./components/AmbientBackdrop";
import { LogoIntroOverlay } from "./components/LogoIntroOverlay";

const SOLUTION_FILTERS: { id: SolutionCategory; label: string }[] = [
  { id: "all", label: "Semua Solusi" },
  { id: "web", label: "Web App" },
  { id: "apk", label: "Android APK" },
  { id: "ai", label: "Otomasi AI" },
];

export default function App() {
  const brand = DEFAULT_BRAND;
  const [solutionFilter, setSolutionFilter] = useState<SolutionCategory>("all");
  const [activeStep, setActiveStep] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const accent = getAccentPreset(brand.accentId);

  // Sync CSS accent variables, document title, and favicon
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--accent", accent.accent);
    root.style.setProperty("--accent-strong", accent.strong);
    root.style.setProperty("--accent-ink", accent.ink);
    root.style.setProperty("--accent-soft", accent.soft);
    root.style.setProperty("--accent-border", accent.border);

    document.title = `${brand.studioName} — Jasa Aplikasi Web, Android APK & Sistem AI Kustom`;

    let link = document.querySelector<HTMLLinkElement>("link[rel='icon']");
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }

    if (brand.useCustomLogo && brand.logoUrl) {
      link.type = "image/png";
      link.href = brand.logoUrl;
    } else {
      const svg = buildLogoSvgMarkup(brand.initials, brand.logoStyle, accent.accent, 64);
      link.type = "image/svg+xml";
      link.href = `data:image/svg+xml,${encodeURIComponent(svg)}`;
    }

    const pageUrl = `${window.location.origin}${window.location.pathname}`;
    let canonical = document.querySelector<HTMLLinkElement>("link[rel='canonical']");
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = pageUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>("meta[property='og:url']");
    if (!ogUrl) {
      ogUrl = document.createElement("meta");
      ogUrl.setAttribute("property", "og:url");
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = pageUrl;

    const ogImage = document.querySelector<HTMLMetaElement>("meta[property='og:image']");
    if (ogImage && brand.horizontalLogoUrl.startsWith("/")) {
      ogImage.content = `${window.location.origin}${brand.horizontalLogoUrl}`;
    }
  }, [brand, accent]);

  const visibleSolutions =
    solutionFilter === "all"
      ? SOLUTIONS
      : SOLUTIONS.filter((item) => item.category === solutionFilter);

  const heroWaHref = buildWhatsappUrl(
    brand.whatsappNumber,
    `Halo ${brand.studioName}, saya ingin konsultasi gratis untuk pembuatan aplikasi Web atau Android APK.`
  );

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen bg-[#09090b] text-zinc-100 relative overflow-x-clip">
        <LogoIntroOverlay brand={brand} accentHex={accent.accent} />
        <AmbientBackdrop accentHex={accent.accent} />
        <Navbar brand={brand} />

        <main className="relative z-10">
          {/* HERO SECTION */}
          <section className="relative pt-14 pb-16 sm:pt-20 sm:pb-20 px-4 sm:px-6 lg:px-8 overflow-x-clip">
            <div className="obsidian-grid absolute inset-0 pointer-events-none" aria-hidden="true" />

            <div className="max-w-7xl mx-auto relative">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
                {/* Left Copy */}
                <div className="lg:col-span-6 flex flex-col justify-center">
                  <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: EASE_PRO }}
                    className="text-xs font-medium text-zinc-400 mb-4"
                  >
                    {brand.studioName} · {brand.developerName} · {brand.city}
                  </motion.p>

                  <motion.h1
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.06, ease: EASE_PRO }}
                    className="font-display font-bold text-white tracking-tight leading-[1.08] text-balance text-[clamp(2.25rem,4.2vw,3.6rem)]"
                  >
                    Bangun Aplikasi{" "}
                    <span style={{ color: accent.accent }}>Web & APK</span>{" "}
                    Siap Pakai untuk Bisnis & Instansi Anda
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.14, ease: EASE_PRO }}
                    className="text-base text-zinc-300 leading-relaxed mt-5 max-w-xl"
                  >
                    {brand.tagline}
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.2, ease: EASE_PRO }}
                    className="mt-8 flex flex-wrap items-center gap-4"
                  >
                    <motion.a
                      href={heroWaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.985 }}
                      className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl text-sm font-semibold whitespace-nowrap transition-opacity hover:opacity-92"
                      style={{ backgroundColor: accent.accent, color: accent.ink }}
                    >
                      <MessageSquare className="w-4 h-4" />
                      Konsultasi via WhatsApp
                    </motion.a>

                    <a
                      href="#simulasi"
                      className="group inline-flex items-center gap-1.5 h-12 px-2 text-sm font-medium text-zinc-300 hover:text-white transition-colors whitespace-nowrap"
                    >
                      Hitung Estimasi Biaya
                      <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </a>
                  </motion.div>
                </div>

                {/* Right Live System Video Reel */}
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.55, delay: 0.12, ease: EASE_PRO }}
                  className="lg:col-span-6 flex"
                >
                  <HeroSystemVideo
                    brand={brand}
                    accentHex={accent.accent}
                    backgroundSrc={STUDIO_MEDIA.heroDesk}
                  />
                </motion.div>
              </div>

              {/* Full-width 4-column summary strip below hero split */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.28, ease: EASE_PRO }}
                className="mt-12 grid grid-cols-2 lg:grid-cols-4 border-y border-white/[0.08] divide-y lg:divide-y-0 lg:divide-x divide-white/[0.08]"
              >
                <div className="py-5 pr-4 lg:px-6 lg:first:pl-0">
                  <p className="text-xs text-zinc-400">Investasi Mulai</p>
                  <p className="font-mono-num text-xl sm:text-2xl font-semibold text-white mt-1">
                    Rp 1,8 jt
                  </p>
                </div>
                <div className="py-5 pl-4 lg:px-6">
                  <p className="text-xs text-zinc-400">Estimasi Tercepat</p>
                  <p className="font-mono-num text-xl sm:text-2xl font-semibold text-white mt-1">
                    4 – 7 hari
                  </p>
                </div>
                <div className="py-5 pr-4 lg:px-6">
                  <p className="text-xs text-zinc-400">Skema Pembayaran</p>
                  <p className="font-mono-num text-xl sm:text-2xl font-semibold text-white mt-1">
                    DP 50% / 50%
                  </p>
                </div>
                <div className="py-5 pl-4 lg:px-6 lg:last:pr-0">
                  <p className="text-xs text-zinc-400">Garansi Bug</p>
                  <p className="font-mono-num text-xl sm:text-2xl font-semibold text-white mt-1">
                    30 hari
                  </p>
                </div>
              </motion.div>
            </div>
          </section>

          {/* SOLUTIONS / SERVICES */}
          <section
            id="layanan"
            className="section-lit-border py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
          >
            <div className="max-w-7xl mx-auto">
              <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div className="max-w-2xl">
                  <p className="text-xs font-medium text-zinc-400 mb-3">
                    Ruang Lingkup Layanan
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
                    Dirancang untuk Mempercepat Kerja Tim, Bukan Sekadar Tampilan
                  </h2>
                </div>

                <div
                  role="tablist"
                  aria-label="Filter layanan"
                  className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-[#111114] border border-white/[0.08]"
                >
                  {SOLUTION_FILTERS.map((f) => {
                    const active = solutionFilter === f.id;
                    return (
                      <button
                        key={f.id}
                        role="tab"
                        type="button"
                        aria-selected={active}
                        onClick={() => setSolutionFilter(f.id)}
                        className={`relative px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                          active
                            ? "text-white"
                            : "text-zinc-400 hover:text-zinc-200"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="solution-filter-pill"
                            transition={{ type: "spring", stiffness: 380, damping: 32 }}
                            className="absolute inset-0 rounded-lg bg-white/12 border border-white/10"
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10">{f.label}</span>
                      </button>
                    );
                  })}
                </div>
              </Reveal>

              <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
              >
                <AnimatePresence mode="popLayout">
                  {visibleSolutions.map((item, idx) => (
                    <motion.article
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 16, scale: 0.985 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{
                        duration: 0.34,
                        delay: Math.min(idx * 0.05, 0.2),
                        ease: EASE_PRO,
                      }}
                      className={`p-6 rounded-2xl bg-[#111114] border border-white/[0.08] hover:border-white/[0.16] transition-[border-color,transform] duration-200 hover:-translate-y-0.5 flex flex-col justify-between gap-6 ${
                        item.featured && solutionFilter === "all"
                          ? "lg:col-span-2"
                          : ""
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-zinc-400 mb-4">
                          <span>
                            {item.number}. {item.categoryLabel}
                          </span>
                          <span className="whitespace-nowrap">{item.tierMatch}</span>
                        </div>

                        <h3 className="font-display text-xl font-bold text-white tracking-tight">
                          {item.title}
                        </h3>
                        <p
                          className="text-xs font-medium mt-2"
                          style={{ color: accent.accent }}
                        >
                          {item.outcome}
                        </p>
                        <p className="text-sm text-zinc-400 mt-3 leading-relaxed max-w-2xl">
                          {item.description}
                        </p>
                      </div>

                      <p className="pt-4 border-t border-white/[0.06] text-xs text-zinc-300">
                        {item.highlights.join(" · ")}
                      </p>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>
          </section>

          {/* PRICING & OPERATIONAL COSTS */}
          <section
            id="harga"
            className="section-lit-border py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
          >
            <div className="max-w-7xl mx-auto">
              <Reveal className="max-w-2xl mb-12">
                <p className="text-xs font-medium text-zinc-400 mb-3">
                  Daftar Harga Transparan
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
                  Pilih Paket Sesuai Skala Kebutuhan Sistem Anda
                </h2>
                <p className="text-sm sm:text-base text-zinc-400 mt-3 leading-relaxed">
                  Seluruh paket mencakup penyesuaian identitas logo, panduan
                  penggunaan, dan garansi perbaikan bug 30 hari.
                </p>
              </Reveal>

              <StaggerGroup
                stagger={0.07}
                className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch"
              >
                {SERVICE_PACKAGES.map((pkg) => {
                  const pkgWa = buildWhatsappUrl(
                    brand.whatsappNumber,
                    `Halo ${brand.studioName}, saya tertarik dengan ${pkg.name} — ${pkg.subtitle} (${pkg.startPrice}). Mohon informasi lebih lanjut.`
                  );
                  return (
                    <StaggerItem key={pkg.id} className="flex">
                      <article
                        className={`w-full p-6 rounded-2xl border flex flex-col justify-between gap-6 transition-[transform,border-color] duration-200 hover:-translate-y-1 ${
                          pkg.recommended
                            ? "bg-[#15151a] border-white/25 hover:border-white/40"
                            : "bg-[#111114] border-white/[0.08] hover:border-white/20"
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs mb-4">
                            <span className="text-zinc-400">
                              {pkg.number}. {pkg.subtitle}
                            </span>
                            {pkg.recommended && (
                              <span
                                className="font-semibold whitespace-nowrap"
                                style={{ color: accent.accent }}
                              >
                                Best Seller
                              </span>
                            )}
                          </div>

                          <h3 className="font-display text-xl font-bold text-white">
                            {pkg.name}
                          </h3>

                          <div className="mt-4 pb-5 border-b border-white/[0.07]">
                            <p className="text-xs text-zinc-400">Mulai dari</p>
                            <p className="font-mono-num text-2xl font-bold text-white mt-1">
                              {pkg.startPrice}
                            </p>
                            <p className="text-xs text-zinc-500 mt-1">
                              {pkg.rangeText} · {pkg.timeline}
                            </p>
                          </div>

                          <p className="text-xs text-zinc-400 mt-4 leading-relaxed">
                            {pkg.summary}
                          </p>

                          <ul className="mt-5 space-y-2.5 text-xs text-zinc-300">
                            {pkg.features.map((feat) => (
                              <li key={feat} className="flex items-start gap-2.5">
                                <Check
                                  className="w-3.5 h-3.5 shrink-0 mt-0.5"
                                  style={{ color: accent.accent }}
                                />
                                <span className="leading-relaxed">{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="pt-4 border-t border-white/[0.06] space-y-3">
                          <p className="text-xs text-zinc-500">
                            Platform: <span className="text-zinc-300">{pkg.platformSupport}</span>
                          </p>
                          <a
                            href={pkgWa}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`group w-full h-10 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all duration-150 active:scale-[0.985] hover:opacity-92 ${
                              pkg.recommended ? "" : "border border-white/15 text-white hover:bg-white/[0.06]"
                            }`}
                            style={
                              pkg.recommended
                                ? { backgroundColor: accent.accent, color: accent.ink }
                                : undefined
                            }
                          >
                            Tanya {pkg.name}
                            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </a>
                        </div>
                      </article>
                    </StaggerItem>
                  );
                })}
              </StaggerGroup>

              {/* Separate Operational Costs Table */}
              <Reveal
                delay={0.08}
                className="mt-12 rounded-2xl bg-[#111114] border border-white/[0.08] overflow-hidden"
              >
                <div className="px-6 py-5 border-b border-white/[0.07]">
                  <h3 className="font-display text-lg font-bold text-white">
                    Biaya Operasional Opsional (Terpisah dari Jasa Pembuatan)
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1">
                    Kami memisahkan biaya jasa pembuatan dan biaya pihak ketiga agar
                    Anda memegang kendali penuh atas layanan yang benar-benar dipakai.
                  </p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="text-xs text-zinc-500 border-b border-white/[0.06]">
                        <th className="py-3 px-6 font-medium">Komponen</th>
                        <th className="py-3 px-4 font-medium">Kategori</th>
                        <th className="py-3 px-4 font-medium">Kisaran Biaya</th>
                        <th className="py-3 px-6 font-medium">Catatan</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06]">
                      {OPERATIONAL_COSTS.map((row) => (
                        <tr key={row.id} className="text-zinc-300">
                          <td className="py-4 px-6 font-medium text-white whitespace-nowrap">
                            {row.item}
                          </td>
                          <td className="py-4 px-4 text-xs text-zinc-400 whitespace-nowrap">
                            {row.category}
                          </td>
                          <td className="py-4 px-4 font-mono-num text-xs sm:text-sm text-white whitespace-nowrap">
                            {row.price}{" "}
                            <span className="text-zinc-500">{row.period}</span>
                          </td>
                          <td className="py-4 px-6 text-xs text-zinc-400 min-w-[260px]">
                            {row.note}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Reveal>
            </div>
          </section>

          {/* FINISHED APPS SANDBOX SHOWCASE */}
          <FinishedAppsShowcase brand={brand} />

          {/* INTERACTIVE PORTFOLIO */}
          <InteractivePortfolio brand={brand} />

          {/* VERIFIED TRANSACTION RECEIPTS (CENSORED) */}
          <TransactionProofSection brand={brand} />

          {/* TESTIMONIALS */}
          <ErrorBoundary>
            <TestimonialsSection brand={brand} />
          </ErrorBoundary>

          {/* COST SIMULATOR */}
          <CostSimulator brand={brand} />

          {/* PROCESS STEPS */}
          <section
            id="alur"
            className="py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
          >
            <div className="max-w-7xl mx-auto">
              <Reveal className="max-w-2xl mb-12">
                <p className="text-xs font-medium text-zinc-400 mb-3">
                  Alur Pengerjaan & Termin Aman
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
                  Dari Diskusi Pertama hingga Sistem Siap Dipakai Tim
                </h2>
              </Reveal>

              <StaggerGroup
                stagger={0.07}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
              >
                {PROCESS_STEPS.map((step, index) => {
                  const selected = index === activeStep;
                  return (
                    <StaggerItem key={step.num} className="flex">
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.985 }}
                        onClick={() => setActiveStep(index)}
                        className={`relative w-full text-left p-6 rounded-2xl border transition-colors duration-150 flex flex-col justify-between gap-5 ${
                          selected
                            ? "border-white/25"
                            : "bg-[#111114] border-white/[0.08] hover:border-white/20"
                        }`}
                      >
                        {selected && (
                          <motion.span
                            layoutId="process-active-bg"
                            transition={{ type: "spring", stiffness: 360, damping: 32 }}
                            className="absolute inset-0 rounded-2xl bg-[#15151a]"
                            aria-hidden="true"
                          />
                        )}
                        <div className="relative z-10">
                          <div className="flex items-center justify-between gap-2 mb-4">
                            <span
                              className="font-mono-num text-xl font-bold transition-colors duration-150"
                              style={{ color: selected ? accent.accent : "#71717a" }}
                            >
                              {step.num}
                            </span>
                            <span className="text-xs text-zinc-400">
                              {step.phase}
                            </span>
                          </div>
                          <h3 className="font-display text-base font-bold text-white">
                            {step.title}
                          </h3>
                          <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                            {step.description}
                          </p>
                        </div>
                        <p className="relative z-10 pt-3 border-t border-white/[0.06] text-xs text-zinc-300">
                          Output: {step.deliverable}
                        </p>
                      </motion.button>
                    </StaggerItem>
                  );
                })}
              </StaggerGroup>
            </div>
          </section>

          {/* FAQ */}
          <section
            id="faq"
            className="py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
          >
            <div className="max-w-4xl mx-auto">
              <Reveal className="mb-12">
                <p className="text-xs font-medium text-zinc-400 mb-3">
                  Pertanyaan Umum
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                  Hal yang Sering Ditanyakan Sebelum Memulai
                </h2>
              </Reveal>

              <Reveal delay={0.06}>
                <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                  {FAQ_ITEMS.map((item, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div key={item.q}>
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? null : idx)}
                          aria-expanded={isOpen}
                          className="w-full py-5 flex items-center justify-between gap-4 text-left group"
                        >
                          <span className="font-display text-base font-semibold text-white group-hover:text-zinc-200 transition-colors">
                            {item.q}
                          </span>
                          <ChevronDown
                            className={`w-5 h-5 text-zinc-400 shrink-0 transition-transform duration-200 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.22, ease: EASE_PRO }}
                              className="overflow-hidden"
                            >
                              <p className="pb-5 text-sm text-zinc-400 leading-relaxed max-w-3xl">
                                {item.a}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </Reveal>
            </div>
          </section>

          {/* CLOSING CTA */}
          <section className="section-lit-border relative py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06] overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[360px] opacity-65"
              style={{
                background:
                  "radial-gradient(ellipse 65% 55% at 50% 100%, rgba(56,189,248,0.16) 0%, rgba(37,99,235,0.08) 45%, transparent 78%)",
              }}
            />
            <Reveal className="relative z-10 max-w-4xl mx-auto text-center">
              <div className="flex justify-center mb-7">
                {brand.useCustomLogo && brand.horizontalLogoUrl ? (
                  <div className="inline-flex items-center justify-center bg-white rounded-2xl px-6 py-3.5 ring-1 ring-white/15">
                    <img
                      src={brand.horizontalLogoUrl}
                      alt={`Logo resmi ${brand.studioName}`}
                      referrerPolicy="no-referrer"
                      className="h-14 sm:h-16 w-auto object-contain"
                    />
                  </div>
                ) : (
                  <MonogramLogo
                    initials={brand.initials}
                    style={brand.logoStyle}
                    accentHex={accent.accent}
                    size={56}
                    logoUrl={brand.logoUrl}
                    useCustomLogo={brand.useCustomLogo}
                    alt={`Logo ${brand.studioName}`}
                  />
                )}
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
                Siap Punya Aplikasi Web atau APK dengan Identitas Instansi Anda?
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 mt-4 max-w-xl mx-auto leading-relaxed">
                Konsultasikan alur kerja bisnis, sekolah, koperasi, atau organisasi
                Anda secara gratis langsung bersama{" "}
                <strong className="text-white">{brand.studioName}</strong>.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <motion.a
                  href={heroWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.985 }}
                  className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-xl text-sm font-semibold whitespace-nowrap transition-opacity hover:opacity-92"
                  style={{ backgroundColor: accent.accent, color: accent.ink }}
                >
                  <MessageSquare className="w-4 h-4" />
                  Chat WhatsApp ({brand.whatsappNumber})
                </motion.a>
                <a
                  href="#simulasi"
                  className="group inline-flex items-center justify-center gap-2 h-12 px-5 rounded-xl border border-white/15 text-sm font-medium text-zinc-200 hover:bg-white/[0.05] whitespace-nowrap transition-colors"
                >
                  Hitung Estimasi Biaya
                  <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                </a>
              </div>
            </Reveal>
          </section>
        </main>

        {/* QUIET CENTERED FOOTER */}
        <footer className="section-lit-border relative z-10 border-t border-white/[0.08] py-14 px-4 sm:px-6 lg:px-8 bg-[#09090b]/70 backdrop-blur-sm">
          <div className="max-w-4xl mx-auto flex flex-col items-center text-center gap-7">
            <div className="flex flex-col items-center gap-3">
              <MonogramLogo
                initials={brand.initials}
                style={brand.logoStyle}
                accentHex={accent.accent}
                size={42}
                logoUrl={brand.logoUrl}
                useCustomLogo={brand.useCustomLogo}
                alt={`Logo ${brand.studioName}`}
              />
              <div>
                <p className="font-display text-sm font-bold tracking-wide text-white">
                  {brand.studioName}
                </p>
                <p className="text-xs text-zinc-400 mt-0.5">
                  {[brand.developerName, brand.city].filter(Boolean).join(" · ")}
                </p>
              </div>
            </div>

            <nav
              aria-label="Navigasi Footer"
              className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-zinc-400"
            >
              <a href="#layanan" className="hover:text-white transition-colors">
                Layanan
              </a>
              <a href="#harga" className="hover:text-white transition-colors">
                Harga
              </a>
              <a href="#aplikasi-jadi" className="hover:text-white transition-colors">
                Demo App
              </a>
              <a href="#simulasi" className="hover:text-white transition-colors">
                Simulasi
              </a>
              <a href="#faq" className="hover:text-white transition-colors">
                FAQ
              </a>
            </nav>

            <div
              aria-hidden="true"
              className="w-full max-w-lg h-px bg-gradient-to-r from-transparent via-white/[0.14] to-transparent"
            />

            <div className="flex flex-col items-center gap-2 text-xs">
              <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-zinc-300">
                {brand.email && (
                  <a
                    href={`mailto:${brand.email}`}
                    className="hover:text-white transition-colors"
                  >
                    {brand.email}
                  </a>
                )}
                {brand.email && (
                  <span className="text-zinc-600" aria-hidden="true">
                    ·
                  </span>
                )}
                <a
                  href={heroWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-num hover:text-white transition-colors"
                >
                  WhatsApp: {brand.whatsappNumber}
                </a>
              </p>

              <p className="text-zinc-500">
                © {new Date().getFullYear()} {brand.studioName}. Dikembangkan oleh{" "}
                {brand.developerName}.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
