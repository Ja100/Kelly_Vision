import PurposeCard from "./PurposeCard";

export default function FramesByPurpose({ cards, onSelectPurpose }) {
  return (
    <section id="purpose" className="max-w-7xl mx-auto px-6 pb-24">
      <div className="mb-10">
        <p className="text-xs uppercase tracking-[0.2em] text-stone-500">
          Tailored To Your Setting
        </p>
        <h2 className="text-2xl sm:text-3xl font-serif mt-1">
          Frames by Purpose
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card) => (
          <PurposeCard key={card.id} card={card} onExplore={onSelectPurpose} />
        ))}
      </div>
    </section>
  );
}