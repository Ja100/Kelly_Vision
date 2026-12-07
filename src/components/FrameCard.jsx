import React from "react";

export default function FrameCard({ frame }) {
  return (
    <article className="group">
      <div className="aspect-[4/3] w-full bg-[#EFECE6] overflow-hidden">
        <img
          src={frame.image}
          alt={frame.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <h3 className="mt-3 text-sm font-medium tracking-[0.12em] uppercase">
        {frame.name}
      </h3>
    </article>
  );
}