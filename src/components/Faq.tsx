"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import websiteData from "@/data/websiteData.json";

export default function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const reduceMotion = useReducedMotion();
  const faq =
    websiteData.categories.TravelBlog.sections.FAQ.variants.WanderFAQ1;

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
        animate={reduceMotion ? undefined : { y: [0, 16, 0], x: [0, 10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-20 top-10 -z-10 h-80 w-80 rounded-full bg-teal-200/30 blur-3xl"
      />
      <motion.div
        aria-hidden
        animate={reduceMotion ? undefined : { y: [0, -16, 0], x: [0, -10, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-20 bottom-0 -z-10 h-96 w-96 rounded-full bg-orange-200/40 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.35] [background-image:radial-gradient(#fdba74_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: reduceMotion ? 0 : -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative lg:sticky lg:top-24 lg:col-span-5"
        >
          {/* Offset accent frame behind the image */}
          <div
            aria-hidden
            className="absolute -left-3 -top-3 h-full w-full rounded-3xl border-2 border-orange-300/60"
          />
          <div className="group relative overflow-hidden rounded-3xl shadow-lg shadow-orange-900/10">
            <img
              src={faq.sidebarImage}
              alt={faq.title}
              className="h-80 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-transparent" />
          </div>

          {/* Floating accent chip */}
          <motion.div
            aria-hidden
            animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-4 -right-4 hidden h-14 w-14 items-center justify-center rounded-2xl bg-teal-700 text-white shadow-lg shadow-teal-900/25 sm:flex"
          >
            <HelpCircle className="h-6 w-6" />
          </motion.div>
        </motion.div>

        {/* Text + accordion */}
        <div className="space-y-5 lg:col-span-7">
          <motion.div
            variants={header}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="space-y-4"
          >
            <motion.span
              variants={headerItem}
              className="inline-block rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1 text-xs font-medium uppercase text-orange-600"
            >
              {faq.badge}
            </motion.span>
            <motion.h2
              variants={headerItem}
              className="text-3xl font-normal tracking-tight text-slate-900 sm:text-4xl"
            >
              {faq.title}{" "}
              <span className="text-orange-500">{faq.titleHighlight}</span>
            </motion.h2>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.35, ease: "easeOut" }}
              style={{ originX: 0 }}
              className="h-0.5 w-16 rounded-full bg-orange-400"
            />
            <motion.p
              variants={headerItem}
              className="text-sm font-normal text-slate-600"
            >
              {faq.description}
            </motion.p>
          </motion.div>

          <div className="space-y-3 pt-2">
            {faq.items.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <motion.div
                  key={item.question}
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: "easeOut" }}
                  className={`relative overflow-hidden rounded-2xl border bg-white/90 backdrop-blur-sm transition duration-300 ${
                    isOpen
                      ? "border-orange-300 shadow-lg shadow-orange-900/10"
                      : "border-orange-100 shadow-sm hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-md"
                  }`}
                >
                  {/* Left accent bar grows when open */}
                  <span
                    aria-hidden
                    className={`absolute inset-y-0 left-0 w-1 origin-top rounded-full bg-gradient-to-b from-orange-400 to-teal-500 transition-transform duration-500 ${
                      isOpen ? "scale-y-100" : "scale-y-0"
                    }`}
                  />

                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium text-slate-900"
                  >
                    <span
                      className={`transition-colors duration-300 ${
                        isOpen ? "text-orange-600" : ""
                      }`}
                    >
                      {item.question}
                    </span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition duration-300 ${
                        isOpen
                          ? "bg-orange-500 text-white"
                          : "bg-orange-50 text-orange-500"
                      }`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 text-xs font-normal leading-relaxed text-slate-600">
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
      </div>
    </section>
  );
}