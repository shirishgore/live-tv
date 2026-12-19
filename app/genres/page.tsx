import Link from "next/link";
import AdSlot from "@/components/AdSlot";
import { getMeta } from "@/lib/actions";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Genres — Kage TV",
  description: "Browse live TV channels by genre on Kage TV.",
  alternates: { canonical: "/genres" },
};

export default async function GenresPage() {
  let categories: { name: string; count: number }[] = [];
  try {
    const meta = await getMeta();
    categories = meta?.categories ?? [];
  } catch {
    // Page still renders; tiles will be empty.
  }

  return (
    <div>
      <div className="border-b-[6px] border-[#e10600] pb-8 pt-10">
        <h1 className="mega text-[clamp(96px,15vw,216px)] text-[#f2ede3]">
          Genres
        </h1>
        <p className="mt-5 max-w-[42em] text-lg text-[#b8b2a6]">
          Pick a genre to browse its live channels. Counts on these tiles
          cover <b className="text-[#f2ede3]">all countries</b>; a genre page
          follows your country setting, so its total can be smaller.
        </p>
      </div>

      <div className="mt-6">
        <AdSlot />
      </div>

      {categories.length === 0 ? (
        <p className="mt-10 text-center text-[#b8b2a6]">
          No genres available right now.
        </p>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => {
            const style =
              c.name === "Other"
                ? "border-[#e10600] bg-[#e10600] text-[#fff4ec] sm:col-span-2"
                : c.name === "Animation"
                  ? "border-[#f2ede3] bg-[#f2ede3] text-[#0a0a0b]"
                  : "border-[#2e2e33] bg-[#131315] text-[#f2ede3] hover:border-[#f2ede3]";
            return (
              <Link
                key={c.name}
                href={`/browse?category=${encodeURIComponent(c.name)}`}
                className={`flex min-h-[220px] flex-col justify-between border p-5 transition hover:-translate-y-1 ${style}`}
              >
                <span className="font-display text-[clamp(56px,6vw,96px)] font-black leading-[0.85]">
                  {c.count.toLocaleString()}
                </span>
                <span>
                  <span className="condensed block text-4xl leading-none">
                    {c.name}
                  </span>
                  <span className="mt-1.5 block text-sm opacity-80">
                    channels, all countries
                    {c.name === "Animation"
                      ? ". The catalog has no separate Anime group; animation channels live here."
                      : c.name === "Other"
                        ? ". The largest shelf in the catalog."
                        : ""}
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
