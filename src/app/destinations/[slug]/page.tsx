import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Banknote,
  CalendarDays,
  CheckCircle2,
  Globe,
  MapPin,
  Wallet,
} from "lucide-react";
import PageBanner from "@/components/PageBanner";
import websiteData from "@/data/websiteData.json";

interface ItineraryDay {
  day: string;
  title: string;
  details: string;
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
      .WanderDestinations1;
  const pageBanner =
    websiteData.categories.TravelBlog.sections.PageBanners.variants
      .WanderPageBanner1;

  const selectedDestination = destSection.items.find((d) => d.slug === slug);
  if (!selectedDestination) notFound();

  // Base page content hamesha same (first item / Tokyo-Kyoto base)
  const destination = destSection.items[0];

  const extra = destination as typeof destination & {
    itinerary?: ItineraryDay[];
  };

  const quickStats = [
    {
      label: "Best Season",
      value: destination.bestSeason,
      Icon: CalendarDays,
    },
    {
      label: "Daily Budget",
      value: destination.dailyBudget,
      Icon: Wallet,
    },
    {
      label: "Currency",
      value: destination.currency,
      Icon: Banknote,
    },
    {
      label: "Region",
      value: destination.region,
      Icon: Globe,
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-800">
      {/* PageBanner pe sirf selected destination ki heading + breadcrumb */}
      <PageBanner
        title={selectedDestination.name}
        image={selectedDestination.image}
        breadcrumbs={[
          { label: pageBanner.homeLabel, href: pageBanner.homeHref },
          {
            label: pageBanner.pages.destinations.currentLabel,
            href: "/destinations",
          },
          { label: selectedDestination.name },
        ]}
      />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
          {/* LEFT: Sticky Plan a Trip Card */}
          <aside className="lg:sticky lg:top-24 lg:col-span-4 xl:col-span-3">
            <div className="relative overflow-hidden rounded-3xl bg-[#0d3331] shadow-[0_18px_40px_-16px_rgba(13,51,49,0.45)]">
              <img
                src={destination.image}
                alt={destination.name}
                className="h-[380px] w-full object-cover object-center"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-[#061b1a] via-[#0d3331]/75 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-amber-200 backdrop-blur-sm">
                  <MapPin className="h-3 w-3" />
                  {destination.country}
                </span>

                <h2 className="mt-2.5 font-serif text-2xl font-normal leading-tight">
                  Plan a Trip
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-teal-50/85">
                  Need help with routes, stays, or seasonal timing for{" "}
                  {destination.name}?
                </p>

                <Link
                  href="/contact"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-orange-600 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-orange-500"
                >
                  <span>Start Planning</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </aside>

          {/* RIGHT: Same Base Page Content */}
          <article className="space-y-6 lg:col-span-8 xl:col-span-9">
            <section className="rounded-3xl border border-stone-200/80 bg-white p-5 shadow-[0_12px_30px_-20px_rgba(13,51,49,0.2)] sm:p-7">
              <span className="inline-block rounded-full bg-orange-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-orange-600">
                {destination.region} Guide
              </span>

              <h2 className="mt-2.5 font-serif text-3xl font-normal leading-[1.12] tracking-[-0.02em] text-[#0d3331] sm:text-4xl">
                {destination.name}
              </h2>

              <div className="mt-5 overflow-hidden rounded-2xl border border-stone-200/70">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="h-64 w-full object-cover sm:h-80"
                />
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                {destination.summary}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {quickStats.map(({ label, value, Icon }) => (
                  <div
                    key={label}
                    className="flex flex-col items-center rounded-2xl border border-stone-200/80 bg-[#FAF9F6] p-3.5 text-center"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0d3331]/10 text-[#0d3331]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <p className="mt-2 text-[11px] text-slate-500">{label}</p>
                    <p className="mt-0.5 text-xs font-medium text-[#0d3331] sm:text-[13px]">
                      {value}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {destination.overview && (
              <section className="grid grid-cols-1 items-center gap-6 rounded-3xl border border-stone-200/80 bg-white p-5 shadow-[0_12px_30px_-20px_rgba(13,51,49,0.2)] sm:p-7 md:grid-cols-12">
                <div className="md:col-span-7">
                  <h2 className="font-serif text-2xl font-normal text-[#0d3331] sm:text-3xl">
                    About {destination.name}
                  </h2>
                  <div
                    aria-hidden
                    className="mt-2 h-0.5 w-12 rounded-full bg-orange-600"
                  />
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {destination.overview}
                  </p>
                </div>

                <div className="overflow-hidden rounded-2xl border border-stone-200/70 md:col-span-5">
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className="h-52 w-full object-cover sm:h-56"
                  />
                </div>
              </section>
            )}

            {destination.highlights && destination.highlights.length > 0 && (
              <section className="rounded-3xl border border-stone-200/80 bg-white p-5 shadow-[0_12px_30px_-20px_rgba(13,51,49,0.2)] sm:p-7">
                <h2 className="font-serif text-2xl font-normal text-[#0d3331] sm:text-3xl">
                  Key Highlights
                </h2>
                <div
                  aria-hidden
                  className="mt-2 h-0.5 w-12 rounded-full bg-orange-600"
                />

                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {destination.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {extra.itinerary && extra.itinerary.length > 0 && (
              <section className="rounded-3xl border border-stone-200/80 bg-white p-5 shadow-[0_12px_30px_-20px_rgba(13,51,49,0.2)] sm:p-7">
                <h2 className="font-serif text-2xl font-normal text-[#0d3331] sm:text-3xl">
                  How to Explore {destination.name}
                </h2>
                <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                  A calm, balanced route built around daylight hours and local
                  transit.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {extra.itinerary.map((step, idx) => (
                    <div
                      key={step.day}
                      className="relative flex flex-col items-center rounded-2xl border border-stone-200/80 bg-[#FAF9F6] px-4 pb-5 pt-7 text-center"
                    >
                      <span className="absolute -top-3.5 flex h-7 w-7 items-center justify-center rounded-full bg-orange-600 text-[11px] font-semibold text-white shadow-sm">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0d3331]/70">
                        {step.day}
                      </p>
                      <h3 className="mt-1 font-serif text-base font-normal text-[#0d3331]">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                        {step.details}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </article>
        </div>
      </main>
    </div>
  );
}
