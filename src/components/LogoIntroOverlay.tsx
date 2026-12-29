import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandConfig } from "../data/brandConfig";
import { MonogramLogo } from "./MonogramLogo";
import { EASE_PRO } from "./MotionPrimitives";

interface LogoIntroOverlayProps {
  brand: BrandConfig;
  accentHex: string;
}

const INTRO_DURATION_MS = 1650;

export function LogoIntroOverlay({ brand, accentHex }: LogoIntroOverlayProps) {
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, INTRO_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [visible]);

  const letters = brand.studioName.split("");

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="anvara-intro-splash"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.025,
            transition: { duration: 0.48, ease: EASE_PRO },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#09090b] overflow-hidden select-none"
          aria-label={`Memuat ${brand.studioName}`}
        >
          {/* Ambient radial glow matching ANVARALABS sky-cobalt & royal navy */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.75 }}
            animate={{ opacity: 1, scale: 1.08 }}
            transition={{ duration: 0.9, ease: EASE_PRO }}
            className="absolute w-[520px] h-[520px] rounded-full blur-[110px] pointer-events-none"
            style={{
              background: `radial-gradient(circle at center, ${accentHex}29 0%, rgba(37,99,235,0.14) 45%, transparent 72%)`,
            }}
          />

          {/* Subtle architectural crosshair & center ring */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.82 }}
            animate={{ opacity: [0, 0.7, 0.35], scale: [0.82, 1.04, 1.12] }}
            transition={{ duration: 1.35, ease: EASE_PRO }}
            className="absolute w-52 h-52 rounded-full border border-white/[0.08] pointer-events-none"
          />

          <div className="relative z-10 flex flex-col items-center px-6 text-center">
            {/* Animated Official Icon Emblem */}
            <motion.div
              initial={{ opacity: 0, scale: 0.72, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_PRO }}
              className="relative"
            >
              {/* Soft outer rim light */}
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: [0, 0.85, 0.45], scale: [0.9, 1.15, 1.25] }}
                transition={{ duration: 1.2, ease: EASE_PRO }}
                className="absolute -inset-3 rounded-3xl blur-md pointer-events-none"
                style={{ backgroundColor: `${accentHex}33` }}
              />

              <div className="relative rounded-2xl overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.65)] ring-1 ring-white/20">
                <MonogramLogo
                  initials={brand.initials}
                  style={brand.logoStyle}
                  accentHex={accentHex}
                  size={84}
                  logoUrl={brand.logoUrl}
                  useCustomLogo={brand.useCustomLogo}
                  alt={`Logo ${brand.studioName}`}
                />

                {/* Glossy light sweep across the emblem */}
                <motion.span
                  aria-hidden="true"
                  initial={{ x: "-130%" }}
                  animate={{ x: "160%" }}
                  transition={{ duration: 0.8, delay: 0.32, ease: EASE_PRO }}
                  className="pointer-events-none absolute inset-y-0 w-10 -skew-x-12 bg-gradient-to-r from-transparent via-white/75 to-transparent"
                />
              </div>
            </motion.div>

            {/* Staggered Wordmark Reveal */}
            <div className="mt-6 flex items-center justify-center overflow-hidden">
              {letters.map((char, idx) => (
                <motion.span
                  key={`${char}-${idx}`}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.38,
                    delay: 0.24 + idx * 0.032,
                    ease: EASE_PRO,
                  }}
                  className="font-display text-2xl sm:text-3xl font-extrabold tracking-[0.14em] text-white inline-block"
                >
                  {char}
                </motion.span>
              ))}
            </div>

            {/* Quiet descriptor line */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.56, ease: EASE_PRO }}
              className="mt-2 font-mono-num text-xs text-zinc-400 tracking-wide"
            >
              Web · Android APK · Sistem AI
            </motion.p>

            {/* Sleek precision loading hairline */}
            <div
              aria-hidden="true"
              className="mt-6 w-40 h-[2px] rounded-full bg-white/10 overflow-hidden"
            >
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: (INTRO_DURATION_MS - 180) / 1000,
                  delay: 0.1,
                  ease: EASE_PRO,
                }}
                className="h-full w-full origin-left rounded-full"
                style={{ backgroundColor: accentHex }}
              />
            </div>
          </div>

          {/* Subtle skip affordance for returning visitors */}
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            whileHover={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.25 }}
            onClick={() => setVisible(false)}
            className="absolute bottom-7 text-xs font-medium text-zinc-400 hover:text-white px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
          >
            Lewati
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
