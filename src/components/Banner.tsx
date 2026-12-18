"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import websiteData from "@/data/websiteData.json";

export default function Banner() {
  const banner =
    websiteData.categories.TravelBlog.sections.Banner.variants.WanderBanner1;
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate flex min-h-[85vh] items-center overflow-hidden bg-slate-900 text-white">
      {/* Full-bleed background image with a very slow, subtle zoom */}
      <motion.img
        src={banner.backgroundImage}
        alt={banner.titleHighlight}
        initial={{ scale: reduceMotion ? 1 : 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 8, ease: "easeOut" }}
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />

      {/* Overlays: keep text readable, fade softly into the page below */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/80 via-slate-950/50 to-slate-950/10" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-slate-950/50 to-transparent" />

      <div className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-2xl space-y-6"
        >
          <h1 className="text-4xl font-normal leading-[1.12] tracking-tight text-white drop-shadow-sm sm:text-6xl">
            {banner.titleLine1}{" "}
            <span className="text-orange-400">{banner.titleHighlight}</span>{" "}
            {banner.titleLine2}
          </h1>

          <p className="max-w-xl text-base font-normal leading-relaxed text-white/85 sm:text-lg">
            {banner.description}
          </p>

          <div className="flex flex-wrap gap-3.5 pt-2">
            {banner.buttons.map((btn, idx) => (
              <Link
                key={btn.href}
                href={btn.href}
                className={
                  idx === 0
                    ? "rounded-full bg-orange-500 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-orange-500/20 transition duration-300 hover:-translate-y-0.5 hover:bg-orange-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    : "rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-medium text-white backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                }
              >
                {btn.label}
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
