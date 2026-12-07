import React, { useEffect, useState } from "react";

export default function HeroBanner({ slides, intervalMs = 4500 }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || slides.length <= 1) return;

    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [isPaused, slides.length, intervalMs]);

  const currentSlide = slides[activeSlide];

  return (
    <section
      id="home"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full h-[72vh] min-h-[460px] max-h-[760px] overflow-hidden bg-stone-900"
    >
      <img
        src={currentSlide.image}
        alt={currentSlide.title}
        className="w-full h-full object-cover object-center transition-all duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto h-full px-6 pb-14 flex flex-col justify-end text-white">
        <p className="text-xs uppercase tracking-[0.25em] text-stone-200 mb-3">
          Slide 0{activeSlide + 1} / 0{slides.length}
        </p>
        <h1 className="text-3xl sm:text-5xl font-serif tracking-tight max-w-2xl leading-tight">
          {currentSlide.title}
        </h1>
        <p className="mt-3 text-sm sm:text-base text-stone-200 max-w-xl">
          {currentSlide.subtitle}
        </p>

        <div className="mt-6 flex items-center gap-2.5">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                idx === activeSlide
                  ? "w-8 bg-white"
                  : "w-2.5 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}