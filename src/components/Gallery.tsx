"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import websiteData from "@/data/websiteData.json";

export default function Gallery() {
  const gallery =
    websiteData.categories.TravelBlog.sections.Gallery.variants.WanderGallery1;
  const reduceMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const items = gallery.items;
  const activePhoto = activeIndex !== null ? items[activeIndex] : null;

  const openPhoto = (idx: number) => setActiveIndex(idx);
  const closePhoto = () => setActiveIndex(null);

  const showPrev = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length
    );
  };

  const showNext = () => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
  };

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePhoto();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, items.length]);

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

  return (
    <section className="relative isolate overflow-hidden bg-[#FAF9F6] py-10 lg:py-12">
      {/* Subtle dark green ambient shadows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-1/2 -z-10 h-72 w-72 -translate-y-1/2 rounded-full bg-[#0d3331]/12 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 bottom-0 -z-10 h-64 w-64 rounded-full bg-[#062422]/10 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Header */}
        <motion.div
          variants={header}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto mb-8 max-w-2xl text-center"
        >
          <motion.div
            variants={headerItem}
            className="flex items-center justify-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0d3331]"
          >
            <span aria-hidden className="h-[1.5px] w-8 bg-orange-600/70" />
            <span>{gallery.badge}</span>
            <span aria-hidden className="h-[1.5px] w-8 bg-orange-600/70" />
          </motion.div>

          <motion.h2
            variants={headerItem}
            className="mt-2 font-serif text-3xl font-normal tracking-[-0.02em] text-[#0d3331] sm:text-4xl"
          >
            {gallery.title}{" "}
            <span className="text-orange-600">{gallery.titleHighlight}</span>
          </motion.h2>

          <motion.p
            variants={headerItem}
            className="mt-1.5 text-sm font-normal leading-relaxed text-slate-600"
          >
            {gallery.description}
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((photo, idx) => (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => openPhoto(idx)}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 18, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: (idx % 3) * 0.06,
                ease: "easeOut",
              }}
              className="group relative h-56 w-full cursor-pointer overflow-hidden rounded-2xl border border-stone-200/80 bg-[#0d3331] text-left shadow-[0_12px_28px_-20px_rgba(13,51,49,0.28)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-18px_rgba(13,51,49,0.38)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 sm:h-60"
            >
              <img
                src={photo.image}
                alt={photo.title}
                className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
              />

              {/* Caption overlay */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#061b1a]/90 via-[#0d3331]/45 to-transparent p-4 text-white transition-transform duration-500 group-hover:-translate-y-0.5">
                <p className="font-serif text-base font-normal leading-snug">
                  {photo.title}
                </p>
                <p className="mt-0.5 flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.08em] text-amber-200">
                  <MapPin className="h-3 w-3 text-orange-400" />
                  {photo.location}
                </p>
              </div>

              {/* Bottom accent bar on hover */}
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-orange-600 transition-transform duration-500 group-hover:scale-x-100"
              />
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Slider Modal */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closePhoto}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#061b1a]/92 p-4 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
          >
            {/* Top Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto flex w-full max-w-6xl items-center justify-between text-white"
            >
              <div className="text-xs font-medium text-amber-200/90">
                {activeIndex + 1} / {items.length}
              </div>
              <button
                type="button"
                onClick={closePhoto}
                aria-label="Close gallery preview"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:border-orange-600 hover:bg-orange-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Main Slide Stage */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative mx-auto flex w-full max-w-6xl flex-1 items-center justify-center py-4"
            >
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photo"
                className="absolute left-1 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#0d3331]/80 text-white shadow-lg transition hover:border-orange-600 hover:bg-orange-600 sm:left-3"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="flex max-h-[70vh] w-full max-w-4xl flex-col items-center overflow-hidden rounded-2xl border border-white/15 bg-[#0d3331] shadow-2xl">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activePhoto.id}
                    src={activePhoto.image}
                    alt={activePhoto.title}
                    initial={reduceMotion ? false : { opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, x: -24 }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
                    className="max-h-[58vh] w-full bg-[#061b1a] object-contain"
                  />
                </AnimatePresence>

                <div className="flex w-full items-center justify-between gap-4 border-t border-white/10 bg-[#0d3331]/95 px-5 py-3 text-white">
                  <div>
                    <p className="font-serif text-base font-normal">
                      {activePhoto.title}
                    </p>
                    <p className="flex items-center gap-1 text-xs text-amber-200">
                      <MapPin className="h-3.5 w-3.5 text-orange-400" />
                      {activePhoto.location}
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next photo"
                className="absolute right-1 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#0d3331]/80 text-white shadow-lg transition hover:border-orange-600 hover:bg-orange-600 sm:right-3"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Bottom Thumbnails */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto flex max-w-4xl items-center justify-center gap-2 overflow-x-auto pb-1"
            >
              {items.map((thumb, idx) => (
                <button
                  key={thumb.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View ${thumb.title}`}
                  className={`h-12 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                    idx === activeIndex
                      ? "scale-105 border-orange-500 opacity-100"
                      : "border-transparent opacity-55 hover:opacity-90"
                  }`}
                >
                  <img
                    src={thumb.image}
                    alt={thumb.title}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
