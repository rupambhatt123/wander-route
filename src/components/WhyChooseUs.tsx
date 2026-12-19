"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Compass, Wallet, Map, Sun } from "lucide-react";
import websiteData from "@/data/websiteData.json";

const iconMap: Record<string, typeof Compass> = {
  compass: Compass,
  wallet: Wallet,
  map: Map,
  sun: Sun,
};

export default function WhyChooseUs() {
  const data =
    websiteData.categories.TravelBlog.sections.WhyChooseUs.variants
      .WanderWhyChooseUs1;
  const reduceMotion = useReducedMotion();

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
    <section className="relative isolate overflow-hidden bg-[#FAF9F6] py-8 lg:py-10">
      {/* Subtle dark green ambient shadows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-1/2 -z-10 h-72 w-72 -translate-y-1/2 rounded-full bg-[#0d3331]/16 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 bottom-0 -z-10 h-64 w-64 rounded-full bg-[#062422]/16 blur-3xl"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:gap-7 lg:px-8">
        {/* Left: Editorial Heading Column */}
        <motion.div
          variants={header}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="space-y-2.5 lg:col-span-3"
        >
          <motion.div
            variants={headerItem}
            className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0d3331]"
          >
            <span aria-hidden className="h-[1.5px] w-7 bg-orange-600/80" />
            <span>{data.badge}</span>
          </motion.div>

          <motion.h2
            variants={headerItem}
            className="font-serif text-3xl font-normal leading-[1.08] tracking-[-0.02em] text-[#0d3331] sm:text-4xl"
          >
            {data.title}{" "}
            <span className="block text-orange-600">{data.titleHighlight}</span>
          </motion.h2>

          <motion.p
            variants={headerItem}
            className="text-xs font-normal leading-relaxed text-slate-600 sm:text-[13px]"
          >
            {data.description}
          </motion.p>
        </motion.div>

        {/* Center: Framed Photograph with Offset Accent */}
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-4"
        >
          <div
            aria-hidden
            className="absolute -right-2.5 -top-2.5 h-28 w-28 rounded-2xl bg-[#0d3331]/85"
          />
          <div className="group relative overflow-hidden rounded-2xl bg-white shadow-[0_20px_44px_-18px_rgba(6,36,34,0.45)]">
            <img
              src={data.image}
              alt={data.titleHighlight}
              className="h-[290px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] sm:h-[340px]"
            />
          </div>
        </motion.div>

        {/* Right: Compact Feature Cards Grid */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5">
          {data.features.map((feat, idx) => {
            const Icon = iconMap[feat.icon] || Compass;
            return (
              <motion.div
                key={feat.id}
                initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex flex-col rounded-xl border border-stone-200/80 bg-white p-3.5 shadow-[0_12px_28px_-20px_rgba(13,51,49,0.32)] transition-shadow duration-300 hover:shadow-[0_18px_36px_-16px_rgba(13,51,49,0.42)]"
              >
                <div className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-lg bg-[#0d3331] text-amber-200">
                  <Icon className="h-4 w-4" />
                </div>

                <h3 className="font-serif text-base font-normal leading-snug text-[#0d3331] transition-colors group-hover:text-orange-600">
                  {feat.title}
                </h3>

                <p className="mt-1 line-clamp-3 text-xs font-normal leading-relaxed text-slate-600">
                  {feat.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
