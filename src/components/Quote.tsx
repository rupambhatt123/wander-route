"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import websiteData from "@/data/websiteData.json";

export default function Quote() {
  const quote =
    websiteData.categories.TravelBlog.sections.Quote.variants.WanderQuote1;
  const reduceMotion = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-r from-orange-500 via-amber-500 to-teal-700 py-16 text-white">
      {/* Slow light sweep across the gradient */}
      <motion.div
        aria-hidden
        animate={reduceMotion ? undefined : { x: ["-60%", "160%"] }}
        transition={{ duration: 9, repeat: Infinity, ease: "linear", repeatDelay: 2 }}
        className="pointer-events-none absolute inset-y-0 -z-10 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />

      {/* Floating soft circles */}
      <motion.div
        aria-hidden
        animate={reduceMotion ? undefined : { y: [0, 14, 0], x: [0, 8, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-16 -top-16 -z-10 h-64 w-64 rounded-full bg-white/15 blur-2xl"
      />
      <motion.div
        aria-hidden
        animate={reduceMotion ? undefined : { y: [0, -14, 0], x: [0, -8, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -bottom-20 right-10 -z-10 h-72 w-72 rounded-full bg-teal-300/20 blur-3xl"
      />

      {/* Subtle dotted texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-30 [background-image:radial-gradient(rgba(255,255,255,0.55)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]"
      />

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-4 sm:px-6 md:flex-row lg:px-8">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-2xl space-y-3"
        >
          <motion.span
            variants={item}
            className="inline-block rounded-full border border-white/25 bg-white/15 px-3 py-1 text-xs font-medium uppercase tracking-wider backdrop-blur-md"
          >
            {quote.badge}
          </motion.span>
          <motion.h2
            variants={item}
            className="text-2xl font-normal tracking-tight sm:text-3xl"
          >
            {quote.title}
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.35, ease: "easeOut" }}
            style={{ originX: 0 }}
            className="h-0.5 w-16 rounded-full bg-white/70"
          />
          <motion.p variants={item} className="text-sm font-normal text-white/90">
            {quote.description}
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: reduceMotion ? 0 : 24, scale: reduceMotion ? 1 : 0.95 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          className="shrink-0"
        >
          <Link
            href={quote.ctaHref}
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-slate-950 px-7 py-3 text-sm font-medium text-amber-300 shadow-lg shadow-slate-950/30 transition duration-300 hover:-translate-y-0.5 hover:bg-slate-900 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {/* Shine sweep on hover */}
            <span
              aria-hidden
              className="absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-all duration-700 group-hover:left-[150%]"
            />
            <span className="relative">{quote.ctaText}</span>
            <ArrowUpRight className="relative h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}