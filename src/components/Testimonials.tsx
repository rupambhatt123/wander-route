"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import websiteData from "@/data/websiteData.json";

type TestimonialItem = {
  id: number | string;
  name: string;
  role: string;
  review: string;
  image?: string;
};

type TestimonialsVariantData = {
  badge: string;
  title: string;
  titleHighlight: string;
  description?: string;
  items: TestimonialItem[];
};

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export default function Testimonials() {
  const data = websiteData.categories.TravelBlog.sections.Testimonials.variants
    .WanderTestimonials1 as TestimonialsVariantData;
  const reduceMotion = useReducedMotion();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);

  useEffect(() => {
    const updateView = () => {
      if (window.innerWidth < 640) {
        setItemsPerView(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2);
      } else {
        setItemsPerView(3);
      }
    };

    updateView();
    window.addEventListener("resize", updateView);
    return () => window.removeEventListener("resize", updateView);
  }, []);

  const maxIndex = Math.max(0, data.items.length - itemsPerView);

  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [currentIndex, maxIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  };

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
        className="pointer-events-none absolute -right-20 bottom-0 -z-10 h-64 w-64 rounded-full bg-[#062422]/12 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
            <span>{data.badge}</span>
            <span aria-hidden className="h-[1.5px] w-8 bg-orange-600/70" />
          </motion.div>

          <motion.h2
            variants={headerItem}
            className="mt-2 font-serif text-3xl font-normal tracking-[-0.02em] text-[#0d3331] sm:text-4xl"
          >
            {data.title}{" "}
            <span className="text-orange-600">{data.titleHighlight}</span>
          </motion.h2>

          {data.description && (
            <motion.p
              variants={headerItem}
              className="mt-1.5 text-sm font-normal leading-relaxed text-slate-600"
            >
              {data.description}
            </motion.p>
          )}
        </motion.div>

        {/* Reference-style Carousel Track */}
        <div className="mt-8 overflow-hidden py-1">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(-${(currentIndex * 100) / itemsPerView}%)`,
            }}
          >
            {data.items.map((t) => (
              <div
                key={t.id}
                className="shrink-0 px-2.5"
                style={{ width: `${100 / itemsPerView}%` }}
              >
                <article className="group relative flex h-full flex-col justify-between rounded-2xl border border-stone-200/90 border-l-[3px] border-l-[#0d3331] bg-white p-5 shadow-[0_14px_32px_-22px_rgba(13,51,49,0.3)] transition-shadow duration-300 hover:shadow-[0_20px_42px_-18px_rgba(13,51,49,0.42)]">
                  <div>
                    <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg bg-[#0d3331]/8 text-[#0d3331]">
                      <Quote className="h-4 w-4" />
                    </div>

                    <p className="text-[13px] font-normal leading-relaxed text-slate-700 sm:text-sm">
                      &ldquo;{t.review}&rdquo;
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-3 border-t border-stone-100 pt-4">
                    {t.image ? (
                      <img
                        src={t.image}
                        alt={t.name}
                        className="h-10 w-10 shrink-0 rounded-full object-cover ring-1 ring-stone-200"
                      />
                    ) : (
                      <span
                        aria-hidden
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0d3331] text-xs font-medium text-amber-100"
                      >
                        {getInitials(t.name)}
                      </span>
                    )}

                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-[#0d3331]">
                        {t.name}
                      </p>
                      <p className="truncate text-[11px] font-semibold uppercase tracking-[0.06em] text-orange-600">
                        {t.role}
                      </p>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Circular Arrows + Pagination Dots */}
        {data.items.length > itemsPerView && (
          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              disabled={currentIndex === 0}
              aria-label="Previous testimonial"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-300 bg-white text-[#0d3331] transition-colors hover:border-[#0d3331] hover:bg-[#0d3331] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-1.5">
              {Array.from({ length: maxIndex + 1 }).map((_, dotIdx) => {
                const isActive = dotIdx === currentIndex;
                return (
                  <button
                    key={dotIdx}
                    type="button"
                    onClick={() => setCurrentIndex(dotIdx)}
                    aria-label={`Go to slide ${dotIdx + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-6 bg-orange-600"
                        : "w-1.5 bg-stone-300 hover:bg-[#0d3331]/50"
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleNext}
              disabled={currentIndex >= maxIndex}
              aria-label="Next testimonial"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-300 bg-white text-[#0d3331] transition-colors hover:border-[#0d3331] hover:bg-[#0d3331] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
