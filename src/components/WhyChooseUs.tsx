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
    hidden: { opacity: 0, y: reduceMotion ? 0 : 14 },
    show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
  };

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#FFFDF9] via-teal-50/40 to-[#FFFDF9] py-10 lg:py-12">
      {/* Background theme: soft glows + dotted texture */}
      <motion.div
        aria-hidden
        animate={reduceMotion ? undefined : { y: [0, 14, 0], x: [0, 10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-24 top-0 -z-10 h-64 w-64 rounded-full bg-teal-200/30 blur-3xl"
      />
      <motion.div
        aria-hidden
        animate={reduceMotion ? undefined : { y: [0, -14, 0], x: [0, -10, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.35] [background-image:radial-gradient(#5eead4_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Text + features */}
        <div className="space-y-4 lg:col-span-7">
          <motion.div
            variants={header}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="space-y-2.5"
          >
            <motion.span
              variants={headerItem}
              className="inline-block rounded-full border border-orange-200 bg-orange-50 px-3 py-0.5 text-xs font-medium uppercase text-orange-600"
            >
              {data.badge}
            </motion.span>
            <motion.h2
              variants={headerItem}
              className="text-2xl font-normal tracking-tight text-slate-900 sm:text-3xl lg:whitespace-nowrap"
            >
              {data.title}{" "}
              <span className="text-orange-500">{data.titleHighlight}</span>
            </motion.h2>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
              style={{ originX: 0 }}
              className="h-0.5 w-14 rounded-full bg-orange-400"
            />
            <motion.p
              variants={headerItem}
              className="text-sm font-normal text-slate-600"
            >
              {data.description}
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
            {data.features.map((feat, idx) => {
              const Icon = iconMap[feat.icon] || Compass;
              return (
                <motion.div
                  key={feat.id}
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: "easeOut" }}
                  className="group relative overflow-hidden rounded-2xl border border-teal-100 bg-white/80 p-3.5 shadow-sm backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-teal-300 hover:shadow-lg hover:shadow-teal-900/10"
                >
                  {/* Corner glow on hover */}
                  <div
                    aria-hidden
                    className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-teal-200/0 blur-2xl transition duration-500 group-hover:bg-teal-200/60"
                  />

                  <div className="relative mb-2.5 flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700 ring-1 ring-teal-100 transition duration-300 group-hover:bg-teal-700 group-hover:text-white group-hover:ring-teal-700">
                    <Icon className="h-5 w-5 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110" />
                  </div>

                  <h3 className="relative text-sm font-medium text-slate-900">
                    {feat.title}
                  </h3>
                  <p className="relative mt-0.5 text-xs font-normal leading-relaxed text-slate-600">
                    {feat.description}
                  </p>

                  {/* Accent line that grows on hover */}
                  <span
                    aria-hidden
                    className="absolute inset-x-4 bottom-0 h-0.5 origin-left scale-x-0 rounded-full bg-gradient-to-r from-teal-500 to-orange-400 transition-transform duration-500 group-hover:scale-x-100"
                  />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: reduceMotion ? 0 : 22 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative lg:col-span-5"
        >
          {/* Offset accent frame behind the image */}
          <div
            aria-hidden
            className="absolute -bottom-2.5 -right-2.5 h-full w-full rounded-3xl border-2 border-orange-300/60"
          />
          <div className="group relative overflow-hidden rounded-3xl shadow-md shadow-teal-900/10">
            <img
              src={data.image}
              alt={data.titleHighlight}
              className="h-[320px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-transparent" />
          </div>

          {/* Small floating accent chip */}
          <motion.div
            aria-hidden
            animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-3 top-6 hidden h-11 w-11 items-center justify-center rounded-xl bg-orange-500 text-white shadow-md shadow-orange-500/30 sm:flex"
          >
            <Compass className="h-5 w-5" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
