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
    show: { transition: { staggerChildren: 0.1 } },
  };

  const headerItem: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-amber-50/60 via-[#FFFDF9] to-amber-50/60 py-20">
      {/* Background theme: soft glows + dotted texture */}
      <motion.div
        aria-hidden
        animate={reduceMotion ? undefined : { y: [0, 16, 0], x: [0, -10, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-20 top-0 -z-10 h-80 w-80 rounded-full bg-orange-200/40 blur-3xl"
      />
      <motion.div
        aria-hidden
        animate={reduceMotion ? undefined : { y: [0, -16, 0], x: [0, 10, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-20 bottom-0 -z-10 h-96 w-96 rounded-full bg-teal-200/30 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.35] [background-image:radial-gradient(#fdba74_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={header}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-10 max-w-2xl"
        >
          <motion.span
            variants={headerItem}
            className="inline-block rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1 text-xs font-medium uppercase text-orange-600"
          >
            {gallery.badge}
          </motion.span>
          <motion.h2
            variants={headerItem}
            className="mt-3 text-3xl font-normal tracking-tight text-slate-900 sm:text-4xl"
          >
            {gallery.title}{" "}
            <span className="text-orange-500">{gallery.titleHighlight}</span>
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.35, ease: "easeOut" }}
            style={{ originX: 0 }}
            className="mt-3 h-0.5 w-16 rounded-full bg-orange-400"
          />
          <motion.p
            variants={headerItem}
            className="mt-3 text-sm font-normal text-slate-600"
          >
            {gallery.description}
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((photo, idx) => (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => openPhoto(idx)}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 24, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: (idx % 3) * 0.08,
                ease: "easeOut",
              }}
              className="group relative h-64 w-full cursor-pointer overflow-hidden rounded-2xl bg-slate-900 text-left shadow-sm ring-1 ring-orange-100 transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-orange-900/20 hover:ring-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
            >
              <img
                src={photo.image}
                alt={photo.title}
                className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-110"
              />

              {/* Caption overlay: text lifts slightly on hover */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent p-4 text-white transition-transform duration-500 group-hover:-translate-y-1">
                <p className="text-sm font-medium">{photo.title}</p>
                <p className="flex items-center gap-1 text-xs text-amber-300">
                  <MapPin className="h-3 w-3" />
                  {photo.location}
                </p>
              </div>

              {/* Accent line that grows on hover */}
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-orange-400 to-teal-400 transition-transform duration-500 group-hover:scale-x-100"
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
            className="fixed inset-0 z-50 flex flex-col justify-between bg-slate-950/92 p-4 backdrop-blur-md sm:p-6"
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
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-orange-500 hover:border-orange-500"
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
                className="absolute left-1 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-slate-900/75 text-white shadow-lg transition hover:border-orange-400 hover:bg-orange-500 sm:left-3"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="flex max-h-[70vh] w-full max-w-4xl flex-col items-center overflow-hidden rounded-2xl border border-white/15 bg-slate-900 shadow-2xl">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activePhoto.id}
                    src={activePhoto.image}
                    alt={activePhoto.title}
                    initial={reduceMotion ? false : { opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, x: -24 }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
                    className="max-h-[58vh] w-full object-contain bg-slate-950"
                  />
                </AnimatePresence>

                <div className="flex w-full items-center justify-between gap-4 border-t border-white/10 bg-slate-900/95 px-5 py-3 text-white">
                  <div>
                    <p className="text-sm font-medium">{activePhoto.title}</p>
                    <p className="flex items-center gap-1 text-xs text-amber-300">
                      <MapPin className="h-3.5 w-3.5" />
                      {activePhoto.location}
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next photo"
                className="absolute right-1 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-slate-900/75 text-white shadow-lg transition hover:border-orange-400 hover:bg-orange-500 sm:right-3"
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
                      ? "scale-105 border-orange-400 opacity-100"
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
