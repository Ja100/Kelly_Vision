import { useEffect, useRef, useState } from "react";
import { HERO_SLIDES } from "../data/eyewearData";

const SLIDE_DURATION = 7000;
const TICK_MS = 50;
const TOTAL_TICKS = SLIDE_DURATION / TICK_MS; // 140 ticks = 7 seconds

export default function HeroBanner({ slides = HERO_SLIDES }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const ticksRef = useRef(0);

  const totalSlides = slides.length;
  const safeIndex = totalSlides > 0 ? activeIndex % totalSlides : 0;
  const currentSlide = slides[safeIndex];

  useEffect(() => {
    if (totalSlides <= 1 || isPaused) return;

    const interval = setInterval(() => {
      ticksRef.current += 1;

      if (ticksRef.current >= TOTAL_TICKS) {
        ticksRef.current = 0;
        setProgress(0);
        setActiveIndex((prev) => (prev + 1) % totalSlides);
        return;
      }

      setProgress((ticksRef.current / TOTAL_TICKS) * 100);
    }, TICK_MS);

    return () => clearInterval(interval);
  }, [totalSlides, isPaused, safeIndex]);

  const handleSelectSlide = (index) => {
    ticksRef.current = 0;
    setProgress(0);
    setActiveIndex(index);
  };

  if (!currentSlide) return null;

  const radius = 13;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <section
      aria-label="Featured eyewear hero banner"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full h-[80vh] min-h-135 max-h-215 overflow-hidden bg-stone-950 text-white"
    >
      {/* Background Images — pure crossfade, zero zoom */}
      {slides.map((slide, index) => {
        const isActive = index === safeIndex;
        return (
          <img
            key={slide.id ?? index}
            src={slide.image}
            alt={slide.imageAlt || slide.title}
            loading={index === 0 ? "eager" : "lazy"}
            className={`absolute inset-0 w-full h-full object-cover ${
              slide.objectPosition || "object-center"
            } transition-opacity duration-700 ease-out select-none ${
              isActive ? "opacity-100 z-0" : "opacity-0 -z-10"
            }`}
          />
        );
      })}

      {/* Editorial scrims for depth and text contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-linear-to-t from-black/80 via-black/35 to-black/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-linear-to-r from-black/75 via-black/35 to-transparent"
      />

      {/* Subtle architectural frame border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 sm:inset-7 z-10 border border-white/15"
      />

      {/* Hero Content & Controls */}
      <div className="relative z-20 max-w-7xl mx-auto h-full px-8 sm:px-12 flex flex-col justify-end pb-14 sm:pb-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          {/* Editorial Copy Block */}
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-amber-200/80" aria-hidden="true" />
              <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.28em] text-amber-100/90">
                {currentSlide.eyebrow}
              </p>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal leading-[1.08] tracking-tight text-white">
              {currentSlide.title}
            </h1>

            <p className="mt-4 text-sm sm:text-base text-stone-200/90 max-w-xl leading-relaxed">
              {currentSlide.subtitle}
            </p>

            {currentSlide.ctaLabel && (
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a
                  href={currentSlide.ctaHref || "#collections"}
                  className="inline-flex items-center gap-3 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.22em] bg-white text-stone-950 hover:bg-amber-50 transition-colors"
                >
                  <span>{currentSlide.ctaLabel}</span>
                  <span aria-hidden="true">→</span>
                </a>

                {isPaused && (
                  <span className="text-[11px] uppercase tracking-[0.22em] text-stone-300/80">
                    Paused
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Slide Counter, Rounded Progress Button & Quick Jump Buttons */}
          {totalSlides > 1 && (
            <div className="flex items-center gap-4 self-start lg:self-end">
              

              <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-black/45 border border-white/15 backdrop-blur-md">
                {slides.map((slide, index) => {
                  const isActive = index === safeIndex;

                  if (isActive) {
                    return (
                      <button
                        key={slide.id ?? index}
                        type="button"
                        onClick={() => handleSelectSlide(index)}
                        aria-label={`Current slide ${index + 1}: ${slide.title}`}
                        className="relative w-9 h-9 rounded-full flex items-center justify-center text-white cursor-pointer"
                      >
                        <svg
                          className="w-9 h-9 -rotate-90"
                          viewBox="0 0 32 32"
                          aria-hidden="true"
                        >
                          <circle
                            cx="16"
                            cy="16"
                            r={radius}
                            fill="none"
                            stroke="rgba(255, 255, 255, 0.22)"
                            strokeWidth="2"
                          />
                          <circle
                            cx="16"
                            cy="16"
                            r={radius}
                            fill="none"
                            stroke="#fde68a"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeDasharray={circumference}
                            strokeDashoffset={strokeDashoffset}
                          />
                        </svg>
                        <span className="absolute text-[10px] font-medium tracking-wider">
                          {index + 1}
                        </span>
                      </button>
                    );
                  }

                  return (
                    <button
                      key={slide.id ?? index}
                      type="button"
                      onClick={() => handleSelectSlide(index)}
                      aria-label={`Go to slide ${index + 1}: ${slide.title}`}
                      className="w-3 h-3 rounded-full bg-white/35 hover:bg-amber-200 transition-colors cursor-pointer"
                    />
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}