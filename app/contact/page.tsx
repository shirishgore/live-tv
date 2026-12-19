import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — Kage TV",
  description:
    "How to report a dead channel or request a channel removal from Kage TV.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-zinc-950 px-4 py-12 text-zinc-100">
      <article className="mx-auto max-w-3xl space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">Contact</h1>

        <p className="leading-relaxed text-zinc-300">
          Kage TV does not publish a support email address yet, so there is
          no inbox to write to. Channel listings come from the public
          iptv-org catalog, and reports about a listing go there — that is
          where a fix actually lands. Include the channel name and what
          happened (for example, the stream does not load, or the wrong
          channel is listed).
        </p>

        <h2 className="text-xl font-semibold">Report a dead channel</h2>
        <p className="leading-relaxed text-zinc-300">
          If a channel will not play, first try another stream for the same
          channel — the player attempts alternate sources automatically. If
          none of them work, report it to iptv-org (link below) so the
          listing can be checked and updated at the source.
        </p>

        <h2 className="text-xl font-semibold">Request a channel removal</h2>
        <p className="leading-relaxed text-zinc-300">
          Broadcasters and rights holders can ask for a channel to be
          removed from the directory. Kage TV hosts no video and keeps no
          copy of a stream — removing the channel from the iptv-org catalog
          removes it here too. Raise the request with iptv-org (link
          below), stating the channel name and that you are acting for the
          broadcaster or rights holder.
        </p>

        <h2 className="text-xl font-semibold">Report it to iptv-org</h2>
        <p className="leading-relaxed text-zinc-300">
          Dead channels, wrong listings and removal requests all start
          with the catalog this site reads from: iptv-org on GitHub at{" "}
          <a
            href="https://github.com/iptv-org/iptv"
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal-400 underline hover:text-teal-300"
          >
            github.com/iptv-org/iptv
          </a>
          .
        </p>

        <p className="leading-relaxed text-zinc-400">
          Don&apos;t send personal information in a report — just the
          channel name and what happened.
        </p>
      </article>
    </main>
  );
}
