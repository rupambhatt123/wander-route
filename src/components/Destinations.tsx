"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Compass } from "lucide-react";
import websiteData from "@/data/websiteData.json";

interface DestinationsProps {
  showAll?: boolean;
}

type DestinationItem = {
  slug: string;
  name: string;
  region: string;
  summary: string;
  image: string;
  dailyBudget?: string;
  bestSeason?: string;
};

type DestinationsVariantData = {
  badge: string;
  title: string;
  titleHighlight: string;
  description: string;
  cardCtaText: string;
  ctaLabel?: string;
  ctaHref?: string;
  items: DestinationItem[];
};

export default function Destinations({ showAll = false }: DestinationsProps) {
  const dest = websiteData.categories.TravelBlog.sections.Destinations.variants
    .WanderDestinations1 as DestinationsVariantData;
  const reduceMotion = useReducedMotion();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);

  useEffect(() => {
    const updateView = () => {
      if (window.innerWidth < 640) {
        setItemsPerView(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2);
      } else {
        setItemsPerView(3);
      }
    };

    updateView();
    window.addEventListener("resize", updateView);
    return () => window.removeEventListener("resize", updateView);
  }, []);

  const maxIndex = Math.max(0, dest.items.length - itemsPerView);

  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [currentIndex, maxIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  const header: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08 } },
  };

  const headerItem: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 12 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const cardCtaLabel = dest.cardCtaText.replace(" →", "").trim();

  const renderCard = (item: DestinationItem) => {
    const targetHref = `/destinations/${item.slug}`;

    return (
      <article className="group grid h-full grid-cols-1 items-center gap-3.5 rounded-2xl border border-stone-200/80 bg-white/95 p-3.5 shadow-[0_14px_32px_-18px_rgba(13,51,49,0.32)] backdrop-blur-sm transition-shadow duration-300 hover:shadow-[0_20px_42px_-16px_rgba(13,51,49,0.45)] sm:grid-cols-12">
        <div className="flex flex-col sm:col-span-7">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0d3331]/10 text-[#0d3331]">
            <Compass className="h-4 w-4" />
          </div>

          <Link href={targetHref} className="mt-2.5">
            <h3 className="font-serif text-lg font-normal leading-snug text-[#0d3331] transition-colors group-hover:text-orange-600 sm:text-[19px]">
              {item.name}
            </h3>
          </Link>

          <p className="mt-1 line-clamp-3 text-xs font-normal leading-relaxed text-slate-600">
            {item.summary}
          </p>

          <div className="mt-3 pt-0.5">
            <Link
              href={targetHref}
              className="group/link inline-flex items-center gap-1 text-xs font-medium text-orange-600 transition-colors hover:text-[#0d3331]"
            >
              <span>{cardCtaLabel}</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:translate-x-1" />
            </Link>
          </div>
        </div>

        <Link
          href={targetHref}
          className="relative block overflow-hidden rounded-xl bg-stone-100 sm:col-span-5"
        >
          <img
            src={item.image}
            alt={item.name}
            className="h-36 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] sm:h-36"
          />
        </Link>
      </article>
    );
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#FAF9F6] py-8 lg:py-10">
      {/* Visible dark green ambient shadows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-20 top-1/2 -z-10 h-80 w-80 -translate-y-1/2 rounded-full bg-[#0d3331]/22 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-12 -z-10 h-72 w-72 rounded-full bg-[#062422]/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-1/2 -z-10 h-48 w-[520px] -translate-x-1/2 rounded-full bg-[#0d3331]/16 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={header}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.div
            variants={headerItem}
            className="flex items-center justify-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0d3331]"
          >
            <span aria-hidden className="h-[1px] w-8 bg-[#0d3331]/40" />
            <span>{dest.badge}</span>
            <span aria-hidden className="h-[1px] w-8 bg-[#0d3331]/40" />
          </motion.div>

          <motion.h2
            variants={headerItem}
            className="mt-2 font-serif text-3xl font-normal tracking-[-0.02em] text-[#0d3331] sm:text-4xl"
          >
            {dest.title}{" "}
            <span className="text-orange-600">{dest.titleHighlight}</span>
          </motion.h2>

          <motion.p
            variants={headerItem}
            className="mt-1.5 text-sm font-normal leading-relaxed text-slate-600"
          >
            {dest.description}
          </motion.p>
        </motion.div>

        {showAll ? (
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {dest.items.map((item) => (
              <div key={item.slug}>{renderCard(item)}</div>
            ))}
          </div>
        ) : (
          <>
            <div className="mt-6 overflow-hidden py-1">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{
                  transform: `translateX(-${(currentIndex * 100) / itemsPerView}%)`,
                }}
              >
                {dest.items.map((item) => (
                  <div
                    key={item.slug}
                    className="shrink-0 px-2"
                    style={{ width: `${100 / itemsPerView}%` }}
                  >
                    {renderCard(item)}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              {dest.ctaLabel && dest.ctaHref ? (
                <Link
                  href={dest.ctaHref}
                  className="group inline-flex items-center gap-2 bg-[#0d3331] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-[0_10px_22px_-8px_rgba(13,51,49,0.5)] transition-colors hover:bg-orange-600"
                >
                  <span>{dest.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              ) : (
                <div />
              )}

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={currentIndex === 0}
                  aria-label="Previous destination"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-stone-300 bg-white text-[#0d3331] transition-colors hover:border-[#0d3331] hover:bg-[#0d3331] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={currentIndex >= maxIndex}
                  aria-label="Next destination"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-stone-300 bg-white text-[#0d3331] transition-colors hover:border-[#0d3331] hover:bg-[#0d3331] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
