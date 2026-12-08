import { useState } from "react";

const COLOR_MAP = {
  PM06: "#6E5A5F",
  PB04: "#B7847E",
  RR05: "#9E2A2B",
  DD07: "#5C4738",
  PB08: "#7D5A68",
  RM09: "#8A3B3B",
  NB10: "#2E3A4B",
  VM11: "#6B4C6E",
  PP07: "#6A567A",
  PP08: "#8B6F82",
  GR18: "#4B5D4E",
  SP01: "#8D9299",
  DD03: "#4A372B",
  NR09: "#6E352C",
  VN09: "#5C2C35",
  BLK: "#1E1E1E",
  HAV: "#7A4928",
  TOR: "#5E3A22",
  CRY: "#D6D3CD",
  SLV: "#A8ADB3",
  GLD: "#C5A059",
};

function resolveSwatchColor(variant) {
  if (variant?.hex) return variant.hex;
  const code = (variant?.colorCode || variant?.name || "").toUpperCase();
  const matchedKey = Object.keys(COLOR_MAP).find((key) => code.includes(key));
  return matchedKey ? COLOR_MAP[matchedKey] : "#3F3D3B";
}

function formatCaliber(size) {
  if (!size) return "";
  return String(size).replace(".", "□");
}

function buildBuyUrl(frame, variant) {
  const params = new URLSearchParams({
    frame: frame.id || frame.name || "",
    color: variant?.colorCode || frame.colorCode || "",
    shade: variant?.name || "",
  });
  return `/buy?${params.toString()}`;
}

export default function FrameCard({ frame }) {
  const rawVariants =
    Array.isArray(frame?.variants) && frame.variants.length > 0
      ? frame.variants
      : [
          {
            id: `${frame?.id || "frame"}-default`,
            name: frame?.colorName || frame?.colorCode || "Signature Finish",
            colorCode: frame?.colorCode,
            image: frame?.image,
          },
        ];

  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeIndex = selectedIndex < rawVariants.length ? selectedIndex : 0;
  const activeVariant = rawVariants[activeIndex];

  const displayImage = activeVariant.image || frame.image;
  const displayColorName =
    activeVariant.name || activeVariant.colorCode || frame.colorCode || "";
  const displayColorCode = activeVariant.colorCode || frame.colorCode || "";

  // Strip trailing color code from frame.name if present (e.g. "20148K PM06" -> "20148K")
  const cleanModelName = (frame.name || "")
    .replace(/\s+[A-Z]{2}\d{2}$/i, "")
    .trim();
  

  return (
    <article className="group flex flex-col bg-white border border-stone-200/70 hover:border-stone-300 transition-colors duration-300">
        
      
      <div className="relative aspect-16/10 w-full bg-white overflow-hidden flex items-center justify-center px-6 pt-8 pb-4">
        
        {displayImage ? (
          <a
            href={buildBuyUrl(frame, activeVariant)}
            aria-label={`Buy ${frame.name || "frame"} in ${displayColorName}`}
            className="w-full h-full flex items-center justify-center cursor-pointer"
          >
          <img
            src={displayImage}
            alt={`${cleanModelName} — ${displayColorName}`}
            loading="lazy"
            className="w-full h-full object-contain mix-blend-multiply select-none transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
          </a>
          
        ) : (
          <span className="text-[11px] uppercase tracking-[0.22em] text-stone-400">
            No Image
          </span>
        )}
        

        {/* Subtle Top Metadata (Caliber & Category) */}
        {frame.purpose && (
          <span className="absolute top-3 left-3.5 text-[10px] uppercase tracking-[0.2em] text-stone-400">
            {frame.purpose}
          </span>
        )}
        {frame.size && (
          <span className="absolute top-3 right-3.5 text-[10px] font-mono tracking-wider text-stone-400">
            {formatCaliber(frame.size)}
          </span>
        )}
         {/* Lens Feature Pills on Frame Stage */}

      </div>

      {/* Swatches & Variant Tag Directly Under Frame */}
      <div className="px-5 pt-1 pb-5 flex flex-col items-center text-center gap-3">
        {/* Active Variant Pill (like "PT03 LANZAROTE 1") */}
        <div className="min-h-5 flex items-center justify-center">
          <span className="px-2 py-0.5 bg-stone-900 text-white text-[10px] font-mono uppercase tracking-[0.14em]">
            {displayColorCode ? `${displayColorCode} ` : ""}
            {cleanModelName}
          </span>
        </div>

        {/* Swatch Row */}
        {rawVariants.length > 1 ? (
          <div
            role="radiogroup"
            aria-label={`Color options for ${cleanModelName}`}
            className="flex items-center justify-center gap-1.5"
          >
            {rawVariants.map((variant, idx) => {
              const isSelected = idx === activeIndex;
              const swatchHex = resolveSwatchColor(variant);
              const label =
                variant.name || variant.colorCode || `Option ${idx + 1}`;

              return (
                <button
                  key={variant.id ?? `${label}-${idx}`}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  aria-label={label}
                  title={label}
                  onClick={() => setSelectedIndex(idx)}
                  className="w-6 h-6 rounded-full flex items-center justify-center cursor-pointer focus:outline-none"
                >
                  <span
                    className={`w-3.5 h-3.5 rounded-full transition-all duration-200 ${
                      isSelected
                        ? "ring-1 ring-stone-900 ring-offset-2 ring-offset-white scale-110"
                        : "opacity-85 hover:opacity-100 hover:scale-105 border border-black/15"
                    }`}
                    style={{ backgroundColor: swatchHex }}
                  />
                </button>
              );
            })}
          </div>
        ) : (
          <div className="flex items-center justify-center gap-1.5 h-6">
            <span
              aria-hidden="true"
              className="w-3.5 h-3.5 rounded-full border border-black/15"
              style={{ backgroundColor: resolveSwatchColor(activeVariant) }}
            />
          </div>
        )}

        {/* Editorial Model Name & Shade Subtitle */}
        <div className="space-y-0.5 pt-0.5">
          {displayColorName && (
            <p className="text-[11px] text-stone-500 tracking-wide">
              {displayColorName}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}