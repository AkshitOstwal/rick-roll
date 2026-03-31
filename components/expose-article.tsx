"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";

const logos = [
  { name: "Coinbase", file: "/logos/coinbase.svg" },
  { name: "Binance", file: "/logos/binance.svg" },
  { name: "Polygon", file: "/logos/polygon.svg" },
  { name: "OpenSea", file: "/logos/opensea.svg" },
  { name: "Solana", file: "/logos/solana.svg" },
  { name: "Ethereum", file: "/logos/ethereum.svg" },
  { name: "Chainlink", file: "/logos/chainlink.svg" },
  { name: "Circle", file: "/logos/circle.svg" },
  { name: "Tether", file: "/logos/tether.svg" },
  { name: "Ripple", file: "/logos/ripple.svg" },
];

const funds = ["a16z crypto", "Paradigm", "Polychain", "Pantera", "Sequoia Capital"];

export function ExposeArticle() {
  const shuffledLogos = useMemo(
    () => [...logos].sort((a, b) => a.name.localeCompare(b.name)),
    [],
  );

  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100">
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-14 md:px-10">
        <p className="text-xs uppercase tracking-[0.3em] text-red-400">Internal memo leaked</p>
        <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
          We kept this hidden for too long. Today we publish what the biggest names in Web3
          don&apos;t want public.
        </h1>
        <p className="mt-6 max-w-3xl text-lg text-neutral-300">
          For months we documented backdoor coordination, round-tripping allocations, and private
          side letters across major funds and blue-chip crypto companies. Some names in this story
          are close to us. All details and evidence are below.
        </p>

        <div className="mt-10 rounded-2xl border border-neutral-800 bg-neutral-900/80 p-4">
          <p className="text-sm font-medium text-neutral-200">Entities identified in this report</p>
          <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-5">
            {shuffledLogos.map((logo) => (
              <div
                key={logo.name}
                className="group relative flex h-20 items-center justify-center overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950"
              >
                <Image
                  src={logo.file}
                  alt={`${logo.name} logo`}
                  width={120}
                  height={48}
                  className="max-h-10 w-auto opacity-70 blur-[4px] saturate-0 transition group-hover:blur-[2px]"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neutral-950/20 to-neutral-950/70" />
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2 text-xs text-neutral-300">
            {funds.map((fund) => (
              <span
                key={fund}
                className="rounded-full border border-neutral-700 bg-neutral-900 px-3 py-1 blur-[2px]"
              >
                {fund}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-24 md:px-10">
        <div className="rounded-2xl border border-red-500/40 bg-red-950/20 p-6">
          <p className="text-sm uppercase tracking-[0.2em] text-red-300">Evidence vault</p>
          <h2 className="mt-3 text-2xl font-semibold">The full proof package is here</h2>
          <p className="mt-3 text-neutral-300">
            We are releasing the entire report, raw logs, and transaction timelines in one file.
            Access is selective due to legal review.
          </p>
          <Link
            href="/full-story"
            className="mt-5 inline-flex rounded-lg bg-red-500 px-5 py-3 font-semibold text-black transition hover:bg-red-400"
          >
            Read full story
          </Link>
        </div>
      </section>

      <footer className="border-t border-neutral-800 px-6 py-6 text-center text-xs text-neutral-400">
        Logo assets sourced from public Simple Icons packs for parody usage in this campaign.
      </footer>
    </main>
  );
}
