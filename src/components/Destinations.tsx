"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  ArrowUpRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  MapPin,
} from "lucide-react";
import websiteData from "@/data/websiteData.json";

export default function Destinations() {
  const dest =
    websiteData.categories.TravelBlog.sections.Destinations.variants
      .WanderDestinations1;
  const reduceMotion = useReducedMotion();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(4);

  useEffect(() => {
    const updateView = () => {
      if (window.innerWidth < 640) {
        setItemsPerView(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2);
      } else {
        setItemsPerView(4);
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
    show: { transition: { staggerChildren: 0.1 } },
  };

  const headerItem: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 14 },
    show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
  };

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-amber-50/60 via-[#FFFDF9] to-amber-50/60 py-12">
      {/* Background theme: soft glows + subtle grid texture */}
      <motion.div
        aria-hidden
        animate={reduceMotion ? undefined : { y: [0, 14, 0], x: [0, 8, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-20 -top-10 -z-10 h-72 w-72 rounded-full bg-teal-200/30 blur-3xl"
      />
      <motion.div
        aria-hidden
        animate={reduceMotion ? undefined : { y: [0, -14, 0], x: [0, -8, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -bottom-16 -left-20 -z-10 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-40 [background-image:linear-gradient(to_right,#fed7aa33_1px,transparent_1px),linear-gradient(to_bottom,#fed7aa33_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <motion.div
            variants={header}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="max-w-2xl"
          >
            <motion.span
              variants={headerItem}
              className="inline-block rounded-full border border-teal-200 bg-teal-50 px-3 py-0.5 text-xs font-medium uppercase text-teal-800"
            >
              {dest.badge}
            </motion.span>
            <motion.h2
              variants={headerItem}
              className="mt-2 text-2xl font-normal tracking-tight text-slate-900 sm:text-3xl"
            >
              {dest.title}{" "}
              <span className="text-orange-500">{dest.titleHighlight}</span>
            </motion.h2>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
              style={{ originX: 0 }}
              className="mt-2 h-0.5 w-14 rounded-full bg-orange-400"
            />
            <motion.p
              variants={headerItem}
              className="mt-2 text-sm font-normal text-slate-600"
            >
              {dest.description}
            </motion.p>
          </motion.div>

          {/* Slider Arrow Controls */}
          <div className="flex items-center gap-2 self-end">
            <button
              type="button"
              onClick={handlePrev}
              disabled={currentIndex === 0}
              aria-label="Previous destination"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-orange-200 bg-white text-slate-700 shadow-sm transition hover:border-orange-500 hover:bg-orange-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-orange-200 disabled:hover:bg-white disabled:hover:text-slate-700"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={currentIndex >= maxIndex}
              aria-label="Next destination"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-orange-200 bg-white text-slate-700 shadow-sm transition hover:border-orange-500 hover:bg-orange-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-orange-200 disabled:hover:bg-white disabled:hover:text-slate-700"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Carousel Track */}
        <div className="overflow-hidden py-1">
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
                <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white p-1.5 shadow-sm ring-1 ring-orange-100 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-900/10 hover:ring-orange-300">
                  {/* Image with floating chips */}
                  <Link
                    href="/destinations/kyoto-japan"
                    className="relative block overflow-hidden rounded-xl"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-40 w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/5 to-transparent" />

                    <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-medium text-orange-600 shadow-sm backdrop-blur-md">
                      <MapPin className="h-3 w-3" />
                      {item.region}
                    </span>

                    <span className="absolute bottom-2.5 left-2.5 rounded-full bg-teal-700/95 px-2.5 py-0.5 text-[11px] font-medium text-white shadow-sm">
                      {item.dailyBudget}
                    </span>
                  </Link>

                  {/* Content */}
                  <div className="flex flex-1 flex-col px-2.5 pb-2.5 pt-3">
                    <Link href="/destinations/kyoto-japan">
                      <h3 className="truncate text-base font-medium tracking-tight text-slate-900 transition group-hover:text-orange-500">
                        {item.name}
                      </h3>
                    </Link>
                    <p className="mt-1 line-clamp-2 text-xs font-normal leading-relaxed text-slate-600">
                      {item.summary}
                    </p>

                    {/* Single-line footer row */}
                    <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                      <span className="inline-flex min-w-0 items-center gap-1 whitespace-nowrap rounded-full bg-amber-50 px-2 py-1 text-[10px] text-slate-600">
                        <CalendarDays className="h-3 w-3 shrink-0 text-orange-500" />
                        <span className="truncate">{item.bestSeason}</span>
                      </span>
                      <Link
                        href="/destinations/kyoto-japan"
                        className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[11px] font-medium text-orange-500 transition hover:text-orange-600"
                      >
                        <span>{dest.cardCtaText.replace(" →", "")}</span>
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-50 text-orange-500 transition duration-300 group-hover:bg-orange-500 group-hover:text-white">
                          <ArrowUpRight className="h-3 w-3" />
                        </span>
                      </Link>
                    </div>
                  </div>

                  {/* Accent line that grows on hover */}
                  <span
                    aria-hidden
                    className="absolute inset-x-4 bottom-0 h-0.5 origin-left scale-x-0 rounded-full bg-gradient-to-r from-orange-400 to-teal-500 transition-transform duration-500 group-hover:scale-x-100"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
