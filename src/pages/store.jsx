import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import FrameCard from "../components/FrameCard";
import { FRAME_ITEMS } from "../data/eyewearData";

const FILTERS = ["all", "men", "female", "urban", "casual"];

export default function StorePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState("");

  const activePurpose = (searchParams.get("purpose") || "all").toLowerCase();

  const filteredFrames = useMemo(() => {
    return FRAME_ITEMS.filter((frame) => {
      const matchesPurpose =
        activePurpose === "all" || frame.purpose === activePurpose;
      const matchesQuery = frame.name
        .toLowerCase()
        .includes(query.trim().toLowerCase());
      return matchesPurpose && matchesQuery;
    });
  }, [activePurpose, query]);

  const handlePurposeChange = (purpose) => {
    if (purpose === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ purpose });
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="mb-10">
        <p className="text-xs uppercase tracking-[0.2em] text-stone-500">
          Catalog
        </p>
        <h1 className="text-3xl sm:text-4xl font-serif mt-1">All Frames</h1>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => handlePurposeChange(filter)}
              className={`px-4 py-2 text-xs cursor-pointer uppercase tracking-[0.18em] border transition ${
                activePurpose === filter
                  ? "bg-[#1A1A1A] text-white border-[#1A1A1A]"
                  : "border-stone-300 hover:bg-stone-200/50"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search frame code..."
          aria-label="Search frame code"
          className="w-full sm:w-64 px-4 py-2 text-sm bg-white border border-stone-300 focus:outline-none focus:border-[#1A1A1A]"
        />
      </div>

      {filteredFrames.length === 0 ? (
        <p className="text-sm text-stone-500 py-12 text-center">
          No frames match that filter yet.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredFrames.map((frame) => (
            <FrameCard key={frame.id} frame={frame} />
          ))}
        </div>
      )}
    </section>
  );
}