"use client";

import { useState } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import websiteData from "@/data/websiteData.json";

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export default function Testimonials() {
  const data =
    websiteData.categories.TravelBlog.sections.Testimonials.variants
      .WanderTestimonials1;
  const reduceMotion = useReducedMotion();
  const [mobileIndex, setMobileIndex] = useState(0);

  const maxMobileIndex = Math.max(0, data.items.length - 1);

  const handlePrev = () => {
    setMobileIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setMobileIndex((prev) => Math.min(maxMobileIndex, prev + 1));
  };

  const header: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
  };

  const headerItem: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#FFFDF9] via-orange-50/50 to-[#FFFDF9] py-20">
      {/* Background theme: soft glows + dotted texture */}
      <motion.div
        aria-hidden
        animate={reduceMotion ? undefined : { y: [0, 16, 0], x: [0, 10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-20 top-0 -z-10 h-80 w-80 rounded-full bg-orange-200/40 blur-3xl"
      />
      <motion.div
        aria-hidden
        animate={reduceMotion ? undefined : { y: [0, -16, 0], x: [0, -10, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-20 bottom-0 -z-10 h-96 w-96 rounded-full bg-teal-200/30 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.35] [background-image:radial-gradient(#fdba74_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />

      {/* Large decorative quote mark */}
      <Quote
        aria-hidden
        className="pointer-events-none absolute right-8 top-10 -z-10 hidden h-40 w-40 rotate-180 text-orange-200/40 lg:block"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={header}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-12 max-w-2xl"
        >
          <motion.span
            variants={headerItem}
            className="inline-block rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1 text-xs font-medium uppercase text-teal-800"
          >
            {data.badge}
          </motion.span>
          <motion.h2
            variants={headerItem}
            className="mt-3 text-3xl font-normal tracking-tight text-slate-900 sm:text-4xl"
          >
            {data.title}{" "}
            <span className="text-orange-500">{data.titleHighlight}</span>
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.35, ease: "easeOut" }}
            style={{ originX: 0 }}
            className="mt-3 h-0.5 w-16 rounded-full bg-orange-400"
          />
        </motion.div>

        {/* Phone View: 1 card + arrow slider */}
        <div className="md:hidden">
          <div className="overflow-hidden py-1">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${mobileIndex * 100}%)` }}
            >
              {data.items.map((t) => (
                <div key={t.id} className="w-full shrink-0 px-0.5">
                  <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-amber-200/70 bg-white/85 p-6 shadow-sm backdrop-blur-sm">
                    <div className="relative">
                      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-500 ring-1 ring-orange-100">
                        <Quote className="h-5 w-5" />
                      </div>
                      <p className="text-sm font-normal leading-relaxed text-slate-700">
                        “{t.review}”
                      </p>
                    </div>

                    <div className="relative mt-5 flex items-center gap-3 border-t border-amber-200/60 pt-4">
                      <span
                        aria-hidden
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-700 text-xs font-medium text-white ring-2 ring-teal-100"
                      >
                        {getInitials(t.name)}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-slate-900">
                          {t.name}
                        </p>
                        <p className="text-xs font-normal text-teal-700">
                          {t.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {data.items.length > 1 && (
            <div className="mt-4 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                disabled={mobileIndex === 0}
                aria-label="Previous testimonial"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-orange-200 bg-white text-slate-700 shadow-sm transition hover:border-orange-500 hover:bg-orange-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="text-xs font-medium text-slate-600">
                {mobileIndex + 1} / {data.items.length}
              </span>
              <button
                type="button"
                onClick={handleNext}
                disabled={mobileIndex >= maxMobileIndex}
                aria-label="Next testimonial"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-orange-200 bg-white text-slate-700 shadow-sm transition hover:border-orange-500 hover:bg-orange-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* Desktop & Tablet Grid */}
        <div className="hidden gap-6 md:grid md:grid-cols-3">
          {data.items.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: "easeOut" }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-amber-200/70 bg-white/85 p-6 shadow-sm backdrop-blur-sm transition duration-300 hover:-translate-y-2 hover:border-orange-300 hover:shadow-2xl hover:shadow-orange-900/10"
            >
              {/* Corner glow on hover */}
              <div
                aria-hidden
                className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-orange-200/0 blur-2xl transition duration-500 group-hover:bg-orange-200/60"
              />

              <div className="relative">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-500 ring-1 ring-orange-100 transition duration-300 group-hover:bg-orange-500 group-hover:text-white group-hover:ring-orange-500">
                  <Quote className="h-5 w-5 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110" />
                </div>
                <p className="text-sm font-normal leading-relaxed text-slate-700">
                  “{t.review}”
                </p>
              </div>

              <div className="relative mt-5 flex items-center gap-3 border-t border-amber-200/60 pt-4">
                <span
                  aria-hidden
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-700 text-xs font-medium text-white ring-2 ring-teal-100"
                >
                  {getInitials(t.name)}
                </span>
                <div>
                  <p className="text-sm font-medium text-slate-900">{t.name}</p>
                  <p className="text-xs font-normal text-teal-700">{t.role}</p>
                </div>
              </div>

              {/* Accent line that grows on hover */}
              <span
                aria-hidden
                className="absolute inset-x-6 bottom-0 h-0.5 origin-left scale-x-0 rounded-full bg-gradient-to-r from-orange-400 to-teal-500 transition-transform duration-500 group-hover:scale-x-100"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
