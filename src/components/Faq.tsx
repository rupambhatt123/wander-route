"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { Minus, Plus } from "lucide-react";
import websiteData from "@/data/websiteData.json";

export default function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();
  const faq =
    websiteData.categories.TravelBlog.sections.FAQ.variants.WanderFAQ1;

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
        className="pointer-events-none absolute -left-24 top-1/2 -z-10 h-72 w-72 -translate-y-1/2 rounded-full bg-[#0d3331]/14 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 top-0 -z-10 h-64 w-64 rounded-full bg-[#062422]/12 blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Header */}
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
            <span aria-hidden className="h-[1.5px] w-8 bg-orange-600/70" />
            <span>{faq.badge}</span>
            <span aria-hidden className="h-[1.5px] w-8 bg-orange-600/70" />
          </motion.div>

          <motion.h2
            variants={headerItem}
            className="mt-2 font-serif text-3xl font-normal tracking-[-0.02em] text-[#0d3331] sm:text-4xl"
          >
            {faq.title}{" "}
            <span className="text-orange-600">{faq.titleHighlight}</span>
          </motion.h2>

          <motion.p
            variants={headerItem}
            className="mt-1.5 text-sm font-normal leading-relaxed text-slate-600"
          >
            {faq.description}
          </motion.p>
        </motion.div>

        {/* 2-Column Numbered Accordion Grid */}
        <div className="mt-8 grid grid-cols-1 items-start gap-3 md:grid-cols-2 md:gap-4">
          {faq.items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <motion.div
                key={item.question}
                initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: (idx % 2) * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`overflow-hidden rounded-xl border bg-white transition-shadow duration-300 ${
                  isOpen
                    ? "border-[#0d3331]/30 shadow-[0_14px_32px_-20px_rgba(13,51,49,0.4)]"
                    : "border-stone-200/90 shadow-[0_8px_24px_-18px_rgba(13,51,49,0.22)] hover:border-stone-300 hover:shadow-[0_12px_28px_-18px_rgba(13,51,49,0.32)]"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
                >
                  <div className="flex min-w-0 items-baseline gap-2.5">
                    <span className="shrink-0 font-serif text-sm font-medium text-orange-600 tabular-nums">
                      {idx + 1}.
                    </span>
                    <span
                      className={`text-[13px] font-medium leading-snug transition-colors sm:text-sm ${
                        isOpen ? "text-[#0d3331]" : "text-slate-900"
                      }`}
                    >
                      {item.question}
                    </span>
                  </div>

                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                      isOpen
                        ? "bg-orange-600 text-white"
                        : "bg-[#0d3331] text-white"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-3.5 w-3.5" />
                    ) : (
                      <Plus className="h-3.5 w-3.5" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-stone-100 px-4 pb-3.5 pl-9 pt-2.5 text-xs font-normal leading-relaxed text-slate-600 sm:text-[13px]">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
