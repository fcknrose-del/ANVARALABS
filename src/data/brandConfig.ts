export type LogoStyle = "frame" | "hex" | "slash";
export type AccentId = "sky" | "emerald" | "amber" | "indigo";

export interface AccentPreset {
  id: AccentId;
  label: string;
  accent: string;
  strong: string;
  ink: string;
  soft: string;
  border: string;
}

export const ACCENT_PRESETS: AccentPreset[] = [
  {
    id: "sky",
    label: "Cobalt Sky",
    accent: "#38bdf8",
    strong: "#0ea5e9",
    ink: "#04131c",
    soft: "rgba(56, 189, 248, 0.12)",
    border: "rgba(56, 189, 248, 0.35)",
  },
  {
    id: "emerald",
    label: "Mineral Teal",
    accent: "#34d399",
    strong: "#10b981",
    ink: "#041711",
    soft: "rgba(52, 211, 153, 0.12)",
    border: "rgba(52, 211, 153, 0.35)",
  },
  {
    id: "amber",
    label: "Warm Gold",
    accent: "#fbbf24",
    strong: "#f59e0b",
    ink: "#1c1202",
    soft: "rgba(251, 191, 36, 0.12)",
    border: "rgba(251, 191, 36, 0.35)",
  },
  {
    id: "indigo",
    label: "Slate Indigo",
    accent: "#818cf8",
    strong: "#6366f1",
    ink: "#0b0a20",
    soft: "rgba(129, 140, 248, 0.14)",
    border: "rgba(129, 140, 248, 0.38)",
  },
];

export interface BrandConfig {
  initials: string;
  studioName: string;
  developerName: string;
  roleLabel: string;
  tagline: string;
  whatsappNumber: string;
  email: string;
  city: string;
  logoStyle: LogoStyle;
  accentId: AccentId;
  useCustomLogo: boolean;
  logoUrl: string;
  horizontalLogoUrl: string;
}

/**
 * Satu file pusat identitas resmi ANVARALABS.
 * Perubahan sementara juga dapat diuji melalui panel "Atur Identitas & Logo" di footer.
 */
export const DEFAULT_BRAND: BrandConfig = {
  initials: "AL",
  studioName: "ANVARALABS",
  developerName: "ANVARA",
  roleLabel: "Pengembang Aplikasi Web & Android APK",
  tagline:
    "Merancang aplikasi web kustom, aplikasi Android (APK), sistem instansi, dan otomasi AI yang rapi, cepat, serta langsung siap dipakai tim Anda.",
  whatsappNumber: "0881-0368-70393",
  email: "cwfbusines@gmail.com",
  city: "Cianjur",
  logoStyle: "frame",
  accentId: "sky",
  useCustomLogo: true,
  logoUrl: "/anvara-icon.png",
  horizontalLogoUrl: "/anvara-horizontal.png",
};

const BRAND_STORAGE_KEY = "anvaralabs_brand_identity_v4";

export function loadBrandConfig(): BrandConfig {
  try {
    const raw = localStorage.getItem(BRAND_STORAGE_KEY);
    if (!raw) return DEFAULT_BRAND;
    const parsed = JSON.parse(raw) as Partial<BrandConfig>;
    return {
      initials: sanitizeInitials(parsed.initials || DEFAULT_BRAND.initials),
      studioName: (parsed.studioName || DEFAULT_BRAND.studioName).trim().slice(0, 32),
      developerName: (parsed.developerName || DEFAULT_BRAND.developerName).trim().slice(0, 40),
      roleLabel: (parsed.roleLabel || DEFAULT_BRAND.roleLabel).trim().slice(0, 56),
      tagline: (parsed.tagline || DEFAULT_BRAND.tagline).trim().slice(0, 220),
      whatsappNumber: (parsed.whatsappNumber || DEFAULT_BRAND.whatsappNumber).trim().slice(0, 24),
      email: typeof parsed.email === "string" ? parsed.email.trim().slice(0, 64) : DEFAULT_BRAND.email,
      city: (parsed.city || DEFAULT_BRAND.city).trim().slice(0, 40),
      logoStyle: isValidLogoStyle(parsed.logoStyle) ? parsed.logoStyle : DEFAULT_BRAND.logoStyle,
      accentId: isValidAccentId(parsed.accentId) ? parsed.accentId : DEFAULT_BRAND.accentId,
      useCustomLogo: typeof parsed.useCustomLogo === "boolean" ? parsed.useCustomLogo : DEFAULT_BRAND.useCustomLogo,
      logoUrl: parsed.logoUrl || DEFAULT_BRAND.logoUrl,
      horizontalLogoUrl: parsed.horizontalLogoUrl || DEFAULT_BRAND.horizontalLogoUrl,
    };
  } catch {
    return DEFAULT_BRAND;
  }
}

