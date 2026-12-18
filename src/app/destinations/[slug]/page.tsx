import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowUpRight,
  Banknote,
  BedDouble,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  Lightbulb,
  Luggage,
  MapPin,
  Train,
  Utensils,
  Wallet,
} from "lucide-react";
import websiteData from "@/data/websiteData.json";

interface ItineraryDay {
  day: string;
  title: string;
  details: string;
}

interface QuickLink {
  label: string;
  href: string;
}

interface BudgetRow {
  item: string;
  cost: string;
}

interface StayOption {
  area: string;
  bestFor: string;
  note: string;
}

interface DestinationDetailConfig {
  bannerSuffix: string;
  statsLabels: {
    bestSeason: string;
    dailyBudget: string;
    currency: string;
  };
  highlightsSection: {
    titlePrefix: string;
  };
  itinerarySection: {
    titlePrefix: string;
    titleHighlight: string;
  };
  budgetSection: {
    title: string;
  };
  staySection: {
    title: string;
  };
  gettingAroundSection: {
    title: string;
  };
  localFoodSection: {
    title: string;
  };
  packingSection: {
    title: string;
  };
  travelTipsSection: {
    title: string;
  };
  relatedSection: {
    titlePrefix: string;
  };
  sidebar: {
    jumpHeading: string;
    jumpLinks: QuickLink[];
    snapshotHeading: string;
    snapshotLabels: {
      region: string;
      bestSeason: string;
      dailyBudget: string;
      currency: string;
    };
    cta: {
      badge: string;
      titlePrefix: string;
      titleSuffix: string;
      description: string;
      buttonText: string;
    };
  };
}

