"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import websiteData from "@/data/websiteData.json";

interface BlogProps {
  limit?: number;
  showFilter?: boolean;
}

type BlogVariantData = {
  badge: string;
  title: string;
  titleHighlight: string;
  description: string;
  ctaLabel?: string;
  ctaHref?: string;
  posts: Array<{
    id: number;
    slug: string;
    category: string;
    location: string;
    title: string;
    summary: string;
    image: string;
  }>;
};

export default function Blog({ limit, showFilter = false }: BlogProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [mobileIndex, setMobileIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const blog = websiteData.categories.TravelBlog.sections.Blog.variants
    .WanderBlog1 as BlogVariantData;

  const categories = [
    "All",
    ...Array.from(new Set(blog.posts.map((p) => p.category))),
  ];

  const filteredPosts =
    selectedCategory === "All"
      ? blog.posts
      : blog.posts.filter((p) => p.category === selectedCategory);

  const visiblePosts =
    typeof limit === "number"
      ? filteredPosts.slice(0, limit)
      : filteredPosts;
  const featureImage = visiblePosts[0]?.image ?? blog.posts[0]?.image;
  const showCta = Boolean(
    blog.ctaLabel && blog.ctaHref && !showFilter && typeof limit === "number"
  );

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
    <section className="relative isolate bg-[#FAF9F6] py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12 lg:gap-8">
          {/* Left Sticky Editorial Panel */}
          <motion.aside
            initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative self-start overflow-hidden bg-[#0d3331] p-6 text-white shadow-[0_24px_54px_-18px_rgba(6,36,34,0.55)] sm:p-7 lg:sticky lg:top-24 lg:col-span-4"
          >
            {featureImage && (
              <>
                <img
                  src={featureImage}
                  alt={blog.titleHighlight}
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#092423]/90 via-[#0d3331]/92 to-[#061b1a]/96"
                />
              </>
            )}

            <div className="relative z-10 flex flex-col">
              <div className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-200/90">
                <span>{blog.badge}</span>
                <span aria-hidden className="h-[1px] w-7 bg-amber-200/50" />
              </div>

              <h2 className="mt-3 font-serif text-3xl font-normal leading-[1.12] tracking-[-0.02em] text-white sm:text-4xl">
                {blog.title}{" "}
                <span className="text-orange-400">{blog.titleHighlight}</span>
              </h2>

              <p className="mt-3 text-sm font-normal leading-relaxed text-teal-50/85">
                {blog.description}
              </p>

              {showCta && blog.ctaHref && (
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    href={blog.ctaHref}
                    className="group inline-flex items-center gap-2 border border-white/25 bg-[#071f1e] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-orange-500 hover:bg-orange-600"
                  >
                    <span>{blog.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              )}
            </div>
          </motion.aside>

          {/* Right Compact Cards Column */}
          <div className="lg:col-span-8">
            <motion.div
              variants={header}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="mb-5 border-b border-stone-200 pb-3"
            >
              <motion.div
                variants={headerItem}
                className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0d3331]"
              >
                <span>{blog.badge}</span>
                <span aria-hidden className="h-[1px] w-8 bg-[#0d3331]/50" />
              </motion.div>
              <motion.h3
                variants={headerItem}
                className="mt-1.5 font-serif text-2xl font-normal tracking-[-0.015em] text-[#0d3331] sm:text-3xl"
              >
                {blog.title}{" "}
                <span className="text-orange-600">{blog.titleHighlight}</span>
              </motion.h3>
            </motion.div>

            {showFilter && (
              <div className="mb-5 flex gap-2 overflow-x-auto pb-2">
                {categories.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`shrink-0 border px-3 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? "border-[#0d3331] bg-[#0d3331] text-white"
                          : "border-stone-300 bg-white text-slate-700 hover:border-[#0d3331] hover:text-[#0d3331]"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Mobile: 1 compact card + slider */}
            <div className="md:hidden">
              <div className="overflow-hidden">
                <div
                  className="flex transition-transform duration-500 ease-out"
                  style={{ transform: `translateX(-${mobileIndex * 100}%)` }}
                >
                  {visiblePosts.map((post) => (
                    <div key={post.slug} className="w-full shrink-0">
                      <article className="flex flex-col border border-stone-200/90 bg-white shadow-[0_12px_28px_-18px_rgba(6,36,34,0.32)]">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="relative block overflow-hidden"
                        >
                          <img
                            src={post.image}
                            alt={post.title}
                            className="h-36 w-full object-cover"
                          />
                        </Link>
                        <div className="flex flex-1 flex-col p-3">
                          <Link href={`/blog/${post.slug}`}>
                            <h4 className="font-serif text-base font-normal leading-snug text-[#0d3331]">
                              {post.title}
                            </h4>
                          </Link>
                          <p className="mt-1 line-clamp-2 text-xs leading-snug text-slate-600">
                            {post.summary}
                          </p>
                          <div className="mt-2.5 border-l-2 border-[#0d3331] pl-2">
                            <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#0d3331]">
                              {post.category}
                            </p>
                            <p className="text-[11px] text-slate-600">
                              {post.location}
                            </p>
                          </div>
                        </div>
                      </article>
                    </div>
                  ))}
                </div>
              </div>

              {visiblePosts.length > 1 && (
                <div className="mt-3 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handlePrev}
                    disabled={mobileIndex === 0}
                    aria-label="Previous story"
                    className="flex h-8 w-8 items-center justify-center border border-stone-300 bg-white text-[#0d3331] disabled:opacity-40"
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
                    className="flex h-8 w-8 items-center justify-center border border-stone-300 bg-white text-[#0d3331] disabled:opacity-40"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Desktop & Tablet: Compact 2-column grid */}
            <div
              key={selectedCategory}
              className="hidden gap-4 md:grid md:grid-cols-2"
            >
              {visiblePosts.map((post, idx) => (
                <motion.article
                  key={post.slug}
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.4,
                    delay: (idx % 2) * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group flex flex-col border border-stone-200/90 bg-white shadow-[0_12px_28px_-18px_rgba(6,36,34,0.3)] transition-shadow duration-300 hover:shadow-[0_18px_38px_-16px_rgba(6,36,34,0.42)]"
                >
                  <Link
                    href={`/blog/${post.slug}`}
                    className="relative block overflow-hidden"
                  >
                    <img
                      src={post.image}
                      alt={post.title}
                      className="h-36 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col p-3">
                    <Link href={`/blog/${post.slug}`}>
                      <h4 className="font-serif text-base font-normal leading-snug text-[#0d3331] transition-colors group-hover:text-orange-600">
                        {post.title}
                      </h4>
                    </Link>

                    <p className="mt-1 line-clamp-2 text-xs leading-snug text-slate-600">
                      {post.summary}
                    </p>

                    <div className="mt-2.5 border-l-2 border-[#0d3331] pl-2">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#0d3331]">
                        {post.category}
                      </p>
                      <p className="text-[11px] text-slate-600">
                        {post.location}
                      </p>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
