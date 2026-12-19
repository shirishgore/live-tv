"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS = [
  { href: "/", label: "Home" },
  { href: "/browse", label: "Live TV" },
  { href: "/movies", label: "Movies" },
  { href: "/anime", label: "Animation" },
  { href: "/sports", label: "Sports" },
  { href: "/genres", label: "Genres" },
  { href: "/list", label: "List" },
  { href: "/settings", label: "Settings" },
];

export default function BottomDock() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-4 z-40 flex justify-center px-3"
    >
      <ul className="flex max-w-full items-center gap-1 overflow-x-auto border-2 border-[#f2ede3] bg-[#0a0a0b] p-1.5 shadow-2xl shadow-black/60 no-scrollbar">
        {ITEMS.map((item) => {
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href ||
                pathname.startsWith(`${item.href}/`);
          return (
            <li key={item.href} className="shrink-0">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={
                  active
                    ? "block bg-[#e10600] px-3.5 py-2 text-sm font-bold text-[#fff4ec] sm:px-4"
                    : "block px-3.5 py-2 text-sm font-semibold text-[#b8b2a6] hover:bg-[#1b1b1e] hover:text-[#f2ede3] sm:px-4"
                }
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
