import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { BrandConfig, buildWhatsappUrl, getAccentPreset } from "../data/brandConfig";
import { MonogramLogo } from "./MonogramLogo";
import { EASE_PRO } from "./MotionPrimitives";

interface NavbarProps {
  brand: BrandConfig;
}

const NAV_LINKS = [
  { href: "#layanan", label: "Layanan" },
  { href: "#harga", label: "Harga" },
  { href: "#aplikasi-jadi", label: "Demo App" },
  { href: "#simulasi", label: "Simulasi" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar({ brand }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const accent = getAccentPreset(brand.accentId);
  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const waHref = buildWhatsappUrl(
    brand.whatsappNumber,
    `Halo ${brand.studioName}, saya ingin konsultasi pembuatan aplikasi Web atau Android APK.`
  );

  return (
    <header
      className={`sticky top-0 z-40 h-16 transition-colors duration-200 border-b ${
        scrolled
          ? "bg-[#09090b]/92 backdrop-blur-md border-white/[0.08]"
          : "bg-[#09090b]/75 backdrop-blur-sm border-white/[0.05]"
      }`}
    >
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 text-white focus-visible:rounded-lg"
        >
          <MonogramLogo
            initials={brand.initials}
            style={brand.logoStyle}
            accentHex={accent.accent}
            size={34}
            logoUrl={brand.logoUrl}
            useCustomLogo={brand.useCustomLogo}
            alt={`Logo ${brand.studioName}`}
          />
          <span className="font-display font-bold text-base tracking-tight text-white">
            {brand.studioName}
          </span>
        </a>

        {/* Zone 2: 5 single-line nav links */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-400"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 hover:text-white transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center h-9 px-4 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-90"
            style={{
              backgroundColor: accent.accent,
              color: accent.ink,
            }}
          >
            Konsultasi WA
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/10 text-zinc-200 hover:bg-white/5 transition-colors"
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Subtle scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px h-[2px] origin-left pointer-events-none"
        style={{ scaleX: progressScale, backgroundColor: accent.accent, opacity: scrolled ? 0.85 : 0 }}
      />

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-[#0e0e11] border-b border-white/10 px-4 py-4"
          >
            <nav aria-label="Navigasi Mobile" className="flex flex-col gap-1">
              {NAV_LINKS.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: index * 0.035, ease: EASE_PRO }}
                  className="py-2.5 px-3 rounded-lg text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/[0.04] transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center h-11 px-4 rounded-lg text-sm font-semibold"
                style={{
                  backgroundColor: accent.accent,
                  color: accent.ink,
                }}
              >
                Konsultasi via WhatsApp
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
