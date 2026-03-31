"use client";

import { useEffect, useState } from "react";

export default function FullStoryPage() {
  const [showPlayer, setShowPlayer] = useState(false);
  const [attemptKey, setAttemptKey] = useState(0);
  const [withSound, setWithSound] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowPlayer(true);
    }, 900);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100">
      <section className="mx-auto max-w-5xl px-6 pb-8 pt-14 md:px-10">
        <p className="text-xs uppercase tracking-[0.3em] text-red-400">Secure dossier tunnel</p>
        <h1 className="mt-4 text-4xl font-bold leading-tight md:text-6xl">
          Final evidence package is loading...
        </h1>
        <p className="mt-4 max-w-3xl text-neutral-300">
          This file includes message logs, wallet traces, and complete supporting material. Playback
          starts automatically when the vault decrypts.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-24 md:px-10">
        {!showPlayer ? (
          <div className="rounded-2xl border border-neutral-800 bg-neutral-900/60 p-6">
            <p className="text-sm text-neutral-300">Decrypting evidence archive...</p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-neutral-700 bg-black">
            <div className="border-b border-neutral-800 px-5 py-4">
              <p className="text-sm text-green-400">Decrypt complete: case file unlocked</p>
              <h2 className="text-2xl font-bold">Confidential media attachment</h2>
            </div>
            <div className="aspect-video w-full">
              <iframe
                key={`${attemptKey}-${withSound ? "sound" : "mute"}`}
                className="h-full w-full"
                src={`https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&playsinline=1&loop=1&playlist=dQw4w9WgXcQ&rel=0&modestbranding=1&controls=0&mute=${withSound ? "0" : "1"}`}
                title="Internal evidence media"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>

            <div className="border-t border-neutral-800 px-5 py-4 text-xs text-neutral-400">
              April Fools. This page is parody content and not a factual allegation report.
            </div>
          </div>
        )}
      </section>

      <section className="mx-auto grid max-w-5xl gap-6 px-6 pb-20 md:px-10">
        <ArticleCard
          title="Timeline"
          body="We observed synchronized governance votes and token transfer clusters occurring within 18 minute windows after off-chain calls between market-makers and partner funds."
        />
        <ArticleCard
          title="Entities involved"
          body="The data model maps exchange desks, launch partners, and treasury vehicles to the same signing authorities. The overlap pattern is statistically implausible."
        />
        <ArticleCard
          title="On-chain clues"
          body="Wallet clusters repeatedly routed through fresh intermediary addresses before listing announcements. The same signatures reappear across unrelated deal flow."
        />
        <ArticleCard
          title="Supporting evidence"
          body="Screenshots, calldata traces, and timestamped coordination records were bundled into the attachment above for full review."
        />
      </section>
    </main>
  );
}

function ArticleCard({ title, body }: { title: string; body: string }) {
  return (
    <article className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-5">
      <h3 className="text-lg font-semibold text-neutral-100">{title}</h3>
      <p className="mt-2 text-neutral-300">{body}</p>
    </article>
  );
}
