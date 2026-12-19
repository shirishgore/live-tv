"use client";

import Link from "next/link";
import type { Channel } from "@/lib/types";
import { recordWatch } from "@/lib/actions";

/**
 * Broadcast-guide hero: giant LIVE TV masthead beside a programme-guide
 * table built from the real featured channels. Every row opens the
 * channel's watch page; nothing here is a placeholder.
 */
export default function Hero({
  channels,
  countryName,
}: {
  channels: Channel[];
  autoAdvance?: boolean;
  countryName?: string | null;
}) {
  const guide = channels.slice(0, 6);
  const first = guide[0];

  return (
    <section aria-label="Featured channels" className="border-b-[6px] border-[#e10600] pb-10 pt-8">
      <div className="grid items-start gap-10 lg:grid-cols-2">
        <div>
          <h1 className="mega text-[clamp(104px,11.5vw,176px)] text-[#f2ede3]">
            Live<span className="text-[#e10600]"> TV</span>
          </h1>
          <p className="condensed mt-3 text-[clamp(32px,3.4vw,48px)] leading-[0.95] text-[#f2ede3]">
            The free channel guide
          </p>
          <p className="mt-5 max-w-[34em] text-xl leading-relaxed text-[#b8b2a6]">
            Watch{" "}
            <b className="text-[#f2ede3]">
              free live TV channels from around the world
            </b>{" "}
            in your browser. Public channels from iptv-org, listed like a
            programme guide and opened in one tap.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            {first && (
              <Link
                href={`/watch/${first.id}`}
                onClick={() => recordWatch(first.id, 0).catch(() => {})}
                className="border-2 border-[#e10600] bg-[#e10600] px-6 py-3.5 font-extrabold text-[#fff4ec] hover:border-[#8f0400] hover:bg-[#8f0400]"
              >
                Watch {first.name}
              </Link>
            )}
            <Link
              href="/genres"
              className="border-2 border-[#f2ede3] px-6 py-3.5 font-extrabold text-[#f2ede3] hover:bg-[#f2ede3] hover:text-[#0a0a0b]"
            >
              Browse genres
            </Link>
          </div>
        </div>

        <div className="border-2 border-[#f2ede3] bg-[#131315]" aria-label="Channel guide">
          <div className="flex items-center justify-between bg-[#f2ede3] px-4 py-3 text-[#0a0a0b]">
            <b className="condensed text-2xl">Channel guide</b>
            <span className="text-[13px]">
              {countryName ? `Country setting: ${countryName}` : "All countries"}
            </span>
          </div>
          {guide.length === 0 ? (
            <p className="px-4 py-6 text-[#b8b2a6]">
              The catalog is loading. Browse genres to find a channel.
            </p>
          ) : (
            <table className="w-full border-collapse text-[15px]">
              <thead>
                <tr className="text-left text-[13px] text-[#b8b2a6]">
                  <th className="border-b border-[#2e2e33] px-4 py-2.5">Ch</th>
                  <th className="border-b border-[#2e2e33] px-4 py-2.5">Channel</th>
                  <th className="border-b border-[#2e2e33] px-4 py-2.5">Genre</th>
                  <th className="hidden border-b border-[#2e2e33] px-4 py-2.5 sm:table-cell">Country</th>
                </tr>
              </thead>
              <tbody>
                {guide.map((c, i) => (
                  <tr
                    key={c.id}
                    className={i === 0 ? "bg-[#e10600] text-[#fff4ec]" : "text-[#f2ede3]"}
                  >
                    <td className={`border-b border-[#2e2e33] px-4 py-3 font-mono font-bold ${i === 0 ? "" : "text-[#e10600]"}`}>
                      {String(i + 1).padStart(3, "0")}
                    </td>
                    <td className="border-b border-[#2e2e33] px-4 py-3 font-extrabold">
                      <Link
                        href={`/watch/${c.id}`}
                        onClick={() => recordWatch(c.id, 0).catch(() => {})}
                        className="hover:underline"
                      >
                        {c.name}
                      </Link>
                    </td>
                    <td className={`border-b border-[#2e2e33] px-4 py-3 ${i === 0 ? "" : "text-[#b8b2a6]"}`}>
                      {c.categories?.[0] ?? c.category}
                    </td>
                    <td className={`hidden border-b border-[#2e2e33] px-4 py-3 sm:table-cell ${i === 0 ? "" : "text-[#b8b2a6]"}`}>
                      {c.countryName || c.country}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </section>
  );
}