export function generateStaticParams() {
  return websiteData.categories.TravelBlog.sections.Destinations.variants.WanderDestinations1.items.map(
    (d) => ({ slug: d.slug })
  );
}

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const destSection =
    websiteData.categories.TravelBlog.sections.Destinations.variants
      .WanderDestinations1 as typeof websiteData.categories.TravelBlog.sections.Destinations.variants.WanderDestinations1 & {
      detailPage: DestinationDetailConfig;
    };
  const pageBanner =
    websiteData.categories.TravelBlog.sections.PageBanners.variants
      .WanderPageBanner1;
  const destination = destSection.items.find((d) => d.slug === slug);

  if (!destination) notFound();

  const detail = destSection.detailPage;
  const extra = destination as typeof destination & {
    quickJumpLinks?: QuickLink[];
    itinerary?: ItineraryDay[];
    budgetBreakdown?: BudgetRow[];
    whereToStay?: StayOption[];
    gettingAround?: string[];
    localFood?: string[];
    packingTips?: string[];
    travelTips?: string[];
  };

  const relatedPosts =
    websiteData.categories.TravelBlog.sections.Blog.variants.WanderBlog1.posts.filter(
      (p) => p.destinationSlug === destination.slug
    );

  const stats = [
    {
      label: detail.statsLabels.bestSeason,
      value: destination.bestSeason,
      Icon: CalendarDays,
    },
    {
      label: detail.statsLabels.dailyBudget,
      value: destination.dailyBudget,
      Icon: Wallet,
    },
    {
      label: detail.statsLabels.currency,
      value: destination.currency,
      Icon: Banknote,
    },
  ];

  const jumpLinks = extra.quickJumpLinks ?? detail.sidebar.jumpLinks;

  return (
    <div className="relative isolate scroll-smooth overflow-x-clip bg-gradient-to-b from-amber-50/50 via-[#FFFDF9] to-teal-50/40">
      {/* Page Banner */}
      <header className="relative overflow-hidden border-b border-orange-100 bg-gradient-to-r from-teal-950 via-[#0d3331] to-slate-950 py-8 text-amber-50">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-orange-500/20 blur-3xl"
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
            <Link
              href="/destinations"
              className="transition hover:text-amber-300"
            >
              {pageBanner.pages.destinations.currentLabel}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-amber-300/60" />
            <span className="font-medium text-amber-300">
              {destination.name}
            </span>
          </nav>

          <div className="mt-2.5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-amber-300">
                {pageBanner.pages.destinations.title}{" "}
                {pageBanner.pages.destinations.titleHighlight}
              </p>
              <h1 className="mt-1 text-2xl font-normal tracking-tight text-white sm:text-4xl">
                {destination.name}{" "}
                <span className="text-orange-400">{detail.bannerSuffix}</span>
              </h1>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs text-amber-100 backdrop-blur-sm">
              <MapPin className="h-3.5 w-3.5 text-amber-300" />
              {destination.country}
            </span>
          </div>
        </div>
      </header>

      <article className="py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
            {/* MAIN CONTENT (Left 8 cols) */}
            <div className="space-y-5 lg:col-span-8">
              {/* Hero / Overview */}
              <section
                id="overview"
                className="scroll-mt-24 overflow-hidden rounded-2xl border border-orange-100 bg-white p-4 shadow-sm"
              >
                <div className="relative mb-4 overflow-hidden rounded-xl">
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className="h-64 w-full object-cover sm:h-72"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/15 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-end justify-between gap-2 text-white">
                    <div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-medium uppercase backdrop-blur-md">
                        <MapPin className="h-3 w-3 text-amber-300" />
                        {destination.region} • {destination.country}
                      </span>
                      <h2 className="mt-1.5 text-2xl font-normal tracking-tight sm:text-3xl">
                        {destination.name}
                      </h2>
                    </div>
                    <span className="rounded-full bg-teal-700/95 px-3 py-1 text-xs font-medium text-white shadow-sm">
                      {destination.dailyBudget}
                    </span>
                  </div>
                </div>

                {destination.overview && (
                  <p className="text-sm leading-relaxed text-slate-600">
                    {destination.overview}
                  </p>
                )}

                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {stats.map(({ label, value, Icon }) => (
                    <div
                      key={label}
                      className="flex items-center gap-2.5 rounded-xl border border-orange-100 bg-amber-50/40 p-2.5"
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-500/10 text-orange-600">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] uppercase tracking-wide text-slate-500">
                          {label}
                        </p>
                        <p className="truncate text-xs font-medium text-slate-900">
                          {value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Highlights */}
              {destination.highlights && destination.highlights.length > 0 && (
                <section
                  id="highlights"
                  className="scroll-mt-24 rounded-2xl border border-teal-100 bg-white p-4 shadow-sm"
                >
                  <h2 className="mb-3 text-lg font-normal tracking-tight text-slate-900">
                    {detail.highlightsSection.titlePrefix}{" "}
                    <span className="text-orange-500">{destination.name}</span>
                  </h2>
                  <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {destination.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 rounded-xl border border-teal-100 bg-teal-50/40 px-3 py-2 text-xs text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-700" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* 3-Day Itinerary */}
              {extra.itinerary && extra.itinerary.length > 0 && (
                <section
                  id="itinerary"
                  className="scroll-mt-24 rounded-2xl border border-orange-100 bg-white p-4 shadow-sm"
                >
                  <h2 className="mb-3 text-lg font-normal tracking-tight text-slate-900">
                    {detail.itinerarySection.titlePrefix}{" "}
                    <span className="text-orange-500">
                      {detail.itinerarySection.titleHighlight}
                    </span>
                  </h2>
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                    {extra.itinerary.map((step) => (
                      <div
                        key={step.day}
                        className="rounded-xl border border-amber-100 bg-amber-50/40 p-3"
                      >
                        <span className="inline-block rounded-full bg-orange-500/10 px-2 py-0.5 text-[10px] font-medium text-orange-600">
                          {step.day}
                        </span>
                        <h3 className="mt-1.5 text-sm font-medium text-slate-900">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                          {step.details}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Budget Breakdown + Where to Stay */}
              {(extra.budgetBreakdown || extra.whereToStay) && (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {extra.budgetBreakdown && (
                    <section
                      id="budget"
                      className="scroll-mt-24 rounded-2xl border border-orange-100 bg-white p-4 shadow-sm"
                    >
                      <div className="mb-3 flex items-center gap-2">
                        <Wallet className="h-4 w-4 text-orange-500" />
                        <h2 className="text-base font-normal text-slate-900">
                          {detail.budgetSection.title}
                        </h2>
                      </div>
                      <div className="divide-y divide-slate-100 text-xs">
                        {extra.budgetBreakdown.map((row) => (
                          <div
                            key={row.item}
                            className="flex items-center justify-between gap-3 py-2"
                          >
                            <span className="text-slate-600">{row.item}</span>
                            <span className="shrink-0 font-medium text-teal-800">
                              {row.cost}
                            </span>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {extra.whereToStay && (
                    <section
                      id="stay"
                      className="scroll-mt-24 rounded-2xl border border-teal-100 bg-white p-4 shadow-sm"
                    >
                      <div className="mb-3 flex items-center gap-2">
                        <BedDouble className="h-4 w-4 text-teal-700" />
                        <h2 className="text-base font-normal text-slate-900">
                          {detail.staySection.title}
                        </h2>
                      </div>
                      <div className="space-y-2.5">
                        {extra.whereToStay.map((s) => (
                          <div
                            key={s.area}
                            className="rounded-xl border border-slate-100 bg-slate-50/70 p-2.5"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-medium text-slate-900">
                                {s.area}
                              </span>
                              <span className="text-[10px] font-medium text-orange-600">
                                {s.bestFor}
                              </span>
                            </div>
                            <p className="mt-0.5 text-[11px] leading-relaxed text-slate-600">
                              {s.note}
                            </p>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}
                </div>
              )}

              {/* Getting Around + Local Food */}
              {(extra.gettingAround || extra.localFood) && (
                <div
                  id="getting-around"
                  className="grid scroll-mt-24 grid-cols-1 gap-4 md:grid-cols-2"
                >
                  {extra.gettingAround && (
                    <section className="rounded-2xl border border-teal-100 bg-white p-4 shadow-sm">
                      <div className="mb-2.5 flex items-center gap-2">
                        <Train className="h-4 w-4 text-orange-500" />
                        <h2 className="text-base font-normal text-slate-900">
                          {detail.gettingAroundSection.title}
                        </h2>
                      </div>
                      <ul className="space-y-2 text-xs text-slate-600">
                        {extra.gettingAround.map((tip) => (
                          <li key={tip} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-700" />
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {extra.localFood && (
                    <section className="rounded-2xl border border-orange-100 bg-white p-4 shadow-sm">
                      <div className="mb-2.5 flex items-center gap-2">
                        <Utensils className="h-4 w-4 text-orange-500" />
                        <h2 className="text-base font-normal text-slate-900">
                          {detail.localFoodSection.title}
                        </h2>
                      </div>
                      <ul className="space-y-2 text-xs text-slate-600">
                        {extra.localFood.map((dish) => (
                          <li key={dish} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-500" />
                            <span>{dish}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}
                </div>
              )}

              {/* Packing + Pro Travel Tips */}
              {(extra.packingTips || extra.travelTips) && (
                <div
                  id="tips"
                  className="grid scroll-mt-24 grid-cols-1 gap-4 md:grid-cols-2"
                >
                  {extra.packingTips && (
                    <section className="rounded-2xl border border-amber-200/70 bg-amber-50/40 p-4">
                      <div className="mb-2.5 flex items-center gap-2">
                        <Luggage className="h-4 w-4 text-orange-600" />
                        <h2 className="text-base font-normal text-slate-900">
                          {detail.packingSection.title}
                        </h2>
                      </div>
                      <ul className="space-y-1.5 text-xs text-slate-700">
                        {extra.packingTips.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {extra.travelTips && (
                    <section className="rounded-2xl border border-teal-200/70 bg-teal-50/40 p-4">
                      <div className="mb-2.5 flex items-center gap-2">
                        <Lightbulb className="h-4 w-4 text-teal-700" />
                        <h2 className="text-base font-normal text-slate-900">
                          {detail.travelTipsSection.title}
                        </h2>
                      </div>
                      <ul className="space-y-1.5 text-xs text-slate-700">
                        {extra.travelTips.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}
                </div>
              )}

              {/* Related Stories */}
              {relatedPosts.length > 0 && (
                <section id="stories" className="scroll-mt-24 pt-1">
                  <h2 className="mb-3 text-lg font-normal tracking-tight text-slate-900">
                    {detail.relatedSection.titlePrefix}{" "}
                    <span className="text-orange-500">{destination.name}</span>
                  </h2>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {relatedPosts.map((post) => (
                      <Link
                        key={post.slug}
                        href={`/blog/${post.slug}`}
                        className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm transition hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-md"
                      >
                        <img
                          src={post.image}
                          alt={post.title}
                          className="h-36 w-full rounded-xl object-cover transition duration-500 group-hover:scale-105"
                        />
                        <div className="flex flex-1 flex-col p-2.5">
                          <p className="flex items-center gap-3 text-[11px] font-medium text-orange-500">
                            <span className="inline-flex items-center gap-1">
                              <CalendarDays className="h-3 w-3" />
                              {post.date}
                            </span>
                            <span className="inline-flex items-center gap-1 text-teal-700">
                              <Clock className="h-3 w-3" />
                              {post.readTime}
                            </span>
                          </p>
                          <h3 className="mt-1 text-sm font-medium text-slate-900 group-hover:text-orange-500">
                            {post.title}
                          </h3>
                          <p className="mt-1 line-clamp-2 text-[11px] text-slate-600">
                            {post.summary}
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
              {/* On This Page Navigation */}
              <div className="rounded-2xl border border-orange-100 bg-white p-4 shadow-sm">
                <div className="mb-2.5 flex items-center gap-2 text-slate-900">
                  <Compass className="h-4 w-4 text-orange-500" />
                  <h3 className="text-sm font-medium">
                    {detail.sidebar.jumpHeading}
                  </h3>
                </div>
                <nav className="grid grid-cols-2 gap-1.5 lg:grid-cols-1">
                  {jumpLinks.map((link) => (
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

              {/* Trip Snapshot Card */}
              <div className="rounded-2xl border border-teal-100 bg-teal-50/50 p-4">
                <h3 className="text-sm font-medium text-teal-950">
                  {detail.sidebar.snapshotHeading}
                </h3>
                <dl className="mt-2.5 space-y-2 text-xs">
                  <div className="flex justify-between gap-2 border-b border-teal-100 pb-1.5">
                    <dt className="text-slate-500">
                      {detail.sidebar.snapshotLabels.region}
                    </dt>
                    <dd className="font-medium text-slate-900">
                      {destination.region}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-teal-100 pb-1.5">
                    <dt className="text-slate-500">
                      {detail.sidebar.snapshotLabels.bestSeason}
                    </dt>
                    <dd className="font-medium text-slate-900">
                      {destination.bestSeason}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-teal-100 pb-1.5">
                    <dt className="text-slate-500">
                      {detail.sidebar.snapshotLabels.dailyBudget}
                    </dt>
                    <dd className="font-medium text-teal-800">
                      {destination.dailyBudget}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-500">
                      {detail.sidebar.snapshotLabels.currency}
                    </dt>
                    <dd className="font-medium text-slate-900">
                      {destination.currency}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Compact Help / Inquiry CTA Card */}
              <div className="rounded-2xl bg-gradient-to-br from-teal-900 to-slate-900 p-4 text-white shadow-sm">
                <p className="text-[11px] font-medium uppercase tracking-wider text-amber-300">
                  {detail.sidebar.cta.badge}
                </p>
                <h3 className="mt-1 text-base font-normal leading-snug">
                  {detail.sidebar.cta.titlePrefix} {destination.country}{" "}
                  {detail.sidebar.cta.titleSuffix}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-amber-50/80">
                  {detail.sidebar.cta.description}
                </p>
                <Link
                  href="/contact"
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
