import { useEffect, useState } from "react";
import { Search, LocateFixed, X, MapPin } from "lucide-react";

const FILTER_OPTIONS = ["Optics", "Solar", "Urban", "Collab"];

const SAMPLE_CLUSTERS = [
  { id: "c1", count: 14, top: "28%", left: "34%", label: "Kigali North" },
  { id: "c2", count: 27, top: "46%", left: "52%", label: "Kigali Central" },
  { id: "c3", count: 9, top: "62%", left: "68%", label: "Kigali East" },
  { id: "c4", count: 19, top: "38%", left: "74%", label: "Remera & Airport" },
  { id: "c5", count: 6, top: "68%", left: "41%", label: "Nyarugenge" },
];

export default function StoreLocator({ isOpen, onClose }) {
  const [addressQuery, setAddressQuery] = useState("");
  const [selectedFilters, setSelectedFilters] = useState([]);
  const [activeCluster, setActiveCluster] = useState(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleFilter = (item) => {
    setSelectedFilters((prev) =>
      prev.includes(item) ? prev.filter((f) => f !== item) : [...prev, item]
    );
  };

  const handleReset = () => {
    setAddressQuery("");
    setSelectedFilters([]);
    setActiveCluster(null);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Store Locator"
      className="fixed inset-0 z-50 flex flex-col bg-white"
    >
      {/* Top Header Bar */}
      <header className="h-16 px-4 sm:px-8 bg-white border-b border-stone-200 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2.5">
          <MapPin className="w-4 h-4 text-[#A62626]" />
          <span className="text-xs font-medium uppercase tracking-[0.22em] text-stone-900">
            Store Locator
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close store locator"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-stone-600 hover:text-stone-950 border border-stone-200 hover:border-stone-400 transition-colors cursor-pointer"
        >
          <span>Close</span>
          <X className="w-3.5 h-3.5" />
        </button>
      </header>

      {/* Full-Viewport Interactive Map Canvas */}
      <div className="relative flex-1 w-full overflow-hidden bg-[#DCEEEB]">
        {/* Embedded OpenStreetMap Viewport (No API Key Needed) */}
        <iframe
          title="Store Locator Map"
          src="https://www.openstreetmap.org/export/embed.html?bbox=30.0350%2C-1.9850%2C30.1550%2C-1.9050&layer=mapnik"
          className="w-full h-full border-0 pointer-events-auto"
          loading="lazy"
        />

        {/* Floating Top-Left Search & Filter Panel (Morel Style) */}
        <div className="absolute top-4 left-4 right-4 sm:right-auto sm:w-82.5 z-10 space-y-2.5">
          {/* Address Input Box */}
          <div className="bg-white border border-stone-900 shadow-sm flex items-center px-3.5 h-11">
            <Search className="w-4 h-4 text-stone-500 shrink-0" />
            <input
              type="text"
              value={addressQuery}
              onChange={(e) => setAddressQuery(e.target.value)}
              placeholder="Enter an address"
              className="w-full px-3 text-xs sm:text-[13px] text-stone-900 placeholder:text-stone-400 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setAddressQuery("Kigali, Rwanda")}
              title="Use current location"
              aria-label="Use current location"
              className="p-1 text-stone-700 hover:text-stone-950 transition-colors cursor-pointer"
            >
              <LocateFixed className="w-4 h-4" />
            </button>
          </div>

          {/* Filter Box */}
          <div className="bg-white border border-stone-900 shadow-sm p-3.5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-stone-900">
                Filter by:
              </span>
              <button
                type="button"
                onClick={handleReset}
                className="text-[11px] underline underline-offset-2 text-stone-600 hover:text-stone-950 cursor-pointer"
              >
                Reset
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {FILTER_OPTIONS.map((filter) => {
                const isActive = selectedFilters.includes(filter);
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => toggleFilter(filter)}
                    className={`px-2.5 py-2 text-[11px] tracking-wide text-center transition-colors cursor-pointer ${
                      isActive
                        ? "bg-stone-900 text-white font-medium"
                        : "bg-[#F5F4F2] text-stone-800 hover:bg-stone-200/80"
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Crimson Cluster Pins Overlay */}
        <div className="pointer-events-none absolute inset-0">
          {SAMPLE_CLUSTERS.map((cluster) => {
            const isSelected = activeCluster?.id === cluster.id;
            return (
              <button
                key={cluster.id}
                type="button"
                onClick={() => setActiveCluster(cluster)}
                style={{ top: cluster.top, left: cluster.left }}
                aria-label={`${cluster.count} boutiques in ${cluster.label}`}
                className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#A62626] text-white font-mono text-xs font-semibold border-[2.5px] border-white/90 shadow-md flex items-center justify-center transition-transform hover:scale-110 cursor-pointer ${
                  isSelected ? "ring-2 ring-stone-900 scale-110" : ""
                }`}
              >
                {cluster.count}
              </button>
            );
          })}
        </div>

        {/* Bottom Toast Preview When a Cluster Pin Is Clicked */}
        {activeCluster && (
          <div className="absolute bottom-5 left-4 right-4 sm:left-auto sm:right-5 sm:w-75 z-10 bg-white border border-stone-900 shadow-lg p-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#A62626] font-medium">
                {activeCluster.count} Partner Opticians
              </p>
              <p className="text-sm font-medium text-stone-900 mt-0.5">
                {activeCluster.label}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveCluster(null)}
              aria-label="Dismiss"
              className="p-1 text-stone-400 hover:text-stone-900 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}