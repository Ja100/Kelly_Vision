import { useState } from "react";
import { ArrowLeft, Check, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { FRAME_ITEMS } from "../data/eyewearData";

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

const LENS_OPTIONS = [
  { id: "frame-only", label: "Frame Only (Demo Lenses)", note: "Ready for your optician" },
  { id: "blue-light", label: "Blue-Light Filter", note: "Digital screen protection" },
  { id: "anti-glare", label: "Anti-Reflective Clear", note: "Crystal clarity & UV shield" },
];

function resolveSwatchHex(variant, fallbackCode) {
  if (variant?.hex) return variant.hex;
  const code = (variant?.colorCode || fallbackCode || "").toUpperCase();
  const matchedKey = Object.keys(COLOR_MAP).find((key) => code.includes(key));
  return matchedKey ? COLOR_MAP[matchedKey] : "#3F3D3B";
}

function parseCaliber(size) {
  if (!size) return { lens: "—", bridge: "—" };
  const parts = String(size).split(/[□.]/);
  return {
    lens: parts[0] || "—",
    bridge: parts[1] || "—",
  };
}

export default function BuyPage() {
  const params = new URLSearchParams(window.location.search);
  const frameParam = params.get("frame");
  const colorParam = params.get("color");

  const matchedFrame =
    FRAME_ITEMS.find(
      (item) =>
        item.id?.toLowerCase() === frameParam?.toLowerCase() ||
        item.name?.toLowerCase() === frameParam?.toLowerCase()
    ) || FRAME_ITEMS[0];

  const cleanModelName = (matchedFrame?.name || "")
    .replace(/\s+[A-Z]{2}\d{2}$/i, "")
    .trim();

  const variants =
    Array.isArray(matchedFrame?.variants) && matchedFrame.variants.length > 0
      ? matchedFrame.variants
      : [
          {
            id: `${matchedFrame?.id || "frame"}-default`,
            name: matchedFrame?.colorName || matchedFrame?.colorCode || "Signature Finish",
            colorCode: matchedFrame?.colorCode,
            image: matchedFrame?.image,
          },
        ];

  const initialIndex = Math.max(
    0,
    variants.findIndex(
      (v) => v.colorCode?.toLowerCase() === colorParam?.toLowerCase()
    )
  );

  const selectionKey = `${frameParam ?? ""}::${colorParam ?? ""}::${initialIndex}`;
  const [selectionState, setSelectionState] = useState({
    key: selectionKey,
    variantIdx: initialIndex,
    reserved: false,
  });
  const [selectedLens, setSelectedLens] = useState(LENS_OPTIONS[0].id);

  const isSameSelection = selectionState.key === selectionKey;
  const selectedVariantIdx = isSameSelection ? selectionState.variantIdx : initialIndex;
  const reserved = isSameSelection ? selectionState.reserved : false;

  const setSelectedVariantIdx = (nextIdx) => {
    setSelectionState({
      key: selectionKey,
      variantIdx: nextIdx,
      reserved: false,
    });
  };

  const setReserved = (nextReserved) => {
    setSelectionState((prev) => ({
      key: selectionKey,
      variantIdx: prev.key === selectionKey ? prev.variantIdx : initialIndex,
      reserved: nextReserved,
    }));
  };

  const activeVariant = variants[selectedVariantIdx] || variants[0];
  const activeImage = activeVariant?.image || matchedFrame?.image;
  const activeShadeName =
    activeVariant?.name || activeVariant?.colorCode || matchedFrame?.colorCode || "Signature";
  const activeColorCode = activeVariant?.colorCode || matchedFrame?.colorCode || "";
  const caliber = parseCaliber(matchedFrame?.size);

  const handleBack = (e) => {
    e.preventDefault();
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.assign("/");
    }
  };

  return (
    <section className="min-h-screen bg-[#FAF8F5] text-stone-900">
      {/* Top Boutique Navigation Strip */}
      <div className="border-b border-stone-200/80 bg-white/90 backdrop-blur-xs">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <a
            href="/"
            onClick={handleBack}
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-stone-600 hover:text-stone-950 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Collection</span>
          </a>

          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-stone-400">
            {cleanModelName} {activeColorCode ? `· ${activeColorCode}` : ""}
          </span>
        </div>
      </div>

      {/* Main Two-Column Luxury Showcase */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left: Seamless Gallery Stage */}
        <div className="lg:col-span-7 bg-white border border-stone-200/80 p-8 sm:p-14 flex flex-col items-center justify-between min-h-85 sm:min-h-115 relative">
          <div className="w-full flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-stone-400">
            <span>{matchedFrame?.purpose || "Optical Atelier"}</span>
            <span>{matchedFrame?.size ? `${matchedFrame.size.replace(".", "□")} mm` : ""}</span>
          </div>

          <div className="my-auto py-8 w-full flex items-center justify-center">
            {activeImage ? (
              <img
                src={activeImage}
                alt={`${cleanModelName} — ${activeShadeName}`}
                className="max-h-64 sm:max-h-80 w-auto object-contain mix-blend-multiply select-none transition-all duration-300"
              />
            ) : (
              <span className="text-xs uppercase tracking-[0.22em] text-stone-400">
                No Image Available
              </span>
            )}
          </div>

          <div className="w-full flex items-center justify-center">
            <span className="px-2.5 py-1 bg-stone-900 text-white text-[10px] font-mono uppercase tracking-[0.16em]">
              {activeColorCode ? `${activeColorCode} ` : ""}
              {cleanModelName}
            </span>
          </div>
        </div>

        {/* Right: Editorial Details, Swatches & Reservation */}
        <div className="lg:col-span-5 space-y-7">
          <div className="space-y-2 border-b border-stone-200/80 pb-6">
            <p className="text-[11px] uppercase tracking-[0.24em] text-stone-400">
              Edition Selection
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-stone-900">
              {cleanModelName}
            </h1>
            <p className="text-sm text-stone-600">
              Finish: <span className="text-stone-900 font-medium">{activeShadeName}</span>
            </p>
          </div>

          {/* Swatch Selector */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="uppercase tracking-[0.18em] text-stone-500">
                Colorway
              </span>
              <span className="font-mono text-stone-400">{activeColorCode}</span>
            </div>

            <div className="flex items-center gap-2.5">
              {variants.map((variant, idx) => {
                const isSelected = idx === selectedVariantIdx;
                const hex = resolveSwatchHex(variant, matchedFrame?.colorCode);
                const label = variant.name || variant.colorCode || `Option ${idx + 1}`;

                return (
                  <button
                    key={variant.id ?? `${label}-${idx}`}
                    type="button"
                    onClick={() => setSelectedVariantIdx(idx)}
                    aria-label={label}
                    title={label}
                    className="w-7 h-7 rounded-full flex items-center justify-center cursor-pointer focus:outline-none"
                  >
                    <span
                      className={`w-4 h-4 rounded-full transition-all duration-200 ${
                        isSelected
                          ? "ring-1 ring-stone-900 ring-offset-2 ring-offset-[#FAF8F5] scale-110"
                          : "border border-black/15 opacity-80 hover:opacity-100"
                      }`}
                      style={{ backgroundColor: hex }}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Lens Configuration */}
          <div className="space-y-2.5">
            <span className="block text-xs uppercase tracking-[0.18em] text-stone-500">
              Lens Option
            </span>

            <div className="space-y-2">
              {LENS_OPTIONS.map((option) => {
                const active = selectedLens === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => {
                      setSelectedLens(option.id);
                      setReserved(false);
                    }}
                    className={`w-full text-left px-4 py-3 border transition-colors flex items-center justify-between cursor-pointer ${
                      active
                        ? "border-stone-900 bg-white"
                        : "border-stone-200 bg-[#FAF8F5] hover:border-stone-300"
                    }`}
                  >
                    <div>
                      <p className="text-xs sm:text-[13px] font-medium text-stone-900">
                        {option.label}
                      </p>
                      <p className="text-[11px] text-stone-500">{option.note}</p>
                    </div>
                    {active && <Check className="w-4 h-4 text-stone-900 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dimensions Grid */}
          {matchedFrame?.size && (
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="bg-white border border-stone-200/80 px-4 py-3">
                <p className="text-[10px] uppercase tracking-[0.18em] text-stone-400">
                  Lens Width
                </p>
                <p className="font-mono text-sm text-stone-900 mt-0.5">
                  {caliber.lens} mm
                </p>
              </div>
              <div className="bg-white border border-stone-200/80 px-4 py-3">
                <p className="text-[10px] uppercase tracking-[0.18em] text-stone-400">
                  Bridge
                </p>
                <p className="font-mono text-sm text-stone-900 mt-0.5">
                  {caliber.bridge} mm
                </p>
              </div>
            </div>
          )}

          {/* Primary Action */}
          <div className="space-y-3 pt-2">
            <button
              type="button"
              onClick={() => setReserved(true)}
              className="w-full py-4 px-6 bg-stone-900 hover:bg-stone-800 text-white text-xs uppercase tracking-[0.22em] font-medium transition-colors cursor-pointer"
            >
              {reserved ? "Selection Ready for Checkout" : "Request / Reserve Frame"}
            </button>

            {reserved && (
              <p className="text-xs text-stone-700 bg-white border border-stone-300 px-4 py-3">
                Selected <span className="font-medium">{cleanModelName}</span> ({activeShadeName}) with{" "}
                <span className="font-medium">
                  {LENS_OPTIONS.find((l) => l.id === selectedLens)?.label}
                </span>
                .
              </p>
            )}
          </div>

          {/* Luxury Service Guarantees */}
          <div className="pt-4 border-t border-stone-200/80 grid grid-cols-1 sm:grid-cols-3 gap-3 text-[11px] text-stone-500">
            <div className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-stone-700 shrink-0" />
              <span>Hard case & cloth</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-stone-700 shrink-0" />
              <span>Authentic finish</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="w-3.5 h-3.5 text-stone-700 shrink-0" />
              <span>Careful dispatch</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}