export function saveBrandConfig(config: BrandConfig): void {
  try {
    localStorage.setItem(BRAND_STORAGE_KEY, JSON.stringify(config));
  } catch {
    // Ignore quota errors
  }
}

export function clearBrandConfig(): void {
  try {
    localStorage.removeItem(BRAND_STORAGE_KEY);
  } catch {
    // Ignore
  }
}

export function sanitizeInitials(input: string): string {
  const cleaned = input.replace(/[^a-zA-Z0-9&.]/g, "").toUpperCase().slice(0, 3);
  return cleaned || "AL";
}

function isValidLogoStyle(val: unknown): val is LogoStyle {
  return val === "frame" || val === "hex" || val === "slash";
}

function isValidAccentId(val: unknown): val is AccentId {
  return val === "sky" || val === "emerald" || val === "amber" || val === "indigo";
}

export function getAccentPreset(id: AccentId): AccentPreset {
  return ACCENT_PRESETS.find((item) => item.id === id) || ACCENT_PRESETS[0];
}

export function normalizeWhatsappDigits(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (!digits) return "62881036870393";
  if (digits.startsWith("62")) return digits;
  if (digits.startsWith("0")) return `62${digits.slice(1)}`;
  return `62${digits}`;
}

export function buildWhatsappUrl(phone: string, message: string): string {
  const digits = normalizeWhatsappDigits(phone);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildLogoSvgMarkup(
  initials: string,
  style: LogoStyle,
  accentHex: string,
  size = 128
): string {
  const safe = sanitizeInitials(initials).replace(/&/g, "&amp;");
  const fontSize = safe.length === 1 ? 56 : safe.length === 2 ? 42 : 31;
  const letterSpacing = safe.length >= 3 ? -1 : -1.5;

  if (style === "hex") {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 128 128" fill="none">
  <rect width="128" height="128" rx="28" fill="#09090B"/>
  <polygon points="64,14 108,39 108,89 64,114 20,89 20,39" fill="#111114" stroke="${accentHex}" stroke-width="5" stroke-linejoin="round"/>
  <polygon points="64,26 97,45 97,83 64,102 31,83 31,45" stroke="rgba(255,255,255,0.14)" stroke-width="1.5" stroke-linejoin="round"/>
  <text x="64" y="67" text-anchor="middle" dominant-baseline="central" fill="#F4F4F5" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-weight="800" font-size="${fontSize}" letter-spacing="${letterSpacing}">${safe}</text>
</svg>`;
  }

  if (style === "slash") {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 128 128" fill="none">
  <rect x="6" y="6" width="116" height="116" rx="26" fill="#09090B" stroke="rgba(255,255,255,0.14)" stroke-width="3"/>
  <line x1="26" y1="102" x2="102" y2="26" stroke="${accentHex}" stroke-width="4" stroke-linecap="round" opacity="0.35"/>
  <rect x="18" y="18" width="18" height="4" rx="2" fill="${accentHex}"/>
  <rect x="18" y="18" width="4" height="18" rx="2" fill="${accentHex}"/>
  <rect x="92" y="106" width="18" height="4" rx="2" fill="${accentHex}"/>
  <rect x="106" y="92" width="4" height="18" rx="2" fill="${accentHex}"/>
  <text x="64" y="67" text-anchor="middle" dominant-baseline="central" fill="#FFFFFF" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-weight="800" font-size="${fontSize}" letter-spacing="${letterSpacing}">${safe}</text>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 128 128" fill="none">
  <rect x="6" y="6" width="116" height="116" rx="28" fill="#0D0D10" stroke="rgba(255,255,255,0.16)" stroke-width="3"/>
  <rect x="16" y="16" width="96" height="96" rx="20" stroke="${accentHex}" stroke-width="2.5" opacity="0.8"/>
  <circle cx="100" cy="28" r="5" fill="${accentHex}"/>
  <text x="64" y="67" text-anchor="middle" dominant-baseline="central" fill="#FFFFFF" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-weight="800" font-size="${fontSize}" letter-spacing="${letterSpacing}">${safe}</text>
</svg>`;
}
