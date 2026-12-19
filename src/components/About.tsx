"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import websiteData from "@/data/websiteData.json";

export default function About() {
  const pathname = usePathname();
  const about =
    websiteData.categories.TravelBlog.sections.About.variants.WanderAbout1;
  const reduceMotion = useReducedMotion();
  const isAboutPage = pathname === "/about" || pathname.startsWith("/about/");

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 12 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const listItem: Variants = {
    hidden: { opacity: 0, x: reduceMotion ? 0 : -8 },
    show: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#FAF9F6] py-10 lg:py-14">
      {/* Dark green ambient shadow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-1/2 -z-10 h-[320px] w-[320px] -translate-y-1/2 rounded-full bg-[#0d3331]/14 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-[280px] w-[280px] rounded-full bg-[#062422]/16 blur-3xl"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left: Compact editorial text column */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="border-l-2 border-[#0d3331] pl-5 sm:pl-6 lg:col-span-5"
        >
          <motion.div
            variants={item}
            className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0d3331]"
          >
            <span>{about.badge}</span>
            <span aria-hidden className="h-[1.5px] w-7 bg-[#0d3331]/60" />
          </motion.div>

          <motion.h2
            variants={item}
            className="mt-2.5 font-serif text-3xl font-normal leading-[1.12] tracking-[-0.02em] text-[#0d3331] sm:text-4xl"
          >
            {about.title}{" "}
            <span className="text-orange-600">{about.titleHighlight}</span>
          </motion.h2>

          <motion.p
            variants={item}
            className="mt-2.5 text-sm font-medium leading-snug text-slate-800 sm:text-[15px]"
          >
            {about.subtitle}
          </motion.p>

          <motion.p
            variants={item}
            className="mt-2 text-sm font-normal leading-relaxed text-slate-600"
          >
            {about.description}
          </motion.p>

          <motion.ul variants={container} className="mt-3.5 space-y-2 border-t border-stone-200/80 pt-3">
            {about.highlights.map((point) => (
              <motion.li
                key={point}
                variants={listItem}
                className="flex items-start gap-2.5 text-sm leading-snug text-slate-700"
              >
                <span
                  aria-hidden
                  className="mt-2 h-[1.5px] w-3 shrink-0 bg-[#0d3331]/70"
                />
                <span>{point}</span>
              </motion.li>
            ))}
          </motion.ul>

          {!isAboutPage && (
            <motion.div variants={item} className="mt-5">
              <Link
                href={about.ctaHref}
                className="group inline-flex items-center gap-2 bg-[#0d3331] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-[0_10px_24px_-8px_rgba(13,51,49,0.5)] transition-colors hover:bg-orange-600"
              >
                <span>{about.ctaLabel}</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          )}
        </motion.div>

        {/* Right: Compact framed photograph */}
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-7"
        >
          <div className="group relative overflow-hidden bg-white shadow-[0_20px_48px_-14px_rgba(6,36,34,0.42)]">
            <img
              src={about.image}
              alt={about.titleHighlight}
              className="h-[260px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] sm:h-[320px] lg:h-[360px]"
            />
          </div>

          <div className="mt-3 flex items-baseline gap-2.5 border-t border-stone-200 pt-2.5 sm:absolute sm:-bottom-4 sm:right-5 sm:mt-0 sm:border-t-0 sm:bg-[#0d3331] sm:px-4 sm:py-2.5 sm:text-white sm:shadow-[0_12px_28px_-10px_rgba(6,36,34,0.5)]">
            <span className="font-serif text-xl font-normal text-[#0d3331] sm:text-2xl sm:text-amber-300">
              {about.experienceYears}
            </span>
            <span className="text-xs font-medium text-slate-600 sm:text-teal-50/90">
              {about.experienceLabel}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
