"use client";

import { useRef } from "react";
import type { Channel } from "@/lib/types";
import ChannelCard from "@/components/ChannelCard";

export default function ChannelRow({
  index,
  title,
  channels,
}: {
  index: number;
  title: string;
  channels: Channel[];
}) {
  const scroller = useRef<HTMLDivElement>(null);
  if (channels.length === 0) return null;
  const num = String(index + 1).padStart(2, "0");

  function scrollBy(dir: 1 | -1) {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  }

  return (
    <section aria-label={title} className="row-section mt-12">
      <div className="mb-4 flex items-baseline gap-4">
        <span className="font-mono text-lg font-bold text-[#e10600]">{num}</span>
        <h2 className="condensed text-4xl leading-none text-[#f2ede3] sm:text-5xl">
          {title}
        </h2>
        <div className="ml-auto flex gap-2">
          <button
            type="button"
            onClick={() => scrollBy(-1)}
            aria-label={`Scroll ${title} left`}
            className="flex h-9 w-9 items-center justify-center border border-[#2e2e33] text-[#f2ede3] hover:border-[#e10600]"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => scrollBy(1)}
            aria-label={`Scroll ${title} right`}
            className="flex h-9 w-9 items-center justify-center border border-[#2e2e33] text-[#f2ede3] hover:border-[#e10600]"
          >
            ›
          </button>
        </div>
      </div>
      <div
        ref={scroller}
        className="row-scroll no-scrollbar -mx-3 flex gap-3.5 overflow-x-auto px-3 pb-1 sm:-mx-6 sm:px-6"
      >
        {channels.map((channel, i) => (
          <div key={channel.id} className="w-[170px] shrink-0 sm:w-[200px]">
            <ChannelCard channel={channel} related={channels} index={i} />
          </div>
        ))}
      </div>
    </section>
  );
}
