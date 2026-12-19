import Link from "next/link";
import { getHome, getMeta, getUiPrefs } from "@/lib/actions";
import Hero from "@/components/Hero";
import ChannelRow from "@/components/ChannelRow";
import ChannelCard from "@/components/ChannelCard";
import AdSlot from "@/components/AdSlot";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  let country: string | null = null;
  let heroAutoAdvance = true;

  try {
    const prefs = await getUiPrefs();
    country = prefs?.country ?? null;
    if (typeof prefs?.heroAutoAdvance === "boolean") {
      heroAutoAdvance = prefs.heroAutoAdvance;
    }
  } catch {
    // Defaults apply.
  }

  let featured: Awaited<ReturnType<typeof getHome>>["featured"] = [];
  let rows: Awaited<ReturnType<typeof getHome>>["rows"] = [];
  let continueWatching: Awaited<
    ReturnType<typeof getHome>
  >["continueWatching"] = [];
  let watchlist: Awaited<ReturnType<typeof getHome>>["watchlist"] = [];

  try {
    const home = await getHome(country);
    featured = home?.featured ?? [];
    rows = home?.rows ?? [];
    continueWatching = home?.continueWatching ?? [];
    watchlist = home?.watchlist ?? [];
  } catch {
    // Catalog unavailable — page still renders with empty rows.
  }

  let categories: { name: string; count: number }[] = [];
  let totalChannels: number | null = null;
  let countryName: string | null = null;
  try {
    const meta = await getMeta();
    categories = meta?.categories ?? [];
    totalChannels = meta?.totalChannels ?? null;
    countryName =
      meta?.countries?.find(
        (c) => country && c.code.toUpperCase() === country.toUpperCase(),
      )?.name ?? null;
  } catch {
    // Stats and tiles are optional; rows still render.
  }

  const countOf = (name: string) =>
    categories.find((c) => c.name === name)?.count ?? null;
  const stats: { num: string; label: string }[] = [
    ...(totalChannels !== null
      ? [{ num: totalChannels.toLocaleString(), label: "Channels in the catalog, all countries." }]
      : []),
    ...(countOf("Other") !== null
      ? [{ num: countOf("Other")!.toLocaleString(), label: "Channels in Other, counted across all countries." }]
      : []),
    ...(countOf("Animation") !== null
      ? [{ num: countOf("Animation")!.toLocaleString(), label: "Animation channels across all countries, anime included." }]
      : []),
    ...(countOf("Sports") !== null
      ? [{ num: countOf("Sports")!.toLocaleString(), label: "Sports channels across all countries. Your country setting can show fewer." }]
      : []),
  ];
  const tiles = categories.slice(0, 7);

  return (
    <div>
      <Hero channels={featured} autoAdvance={heroAutoAdvance} countryName={countryName} />

      {stats.length > 0 && (
        <div className="grid grid-cols-1 border-b border-[#2e2e33] sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="border-[#2e2e33] py-6 pr-6 lg:border-r lg:mr-6 lg:last:border-r-0">
              <p className="font-display text-[clamp(44px,5vw,72px)] font-black leading-[0.9] text-[#f2ede3]">
                {s.num}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#b8b2a6]">{s.label}</p>
            </div>
          ))}
        </div>
      )}

      <div className="mt-8">
        <AdSlot />
      </div>

      {tiles.length > 0 && (
        <section aria-label="Pick a genre" className="mt-14">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4 border-b-[3px] border-[#f2ede3] pb-3.5">
            <h2 className="condensed text-[clamp(44px,6vw,84px)] leading-none text-[#f2ede3]">
              Pick a genre
            </h2>
            <p className="max-w-[30em] text-[15px] text-[#b8b2a6]">
              Counts on these tiles cover all countries. Open a genre and the
              list follows your country setting, so its total can be smaller.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {tiles.map((c) => {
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
                    <span className="condensed block text-4xl leading-none">{c.name}</span>
                    <span className="mt-1.5 block text-sm opacity-80">
                      channels, all countries
                      {c.name === "Animation" ? ". Anime lives here." : ""}
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {continueWatching.length > 0 && (
        <section aria-label="Continue watching" className="mt-12">
          <h2 className="condensed mb-4 text-4xl leading-none text-[#f2ede3] sm:text-5xl">
            Continue Watching
          </h2>
          <div className="row-scroll no-scrollbar -mx-3 flex gap-3.5 overflow-x-auto px-3 pb-1 sm:-mx-6 sm:px-6">
            {continueWatching.map((item, i) => {
              const mins = Math.floor(item.watchedSeconds / 60);
              const secs = Math.floor(item.watchedSeconds % 60);
              return (
                <div key={item.channel.id} className="w-[170px] shrink-0 sm:w-[200px]">
                  <ChannelCard
                    channel={item.channel}
                    related={continueWatching.map((x) => x.channel)}
                    index={i}
                  />
                  <p className="mt-1 text-xs text-[#b8b2a6]">
                    Watched {mins}:{String(secs).padStart(2, "0")}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {rows.length > 0 && (
        <div className="mt-16 border-b-[3px] border-[#f2ede3] pb-3.5">
          <h2 className="condensed text-[clamp(44px,6vw,84px)] leading-none text-[#f2ede3]">
            On the guide
          </h2>
        </div>
      )}

      {rows.map((row, i) => (
        <div key={`${row.title}-${i}`}>
          <ChannelRow index={i} title={row.title} channels={row.channels} />
          {i === 1 && (
            <div className="mt-10">
              <AdSlot />
            </div>
          )}
        </div>
      ))}

      {watchlist.length > 0 && (
        <ChannelRow index={rows.length} title="Your Watchlist" channels={watchlist} />
      )}
    </div>
  );
}
