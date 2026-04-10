"use client";

import type { SVGProps } from "react";
import { useCallback, useEffect, useState } from "react";

type Metric = {
  readonly value: string;
  readonly label: string;
};

function ChevronLeft(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path
        d="M15 6L9 12l6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronRight(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path
        d="M9 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function HeroMetrics({ metrics }: { metrics: readonly Metric[] }) {
  const [index, setIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (isDesktop) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % metrics.length);
    }, 5500);
    return () => window.clearInterval(id);
  }, [isDesktop, metrics.length]);

  const go = useCallback(
    (delta: number) => {
      setIndex((i) => (i + delta + metrics.length) % metrics.length);
    },
    [metrics.length],
  );

  const current = metrics[index]!;

  return (
    <>
      <div
        className="md:hidden"
        role="region"
        aria-roledescription="carousel"
        aria-label="Key highlights"
      >
        <div className="relative px-10">
          <button
            type="button"
            className="absolute left-0 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-gray-700/80 bg-gray-950/90 text-indigo-200/80 shadow-sm backdrop-blur-xs transition-colors hover:border-indigo-500/30 hover:text-indigo-200"
            onClick={() => go(-1)}
            aria-label="Previous highlight"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div
            key={index}
            className="flex h-[14rem] flex-col justify-center overflow-hidden rounded-2xl border border-gray-800/80 bg-gray-950/85 p-4 backdrop-blur-xs"
          >
            <div className="mb-1.5 shrink-0 font-nacelle text-xl font-semibold leading-snug text-gray-100">
              {current.value}
            </div>
            <p className="min-h-0 text-xs leading-snug text-indigo-200/65">
              {current.label}
            </p>
          </div>
          <button
            type="button"
            className="absolute right-0 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-gray-700/80 bg-gray-950/90 text-indigo-200/80 shadow-sm backdrop-blur-xs transition-colors hover:border-indigo-500/30 hover:text-indigo-200"
            onClick={() => go(1)}
            aria-label="Next highlight"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
        <div
          className="mt-3 flex justify-center gap-2"
          role="tablist"
          aria-label="Highlight slides"
        >
          {metrics.map((m, i) => (
            <button
              key={m.label}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Show slide ${i + 1} of ${metrics.length}`}
              className={`h-2 rounded-full transition-all ${
                i === index
                  ? "w-6 bg-indigo-400/90"
                  : "w-2 bg-gray-600/80 hover:bg-gray-500"
              }`}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </div>

      <div className="hidden gap-3 sm:gap-4 md:grid md:grid-cols-3">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-2xl border border-gray-800/80 bg-gray-950/80 p-4 backdrop-blur-xs sm:p-5"
          >
            <div className="mb-1.5 font-nacelle text-xl font-semibold text-gray-100 sm:mb-2 sm:text-2xl">
              {metric.value}
            </div>
            <p className="text-xs text-indigo-200/65 sm:text-sm">{metric.label}</p>
          </div>
        ))}
      </div>
    </>
  );
}
