"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import websiteData from "@/data/websiteData.json";

type QuoteVariantData = {
  badge: string;
  title: string;
  titleHighlight: string;
  description: string;
  ctaText: string;
  ctaHref: string;
  backgroundImage: string;
};

export default function Quote() {
  const quote = websiteData.categories.TravelBlog.sections.Quote.variants
    .WanderQuote1 as QuoteVariantData;
  const reduceMotion = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08 } },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 12 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section className="relative bg-[#FAF9F6] py-6 lg:py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-[#0d3331] shadow-[0_10px_24px_-14px_rgba(13,51,49,0.22)]">
          <div className="absolute inset-0">
            <img
              src={quote.backgroundImage}
              alt={quote.title}
              className="h-full w-full object-cover object-center"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-r from-[#0d3331]/95 via-[#0d3331]/65 to-transparent sm:via-[#0d3331]/45"
            />
          </div>

          <div className="relative z-10 flex min-h-[210px] flex-col justify-center px-5 py-7 sm:min-h-[230px] sm:px-8 sm:py-8 lg:min-h-[250px] lg:px-12">
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              className="max-w-lg space-y-2.5"
            >
              <motion.div
                variants={item}
                className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-200/95"
              >
                <span>{quote.badge}</span>
                <span aria-hidden className="h-[1px] w-7 bg-amber-200/50" />
              </motion.div>

              <motion.h2
                variants={item}
                className="font-serif text-2xl font-normal leading-[1.14] tracking-[-0.02em] text-white sm:text-3xl lg:text-[2.25rem]"
              >
                {quote.title}{" "}
                <span className="text-orange-400">{quote.titleHighlight}</span>
              </motion.h2>

              <motion.p
                variants={item}
                className="max-w-md text-xs font-normal leading-relaxed text-teal-50/90 sm:text-sm"
              >
                {quote.description}
              </motion.p>

              <motion.div variants={item} className="pt-1.5">
                <Link
                  href={quote.ctaHref}
                  className="group inline-flex items-center gap-2 bg-orange-600 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-orange-500"
                >
                  <span>{quote.ctaText}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
