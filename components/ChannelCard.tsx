"use client";

import { useState } from "react";
import type { Channel } from "@/lib/types";
import DetailModal from "@/components/DetailModal";

export function channelInitials(name: string): string {
  const words = name.replace(/[^A-Za-z0-9 ]/g, "").split(" ").filter(Boolean);
  const first = words[0]?.[0] ?? "?";
  const second = words[1]?.[0] ?? "";
  return (first + second).toUpperCase();
}

/** Genre poster tile: guide number, logo, condensed channel name. */
export default function ChannelCard({
  channel,
  related,
  progress,
  index = 0,
}: {
  channel: Channel;
  related?: Channel[];
  progress?: number;
  index?: number;
}) {
  const [open, setOpen] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const category = channel.categories?.[0];
  const logo = channel.logo;

  return (
    <>
      <article className="w-full">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`More about ${channel.name}`}
          className="flex aspect-[3/4] w-full flex-col justify-between border border-[#2e2e33] bg-[#131315] p-4 text-left transition hover:-translate-y-1 hover:border-[#e10600]"
        >
          <span className="flex items-start justify-between gap-2">
            <span
              className={`font-display text-5xl font-black leading-[0.85] ${
                index === 0 ? "text-[#e10600]" : "text-[#8e887c]"
              }`}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            {channel.quality && (
              <span className="bg-black/80 px-1.5 py-0.5 text-[11px] font-semibold text-white">
                {channel.quality}
              </span>
            )}
          </span>
          <span className="flex min-h-16 items-center justify-center py-2">
            {logo && !imgFailed ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={logo}
                alt=""
                loading="lazy"
                decoding="async"
                onError={() => setImgFailed(true)}
                className="max-h-20 max-w-full object-contain"
              />
            ) : (
              <span className="font-display text-4xl font-black text-[#8e887c]">
                {channelInitials(channel.name)}
              </span>
            )}
          </span>
          <span>
            <span className="condensed block text-2xl leading-[1.02] text-[#f2ede3]">
              {channel.name}
            </span>
            <span className="mt-1.5 block text-[13px] text-[#b8b2a6]">
              {[category, channel.countryName || channel.country]
                .filter(Boolean)
                .join(", ")}
            </span>
            {typeof progress === "number" && (
              <span className="mt-2 block h-1 bg-white/20">
                <span
                  className="block h-full bg-[#e10600]"
                  style={{ width: `${Math.min(100, Math.max(0, progress * 100))}%` }}
                />
              </span>
            )}
          </span>
        </button>
      </article>
      {open && (
        <DetailModal channel={channel} related={related} onClose={() => setOpen(false)} />
      )}
    </>
  );
}
