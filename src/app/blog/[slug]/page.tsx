import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  Lightbulb,
  MapPin,
  Route,
  Wallet,
} from "lucide-react";
import websiteData from "@/data/websiteData.json";

export function generateStaticParams() {
  return websiteData.categories.TravelBlog.sections.Blog.variants.WanderBlog1.posts.map(
    (p) => ({ slug: p.slug })
  );
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blogSection =
    websiteData.categories.TravelBlog.sections.Blog.variants.WanderBlog1 as typeof websiteData.categories.TravelBlog.sections.Blog.variants.WanderBlog1 & {
      detailPage: {
        breadcrumbCurrentLabel: string;
        metaLabels: {
          bestTime: string;
          budget: string;
          transport: string;
        };
        storySection: {
          titlePrefix: string;
          titleHighlight: string;
        };
        takeawaysSection: {
          titlePrefix: string;
        };
        tipsSection: {
          title: string;
        };
        relatedSection: {
          titlePrefix: string;
          titleHighlight: string;
        };
        sidebar: {
          jumpHeading: string;
          jumpLinks: { label: string; href: string }[];
          snapshotHeading: string;
          snapshotLabels: {
            category: string;
            location: string;
            bestTime: string;
            budget: string;
          };
          cta: {
            badge: string;
            titlePrefix: string;
            titleSuffix: string;
            description: string;
            buttonText: string;
          };
        };
      };
    };

  const pageBanner =
    websiteData.categories.TravelBlog.sections.PageBanners.variants
      .WanderPageBanner1;
  const post = blogSection.posts.find((p) => p.slug === slug);

  if (!post) notFound();

  const detail = blogSection.detailPage;
  const relatedPosts = blogSection.posts
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);

  return (
    <div className="relative isolate scroll-smooth overflow-x-clip bg-gradient-to-b from-amber-50/50 via-[#FFFDF9] to-teal-50/40">
      {/* Page Banner — sirf Home > Blog > Blog Detail breadcrumb */}
      <header className="relative overflow-hidden border-b border-orange-100 bg-gradient-to-r from-teal-950 via-[#0d3331] to-slate-950 py-5 text-amber-50">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-orange-500/20 blur-3xl"
        />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-amber-100/75"
          >
            <Link
              href={pageBanner.homeHref}
              className="transition hover:text-amber-300"
            >
              {pageBanner.homeLabel}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-amber-300/60" />
            <Link href="/blog" className="transition hover:text-amber-300">
              {pageBanner.pages.blog.currentLabel}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-amber-300/60" />
            <span className="font-medium text-amber-300">
              {detail.breadcrumbCurrentLabel}
            </span>
          </nav>
        </div>
      </header>

      <article className="py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
            {/* MAIN ARTICLE (Left 8 cols) */}
            <div className="space-y-5 lg:col-span-8">
              {/* Hero / Overview */}
              <section
                id="overview"
                className="scroll-mt-24 overflow-hidden rounded-2xl border border-orange-100 bg-white p-4 shadow-sm"
              >
                <div className="relative mb-4 overflow-hidden rounded-xl">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-64 w-full object-cover sm:h-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-medium uppercase backdrop-blur-md">
                      <MapPin className="h-3 w-3 text-amber-300" />
                      {post.category} • {post.location}
                    </span>
                    <h1 className="mt-1.5 text-2xl font-normal leading-tight tracking-tight sm:text-4xl">
                      {post.title}
                    </h1>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 text-xs text-slate-500">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <CalendarDays className="h-3.5 w-3.5 text-orange-500" />
                      {post.date}
                    </span>
                    <span className="inline-flex items-center gap-1 text-teal-700">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime}
                    </span>
                  </div>
                  <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[11px] font-medium text-orange-600">
                    {post.location}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  {post.summary}
                </p>

                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  <div className="flex items-center gap-2.5 rounded-xl border border-orange-100 bg-amber-50/40 p-2.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-500/10 text-orange-600">
                      <Clock className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] uppercase tracking-wide text-slate-500">
                        {detail.metaLabels.bestTime}
                      </p>
                      <p className="truncate text-xs font-medium text-slate-900">
                        {post.bestTime}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 rounded-xl border border-orange-100 bg-amber-50/40 p-2.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-500/10 text-orange-600">
                      <Wallet className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] uppercase tracking-wide text-slate-500">
                        {detail.metaLabels.budget}
                      </p>
                      <p className="truncate text-xs font-medium text-slate-900">
                        {post.budget}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 rounded-xl border border-orange-100 bg-amber-50/40 p-2.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-500/10 text-orange-600">
                      <Route className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] uppercase tracking-wide text-slate-500">
                        {detail.metaLabels.transport}
                      </p>
                      <p className="truncate text-xs font-medium text-slate-900">
                        {post.transport}
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Full Article Content */}
              <section
                id="story"
                className="scroll-mt-24 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm"
              >
                <div className="mb-3 flex items-center gap-2 text-teal-800">
                  <BookOpen className="h-4 w-4 text-orange-500" />
                  <h2 className="text-lg font-normal tracking-tight text-slate-900">
                    {detail.storySection.titlePrefix}{" "}
                    <span className="text-orange-500">
                      {detail.storySection.titleHighlight}
                    </span>
                  </h2>
                </div>
                <div className="space-y-4 text-sm leading-7 text-slate-700 sm:text-[15px]">
                  {post.content.map((para, index) => (
                    <p key={index}>{para}</p>
                  ))}
                </div>
              </section>

              {/* Key Takeaways */}
              {post.keyTakeaways.length > 0 && (
                <section
                  id="takeaways"
                  className="scroll-mt-24 rounded-2xl border border-teal-100 bg-white p-4 shadow-sm"
                >
                  <h2 className="mb-3 text-base font-normal tracking-tight text-slate-900">
                    {detail.takeawaysSection.titlePrefix}{" "}
                    <span className="text-orange-500">{post.location}</span>
                  </h2>
                  <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {post.keyTakeaways.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 rounded-xl border border-teal-100 bg-teal-50/40 px-3 py-2 text-xs text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-700" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Field Tips */}
              {post.proTips.length > 0 && (
                <section
                  id="tips"
                  className="scroll-mt-24 rounded-2xl border border-orange-100 bg-white p-4 shadow-sm"
                >
                  <div className="mb-3 flex items-center gap-2">
                    <Lightbulb className="h-4 w-4 text-orange-500" />
                    <h2 className="text-base font-normal tracking-tight text-slate-900">
                      {detail.tipsSection.title}
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                    {post.proTips.map((tip) => (
                      <div
                        key={tip.title}
                        className="rounded-xl border border-amber-100 bg-amber-50/40 p-3"
                      >
                        <h3 className="text-xs font-medium text-slate-900">
                          {tip.title}
                        </h3>
                        <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                          {tip.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Related Stories */}
              {relatedPosts.length > 0 && (
                <section id="more-stories" className="scroll-mt-24 pt-1">
                  <h2 className="mb-3 text-lg font-normal tracking-tight text-slate-900">
                    {detail.relatedSection.titlePrefix}{" "}
                    <span className="text-orange-500">
                      {detail.relatedSection.titleHighlight}
                    </span>
                  </h2>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {relatedPosts.map((related) => (
                      <Link
                        key={related.slug}
                        href={`/blog/${related.slug}`}
                        className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm transition hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-md"
                      >
                        <img
                          src={related.image}
                          alt={related.title}
                          className="h-36 w-full rounded-xl object-cover transition duration-500 group-hover:scale-105"
                        />
                        <div className="flex flex-1 flex-col p-2.5">
                          <p className="flex items-center gap-3 text-[11px] font-medium text-orange-500">
                            <span>{related.location}</span>
                            <span className="text-teal-700">
                              {related.readTime}
                            </span>
                          </p>
                          <h3 className="mt-1 text-sm font-medium text-slate-900 group-hover:text-orange-500">
                            {related.title}
                          </h3>
                          <p className="mt-1 line-clamp-2 text-[11px] text-slate-600">
                            {related.summary}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* STICKY RIGHT SIDEBAR (4 cols) */}
            <aside className="space-y-4 lg:sticky lg:top-24 lg:col-span-4">
              {/* On This Article */}
              <div className="rounded-2xl border border-orange-100 bg-white p-4 shadow-sm">
                <div className="mb-2.5 flex items-center gap-2 text-slate-900">
                  <Compass className="h-4 w-4 text-orange-500" />
                  <h3 className="text-sm font-medium">
                    {detail.sidebar.jumpHeading}
                  </h3>
                </div>
                <nav className="grid grid-cols-2 gap-1.5 lg:grid-cols-1">
                  {detail.sidebar.jumpLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs text-slate-600 transition hover:bg-amber-50 hover:text-orange-600"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-60" />
                    </a>
                  ))}
                </nav>
              </div>

              {/* Article Snapshot */}
              <div className="rounded-2xl border border-teal-100 bg-teal-50/50 p-4">
                <h3 className="text-sm font-medium text-teal-950">
                  {detail.sidebar.snapshotHeading}
                </h3>
                <dl className="mt-2.5 space-y-2 text-xs">
                  <div className="flex justify-between gap-2 border-b border-teal-100 pb-1.5">
                    <dt className="text-slate-500">
                      {detail.sidebar.snapshotLabels.category}
                    </dt>
                    <dd className="font-medium text-slate-900">
                      {post.category}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-teal-100 pb-1.5">
                    <dt className="text-slate-500">
                      {detail.sidebar.snapshotLabels.location}
                    </dt>
                    <dd className="font-medium text-slate-900">
                      {post.location}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-teal-100 pb-1.5">
                    <dt className="text-slate-500">
                      {detail.sidebar.snapshotLabels.bestTime}
                    </dt>
                    <dd className="font-medium text-slate-900">
                      {post.bestTime}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-500">
                      {detail.sidebar.snapshotLabels.budget}
                    </dt>
                    <dd className="font-medium text-teal-800">{post.budget}</dd>
                  </div>
                </dl>
              </div>

              {/* Destination Guide CTA */}
              <div className="rounded-2xl bg-gradient-to-br from-teal-900 to-slate-900 p-4 text-white shadow-sm">
                <p className="text-[11px] font-medium uppercase tracking-wider text-amber-300">
                  {detail.sidebar.cta.badge}
                </p>
                <h3 className="mt-1 text-base font-normal leading-snug">
                  {detail.sidebar.cta.titlePrefix} {post.location}{" "}
                  {detail.sidebar.cta.titleSuffix}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-amber-50/80">
                  {detail.sidebar.cta.description}
                </p>
                <Link
                  href={`/destinations/${post.destinationSlug}`}
                  className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-orange-500 px-4 py-2 text-xs font-medium text-white transition hover:bg-orange-600"
                >
                  {detail.sidebar.cta.buttonText}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </article>
    </div>
  );
}
