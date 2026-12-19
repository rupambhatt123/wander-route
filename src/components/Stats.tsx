"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import websiteData from "@/data/websiteData.json";

type StatItem = {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
};

type WanderStatsData = {
  items: StatItem[];
};

function CountUpNumber({
  item,
  shouldAnimate,
  reduceMotion,
}: {
  item: StatItem;
  shouldAnimate: boolean;
  reduceMotion: boolean;
}) {
  const [count, setCount] = useState(reduceMotion ? item.value : 0);

  useEffect(() => {
    if (!shouldAnimate) return;
    if (reduceMotion) {
      setCount(item.value);
      return;
    }

    const duration = 1200;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * item.value));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [shouldAnimate, reduceMotion, item.value]);

  const formatted = count.toLocaleString("en-US");

  return (
    <span className="font-serif text-3xl font-normal tracking-[-0.02em] text-[#0d3331] tabular-nums sm:text-4xl">
      {item.prefix ?? ""}
      {formatted}
      {item.suffix ?? ""}
    </span>
  );
}

export default function Stats() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.35 });
  const reduceMotion = !!useReducedMotion();

  const statsData = (
    websiteData.categories.TravelBlog.sections as {
      Stats?: { variants?: { WanderStats1?: WanderStatsData } };
    }
  ).Stats?.variants?.WanderStats1;

  const items = statsData?.items ?? [];

  if (!items.length) return null;

  return (
    <section
      ref={sectionRef}
      aria-label="Travel statistics"
      className="relative isolate overflow-hidden border-y border-stone-200/80 bg-[#FAF9F6] py-4 sm:py-5"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 divide-y divide-stone-200/90 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {items.map((item, index) => (
            <div
              key={`${item.label}-${index}`}
              className="flex flex-col items-center justify-center px-3 py-2 text-center sm:px-4 sm:py-1"
            >
              <CountUpNumber
                item={item}
                shouldAnimate={isInView}
                reduceMotion={reduceMotion}
              />
              <p className="mt-1 max-w-[180px] text-xs font-medium leading-tight text-slate-600">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
