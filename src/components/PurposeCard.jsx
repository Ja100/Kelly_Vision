
export default function PurposeCard({ card, onExplore }) {
  return (
    <div className="relative h-110 overflow-hidden bg-stone-800 text-white flex flex-col justify-between p-6">
      <img
        src={card.image}
        alt={`${card.label} eyewear`}
        className="absolute inset-0 w-full h-full object-cover object-top"
      />
      <div className="absolute inset-0 bg-linear-to-b from-black/55 via-black/25 to-black/75" />

      <div className="relative z-10">
        <h3 className="text-2xl font-bold tracking-[0.15em]">{card.label}</h3>
        <p className="mt-2 text-sm text-stone-100 leading-relaxed">
          {card.tagline}
        </p>
      </div>

      <div className="relative z-10 flex justify-center">
        <button
          type="button"
          onClick={() => onExplore?.(card.id)}
          className="px-6 py-2.5 text-xs font-semibold cursor-pointer uppercase tracking-[0.2em] bg-white text-[#1A1A1A] hover:bg-stone-200 transition-colors"
        >
          EXPLORE
        </button>
      </div>
    </div>
  );
}