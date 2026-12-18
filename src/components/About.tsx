"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import websiteData from "@/data/websiteData.json";

export default function About() {
  const about =
    websiteData.categories.TravelBlog.sections.About.variants.WanderAbout1;
  const reduceMotion = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  const listItem: Variants = {
    hidden: { opacity: 0, x: reduceMotion ? 0 : -12 },
    show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" } },
  };

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#FFFDF9] via-orange-50/60 to-[#FFFDF9] py-16 lg:py-20">
      {/* Background theme: soft glows + subtle dotted texture */}
      <motion.div
        aria-hidden
        animate={reduceMotion ? undefined : { y: [0, -14, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-24 top-10 -z-10 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl"
      />
      <motion.div
        aria-hidden
        animate={reduceMotion ? undefined : { y: [0, 14, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-80 w-80 rounded-full bg-teal-200/30 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.35] [background-image:radial-gradient(#fdba74_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
        {/* Image side */}
        <motion.div
          initial={{ opacity: 0, x: reduceMotion ? 0 : -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative"
        >
          {/* Offset accent frame behind the image */}
          <div
            aria-hidden
            className="absolute -left-3 -top-3 h-full w-full rounded-3xl border-2 border-orange-300/60"
          />
          <div className="group relative overflow-hidden rounded-3xl shadow-lg shadow-orange-900/10">
            <img
              src={about.image}
              alt={about.titleHighlight}
              className="h-80 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/25 via-transparent to-transparent" />
          </div>

          <motion.div
            initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.5, ease: "easeOut" }}
            className="mt-3 sm:absolute sm:-bottom-4 sm:-right-4 sm:mt-0"
          >
            <motion.div
              animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="rounded-2xl bg-teal-800 px-5 py-3 text-white shadow-md"
            >
              <p className="text-xl font-normal tracking-tight text-amber-300">
                {about.experienceYears}
              </p>
              <p className="text-xs font-normal text-amber-50/90">
                {about.experienceLabel}
              </p>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Text side */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="space-y-3"
        >
          <motion.span
            variants={item}
            className="inline-block rounded-full border border-orange-200 bg-orange-50 px-3 py-0.5 text-xs font-medium uppercase text-orange-600"
          >
            {about.badge}
          </motion.span>

          <motion.h2
            variants={item}
            className="text-2xl font-normal leading-tight tracking-tight text-slate-900 sm:text-3xl lg:whitespace-nowrap"
          >
            {about.title}{" "}
            <span className="text-orange-500">{about.titleHighlight}</span>
          </motion.h2>

          <motion.p variants={item} className="text-sm font-medium text-slate-800">
            {about.subtitle}
          </motion.p>

          <motion.p
            variants={item}
            className="text-sm font-normal leading-relaxed text-slate-600"
          >
            {about.description}
          </motion.p>

          <motion.ul
            variants={container}
            className="space-y-2 rounded-2xl border border-orange-100 bg-white/70 p-4 backdrop-blur-sm"
          >
            {about.highlights.map((point) => (
              <motion.li
                key={point}
                variants={listItem}
                className="flex items-start gap-2 text-sm text-slate-700"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                <span>{point}</span>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </div>
    </section>
  );
}