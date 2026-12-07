import { useState } from "react";
import FrameCard from "./FrameCard";

export default function CollectionsSection({ frames, onSeeAll }) {
  const cardsPerPage = 4;
  const [pageIndex, setPageIndex] = useState(0);
  const [expandedLocal, setExpandedLocal] = useState(false);

  const totalPages = Math.max(1, Math.ceil(frames.length / cardsPerPage));
  const visibleFrames = expandedLocal
    ? frames
    : frames.slice(
        pageIndex * cardsPerPage,
        pageIndex * cardsPerPage + cardsPerPage
      );

  const handlePrev = () => {
    setExpandedLocal(false);
    setPageIndex((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const handleNext = () => {
    setExpandedLocal(false);
    setPageIndex((prev) => (prev + 1) % totalPages);
  };

  const handleSeeAllClick = () => {
    if (onSeeAll) {
      onSeeAll();
    } else {
      setExpandedLocal((prev) => !prev);
    }
  };

  return (
    <section id="collections" className="max-w-7xl mx-auto px-6 py-20">
      <div className="flex items-center justify-between mb-10">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-stone-500">
            Curated Eyewear
          </p>
          <h2 className="text-2xl sm:text-3xl font-serif mt-1">
            Collections / Frames
          </h2>
        </div>

        {!expandedLocal && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous frames"
              className="w-10 h-10 rounded-full border border-stone-300 flex items-center justify-center hover:bg-stone-200/60 transition"
            >
              ←
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next frames"
              className="w-10 h-10 rounded-full border border-stone-300 flex items-center justify-center hover:bg-stone-200/60 transition"
            >
              →
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {visibleFrames.map((frame) => (
          <FrameCard key={frame.id} frame={frame} />
        ))}
      </div>

      <div className="mt-12 text-center">
        <button
          type="button"
          onClick={handleSeeAllClick}
          className="px-7 py-3 text-xs uppercase tracking-[0.2em] border border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-colors"
        >
          See All Products
        </button>
      </div>
    </section>
  );
}