import { useState } from "react";
import { LogoStyle, sanitizeInitials } from "../data/brandConfig";

interface MonogramLogoProps {
  initials: string;
  style?: LogoStyle;
  accentHex?: string;
  size?: number;
  logoUrl?: string;
  useCustomLogo?: boolean;
  alt?: string;
  className?: string;
}

export function MonogramLogo({
  initials,
  style = "frame",
  accentHex = "#38bdf8",
  size = 36,
  logoUrl = "/anvara-icon.png",
  useCustomLogo = true,
  alt = "Logo ANVARALABS",
  className = "",
}: MonogramLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (useCustomLogo && logoUrl && !imgFailed) {
    const radius = size >= 48 ? "rounded-xl" : "rounded-lg";
    const pad = size >= 48 ? "p-1" : "p-0.5";
    return (
      <span
        className={`inline-flex items-center justify-center bg-white ${radius} ${pad} overflow-hidden shrink-0 ring-1 ring-white/15 ${className}`}
        style={{ width: size, height: size }}
      >
        <img
          src={logoUrl}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-contain"
        />
      </span>
    );
  }

  const safe = sanitizeInitials(initials);
  const fontSize = safe.length === 1 ? 54 : safe.length === 2 ? 41 : 30;
  const letterSpacing = safe.length >= 3 ? "-0.04em" : "-0.05em";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 128 128"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      {style === "hex" && (
        <>
          <rect width="128" height="128" rx="28" fill="#0d0d10" />
          <polygon
            points="64,14 108,39 108,89 64,114 20,89 20,39"
            fill="#141418"
            stroke={accentHex}
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <polygon
            points="64,26 97,45 97,83 64,102 31,83 31,45"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </>
      )}

      {style === "slash" && (
        <>
          <rect
            x="6"
            y="6"
            width="116"
            height="116"
            rx="26"
            fill="#0d0d10"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="3"
          />
          <line
            x1="28"
            y1="100"
            x2="100"
            y2="28"
            stroke={accentHex}
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.35"
          />
          <rect x="18" y="18" width="18" height="4" rx="2" fill={accentHex} />
          <rect x="18" y="18" width="4" height="18" rx="2" fill={accentHex} />
          <rect x="92" y="106" width="18" height="4" rx="2" fill={accentHex} />
          <rect x="106" y="92" width="4" height="18" rx="2" fill={accentHex} />
        </>
      )}

      {style === "frame" && (
        <>
          <rect
            x="6"
            y="6"
            width="116"
            height="116"
            rx="28"
            fill="#111114"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="3"
          />
          <rect
            x="16"
            y="16"
            width="96"
            height="96"
            rx="20"
            stroke={accentHex}
            strokeWidth="2.5"
            opacity="0.85"
          />
          <circle cx="99" cy="29" r="5" fill={accentHex} />
        </>
      )}

      <text
        x="64"
        y="66"
        textAnchor="middle"
        dominantBaseline="central"
        fill="#FFFFFF"
        fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
        fontWeight="800"
        fontSize={fontSize}
        style={{ letterSpacing }}
      >
        {safe}
      </text>
    </svg>
  );
}
