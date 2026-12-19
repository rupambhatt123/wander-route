"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import websiteData from "@/data/websiteData.json";

type WanderBannerData =
  typeof websiteData.categories.TravelBlog.sections.Banner.variants.WanderBanner1 & {
    backgroundVideo?: string;
  };

export default function Banner() {
  const banner = websiteData.categories.TravelBlog.sections.Banner.variants
    .WanderBanner1 as WanderBannerData;
  const reduceMotion = useReducedMotion();
  const hasDescription = Boolean(banner.description?.trim());

  return (
    <section className="relative isolate flex min-h-[85vh] items-center overflow-hidden bg-[#0d3331] text-white">
      {/* Background video */}
      {banner.backgroundVideo ? (
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-label={banner.titleHighlight}
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        >
          <source src={banner.backgroundVideo} type="video/mp4" />
        </video>
      ) : (
        <motion.img
          src={banner.backgroundImage}
          alt={banner.titleHighlight}
          initial={{ scale: reduceMotion ? 1 : 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 8, ease: "easeOut" }}
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
      )}

      {/* Clean editorial scrim for text contrast & bottom seam */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#091e1d]/85 via-[#0d3331]/55 to-transparent" />
<div className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-[#091e1d]/50 to-transparent" />

      <div className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl space-y-6"
        >
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-amber-200/90">
            {banner.badge}
          </p>

          <h1 className="font-display text-4xl font-normal leading-[1.08] tracking-[-0.02em] text-white sm:text-6xl">
            {banner.titleLine1}{" "}
            <span className="italic text-orange-300">
              {banner.titleHighlight}
            </span>{" "}
            {banner.titleLine2}
          </h1>

          {hasDescription && (
            <p className="max-w-xl font-sans text-[15px] font-normal leading-[1.7] text-stone-100/90 sm:text-base">
              {banner.description}
            </p>
          )}

          <div className="flex flex-wrap gap-3.5 pt-2">
            {banner.buttons.map((btn, idx) => (
              <Link
                key={btn.href}
                href={btn.href}
                className={
                  idx === 0
                    ? "rounded-full bg-orange-600 px-6 py-3 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors duration-300 hover:bg-orange-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    : "rounded-full border border-white/35 bg-white/10 px-6 py-3 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-sm transition-colors duration-300 hover:bg-white hover:text-[#0d3331] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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

