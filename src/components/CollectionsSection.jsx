import { useState } from "react";
import FrameCard from "./FrameCard";

export default function CollectionsSection({
  frames,
  selectedPurpose,
  onClearPurpose,
}) {
  const cardsPerPage = 4;
  const [pageIndex, setPageIndex] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [prevPurpose, setPrevPurpose] = useState(selectedPurpose);

  if (prevPurpose !== selectedPurpose) {
    setPrevPurpose(selectedPurpose);
    setPageIndex(0);
    setShowAll(false);
  }

  const filteredFrames = selectedPurpose
    ? frames.filter((item) => item.purpose === selectedPurpose)
    : frames;

  const listToDisplay = filteredFrames.length > 0 ? filteredFrames : frames;

  const totalPages = Math.max(1, Math.ceil(listToDisplay.length / cardsPerPage));
  const safePageIndex = pageIndex % totalPages;
  const visibleFrames = showAll
    ? listToDisplay
    : listToDisplay.slice(
        safePageIndex * cardsPerPage,
        safePageIndex * cardsPerPage + cardsPerPage
      );

  const handlePrev = () => {
    setShowAll(false);
    setPageIndex((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const handleNext = () => {
    setShowAll(false);
    setPageIndex((prev) => (prev + 1) % totalPages);
  };

  return (
    <section
      id="collections"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24"
    >
      {/* Responsive Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-10 border-b border-stone-200/80">
        <div>
          <div className="flex items-center gap-2.5 mb-2">
            <span className="h-1px w-6 bg-stone-400" aria-hidden="true" />
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-stone-500">
              Curated Eyewear
            </p>
          </div>

          <h2 className="font-serif text-2xl sm:text-4xl text-stone-900 tracking-tight">
            Collections / Frames
            {selectedPurpose && (
              <span className="block sm:inline sm:ml-3 mt-1 sm:mt-0 text-xs sm:text-sm font-sans font-normal uppercase tracking-[0.2em] text-stone-500">
                — {selectedPurpose}
              </span>
            )}
          </h2>
        </div>

        {/* Responsive Action Controls */}
        <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto">
          {selectedPurpose && (
            <button
              type="button"
              onClick={onClearPurpose}
              className="px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-stone-700 border border-stone-300 bg-white hover:border-stone-900 hover:text-stone-950 transition-colors cursor-pointer"
            >
              Reset Filter
            </button>
          )}

          {!showAll && totalPages > 1 && (
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-stone-500 px-1">
                {String(safePageIndex + 1).padStart(2, "0")} /{" "}
                {String(totalPages).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous frames"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-stone-300 flex items-center justify-center text-stone-800 hover:bg-stone-900 hover:text-white hover:border-stone-900 transition-colors cursor-pointer"
              >
                ←
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next frames"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-stone-300 flex items-center justify-center text-stone-800 hover:bg-stone-900 hover:text-white hover:border-stone-900 transition-colors cursor-pointer"
              >
                →
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Responsive Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
        {visibleFrames.map((frame) => (
          <FrameCard key={frame.id} frame={frame} />
        ))}
      </div>

      {/* Bottom Toggle CTA */}
      {listToDisplay.length > cardsPerPage && (
        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="w-full sm:w-auto px-8 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] border border-stone-900 text-stone-900 hover:bg-stone-900 hover:text-white transition-colors cursor-pointer"
          >
            {showAll ? "Show 4 Per Row" : "See All Products"}
          </button>
        </div>
      )}
    </section>
  );
}