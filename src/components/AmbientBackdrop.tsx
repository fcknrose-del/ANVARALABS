import { useEffect, useRef } from "react";

interface AmbientBackdropProps {
  accentHex?: string;
}

export function AmbientBackdrop({ accentHex = "#38bdf8" }: AmbientBackdropProps) {
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = spotlightRef.current;
    if (!el || typeof window === "undefined") return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (prefersReduced || !isFinePointer) return;

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.25;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.07;
      currentY += (targetY - currentY) * 0.07;
      el.style.transform = `translate3d(${currentX - 360}px, ${currentY - 360}px, 0)`;
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none"
    >
      {/* Top-right primary sky-cobalt ambient dome */}
      <div
        className="ambient-orb-a absolute -top-[22%] -right-[12%] w-[72vw] max-w-[980px] aspect-square rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle at center, rgba(56,189,248,0.16) 0%, rgba(14,165,233,0.08) 42%, transparent 72%)",
        }}
      />

      {/* Mid-left deep royal navy-indigo counterweight */}
      <div
        className="ambient-orb-b absolute top-[22%] -left-[18%] w-[68vw] max-w-[920px] aspect-square rounded-full blur-[130px]"
        style={{
          background:
            "radial-gradient(circle at center, rgba(37,99,235,0.14) 0%, rgba(29,78,216,0.06) 45%, transparent 72%)",
        }}
      />

      {/* Lower horizon cool slate-cyan pool */}
      <div
        className="ambient-orb-c absolute -bottom-[28%] left-[18%] w-[78vw] max-w-[1080px] h-[60vh] rounded-full blur-[140px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(14,165,233,0.12) 0%, rgba(30,58,138,0.08) 46%, transparent 76%)",
        }}
      />

      {/* Diagonal soft lighting sheen sweeping slowly across the canvas */}
      <div
        className="ambient-beam absolute top-0 left-0 w-[120vw] h-[42vh] blur-[80px]"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(56,189,248,0.08) 45%, rgba(255,255,255,0.04) 50%, rgba(37,99,235,0.06) 55%, transparent 100%)",
        }}
      />

      {/* Smooth cursor-following ambient spotlight (desktop only) */}
      <div
        ref={spotlightRef}
        className="hidden lg:block fixed top-0 left-0 w-[720px] h-[720px] rounded-full blur-[110px] opacity-80"
        style={{
          background: `radial-gradient(circle at center, ${accentHex}16 0%, ${accentHex}07 40%, transparent 72%)`,
          willChange: "transform",
        }}
      />

      {/* Subtle top vignette keeping header & edges grounded */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 70% at 50% 0%, transparent 35%, rgba(9,9,11,0.58) 100%)",
        }}
      />
    </div>
  );
}
