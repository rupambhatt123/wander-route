"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  ArrowUpRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  MapPin,
} from "lucide-react";
import websiteData from "@/data/websiteData.json";

interface BlogProps {
  limit?: number;
  showFilter?: boolean;
}

export default function Blog({ limit, showFilter = false }: BlogProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [mobileIndex, setMobileIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const blog =
    websiteData.categories.TravelBlog.sections.Blog.variants.WanderBlog1;

  const categories = [
    "All",
    ...Array.from(new Set(blog.posts.map((p) => p.category))),
  ];

  const filteredPosts =
    selectedCategory === "All"
      ? blog.posts
      : blog.posts.filter((p) => p.category === selectedCategory);

  const visiblePosts = limit ? filteredPosts.slice(0, limit) : filteredPosts;

  useEffect(() => {
    setMobileIndex(0);
  }, [selectedCategory, limit]);

  const maxMobileIndex = Math.max(0, visiblePosts.length - 1);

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
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#FFFDF9] via-teal-50/40 to-[#FFFDF9] py-20">
      {/* Background theme: soft glows + dotted texture */}
      <motion.div
        aria-hidden
        animate={reduceMotion ? undefined : { y: [0, 16, 0], x: [0, 10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-20 top-0 -z-10 h-80 w-80 rounded-full bg-teal-200/30 blur-3xl"
      />
      <motion.div
        aria-hidden
        animate={reduceMotion ? undefined : { y: [0, -16, 0], x: [0, -10, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-20 bottom-0 -z-10 h-96 w-96 rounded-full bg-orange-200/40 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.35] [background-image:radial-gradient(#5eead4_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <motion.div
            variants={header}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.span
              variants={headerItem}
              className="inline-block rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1 text-xs font-medium uppercase text-teal-800"
            >
              {blog.badge}
            </motion.span>
            <motion.h2
              variants={headerItem}
              className="mt-3 text-3xl font-normal tracking-tight text-slate-900 sm:text-4xl"
            >
              {blog.title}{" "}
              <span className="text-orange-500">{blog.titleHighlight}</span>
            </motion.h2>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.35, ease: "easeOut" }}
              style={{ originX: 0 }}
              className="mt-3 h-0.5 w-16 rounded-full bg-orange-400"
            />
            <motion.p
              variants={headerItem}
              className="mt-3 text-sm font-normal text-slate-600"
            >
              {blog.description}
            </motion.p>
          </motion.div>

          {limit && (
            <motion.div
              initial={{ opacity: 0, x: reduceMotion ? 0 : 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="self-start sm:self-auto"
            >
              <Link
                href="/blog"
                className="group inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white/80 px-5 py-2.5 text-xs font-medium text-slate-800 backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-orange-500 hover:text-orange-500"
              >
                All 12 Travel Stories
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </motion.div>
          )}
        </div>

        {showFilter && (
          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-8 flex gap-2 overflow-x-auto pb-2"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative shrink-0 rounded-full px-4 py-2 text-xs font-medium transition duration-300 ${
                    active
                      ? "text-white"
                      : "border border-slate-200 bg-white/80 text-slate-700 hover:-translate-y-0.5 hover:border-orange-300 hover:text-orange-500"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="blog-filter-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-orange-500 shadow-md shadow-orange-500/25"
                    />
                  )}
                  <span className="relative">{cat}</span>
                </button>
              );
            })}
          </motion.div>
        )}

        {/* Phone View: 1 card + arrow slider */}
        <div className="md:hidden">
          <div className="overflow-hidden py-1">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${mobileIndex * 100}%)` }}
            >
              {visiblePosts.map((post) => (
                <div key={post.slug} className="w-full shrink-0 px-0.5">
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-white p-2 shadow-sm ring-1 ring-slate-200">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="relative block overflow-hidden rounded-2xl"
                    >
                      <img
                        src={post.image}
                        alt={post.title}
                        className="h-52 w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />

                      <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-orange-600 shadow-sm backdrop-blur-md">
                        {post.category}
                      </span>

                      <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 text-xs font-medium text-white">
                        <MapPin className="h-3 w-3 text-amber-300" />
                        {post.location}
                      </span>
                    </Link>

                    <div className="flex flex-1 flex-col px-3 pb-3 pt-4">
                      <Link href={`/blog/${post.slug}`}>
                        <h3 className="text-lg font-medium tracking-tight text-slate-900">
                          {post.title}
                        </h3>
                      </Link>
                      <p className="mt-2 line-clamp-3 text-xs font-normal leading-relaxed text-slate-600">
                        {post.summary}
                      </p>

                      <div className="mt-auto flex items-center justify-between gap-3 pt-4 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarDays className="h-3.5 w-3.5 text-orange-500" />
                          {post.date}
                        </span>
                        <Link
                          href={`/blog/${post.slug}`}
                          aria-label={`Read ${post.title}`}
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-orange-50 text-orange-500"
                        >
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          {visiblePosts.length > 1 && (
            <div className="mt-4 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                disabled={mobileIndex === 0}
                aria-label="Previous story"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-orange-200 bg-white text-slate-700 shadow-sm transition hover:border-orange-500 hover:bg-orange-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="text-xs font-medium text-slate-600">
                {mobileIndex + 1} / {visiblePosts.length}
              </span>
              <button
                type="button"
                onClick={handleNext}
                disabled={mobileIndex >= maxMobileIndex}
                aria-label="Next story"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-orange-200 bg-white text-slate-700 shadow-sm transition hover:border-orange-500 hover:bg-orange-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* Tablet & Desktop Grid */}
        <div
          key={selectedCategory}
          className="hidden gap-7 md:grid md:grid-cols-2 lg:grid-cols-3"
        >
          {visiblePosts.map((post, idx) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (idx % 3) * 0.08, ease: "easeOut" }}
              className="group relative flex flex-col overflow-hidden rounded-3xl bg-white p-2 shadow-sm ring-1 ring-slate-200 transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-orange-900/15 hover:ring-orange-300"
            >
              {/* Image with floating chips */}
              <Link
                href={`/blog/${post.slug}`}
                className="relative block overflow-hidden rounded-2xl"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-52 w-full object-cover transition duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />

                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-orange-600 shadow-sm backdrop-blur-md">
                  {post.category}
                </span>

                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 text-xs font-medium text-white">
                  <MapPin className="h-3 w-3 text-amber-300" />
                  {post.location}
                </span>
              </Link>

              {/* Content */}
              <div className="flex flex-1 flex-col px-3 pb-3 pt-4">
                <Link href={`/blog/${post.slug}`}>
                  <h3 className="text-lg font-medium tracking-tight text-slate-900 transition group-hover:text-orange-500">
                    {post.title}
                  </h3>
                </Link>
                <p className="mt-2 line-clamp-3 text-xs font-normal leading-relaxed text-slate-600">
                  {post.summary}
                </p>

                <div className="mt-auto flex items-center justify-between gap-3 pt-4 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5 text-orange-500" />
                    {post.date}
                  </span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-orange-50 text-orange-500 transition duration-300 group-hover:bg-orange-500 group-hover:text-white">
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>

              {/* Accent line that grows on hover */}
              <span
                aria-hidden
                className="absolute inset-x-6 bottom-0 h-0.5 origin-left scale-x-0 rounded-full bg-gradient-to-r from-orange-400 to-teal-500 transition-transform duration-500 group-hover:scale-x-100"
              />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
