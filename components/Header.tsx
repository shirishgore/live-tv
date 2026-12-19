"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import CountryPicker from "@/components/CountryPicker";
import { getMeta } from "@/lib/actions";

type CountryOption = { code: string; name: string; count: number };

export default function Header({
  country,
  autoDetected,
}: {
  country: string | null;
  autoDetected: boolean;
}) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [countries, setCountries] = useState<CountryOption[]>([]);

  useEffect(() => {
    let cancelled = false;
    getMeta()
      .then((meta) => {
        if (!cancelled) setCountries(meta?.countries ?? []);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  function onSearch(e: React.FormEvent) {
    e.preventDefault();
    const query = q.trim();
    router.push(query ? `/browse?q=${encodeURIComponent(query)}` : "/browse");
  }

  const searchForm = (id: string, cls: string) => (
    <form onSubmit={onSearch} role="search" className={cls}>
      <label htmlFor={id} className="sr-only">
        Search channels
      </label>
      <input
        id={id}
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search channels"
        className="w-full min-w-0 bg-[#131315] px-3 py-2.5 text-sm text-[#f2ede3] placeholder:text-[#8e887c] focus:outline-none"
      />
      <button
        type="submit"
        className="shrink-0 bg-[#f2ede3] px-4 text-sm font-extrabold text-[#0a0a0b] hover:bg-white"
      >
        Search
      </button>
    </form>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-[#2e2e33] bg-[#0a0a0b]">
      <div className="mx-auto flex w-full max-w-[1340px] items-stretch px-3 sm:px-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3 border-r border-[#2e2e33] py-3 pr-5"
          aria-label="Kage TV home"
        >
          <span className="font-display bg-[#e10600] px-2.5 py-1.5 text-3xl font-black leading-none text-[#fff4ec]">
            K
          </span>
          <span className="condensed text-[28px] leading-[0.95] text-[#f2ede3]">
            Kage TV
            <small className="block font-sans text-xs font-normal normal-case tracking-normal text-[#b8b2a6]">
              live-tv-puce.vercel.app
            </small>
          </span>
        </Link>

        <nav aria-label="Main" className="ml-2 hidden items-stretch lg:flex">
          {[
            ["/", "Home"],
            ["/genres", "Genres"],
            ["/browse", "Live TV"],
            ["/about", "About"],
          ].map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className="flex items-center border-r border-[#2e2e33] px-4 text-[15px] font-bold text-[#f2ede3] hover:bg-[#1b1b1e]"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3 py-3 pl-4">
          {searchForm("header-search", "hidden w-64 border border-[#2e2e33] md:flex")}
          <CountryPicker
            countries={countries}
            value={country}
            autoDetected={autoDetected}
          />
        </div>
      </div>
      <div className="px-3 pb-3 md:hidden">
        {searchForm("header-search-mobile", "flex border border-[#2e2e33]")}
      </div>
    </header>
  );
}
