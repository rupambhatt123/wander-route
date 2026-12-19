"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Headphones,
  MapPin,
  Plane,
  ShieldCheck,
} from "lucide-react";
import websiteData from "@/data/websiteData.json";

interface DestinationsProps {
  showAll?: boolean;
}

type DestinationItem = {
  slug: string;
  name: string;
  country?: string;
  region: string;
  summary: string;
  tagline?: string;
  flagImage: string;
  image: string;
  dailyBudget?: string;
  bestSeason?: string;
};

type TrustStripItem = {
  title: string;
  subtitle: string;
  icon?: "plane" | "pin" | "shield" | "support";
};

type DestinationsVariantData = {
  badge: string;
  title: string;
  titleHighlight: string;
  description: string;
  cardCtaText: string;
  ctaLabel?: string;
  ctaHref?: string;
  trustStrip?: TrustStripItem[];
  items: DestinationItem[];
};

const DEFAULT_TRUST_STRIP: TrustStripItem[] = [
  { title: "Expert Travel Tips", subtitle: "Plan smarter", icon: "plane" },
  { title: "Local Insights", subtitle: "Discover deeper", icon: "pin" },
  { title: "Trusted Guides", subtitle: "Travel with confidence", icon: "shield" },
  { title: "24/7 Support", subtitle: "We're here to help", icon: "support" },
];

function TrustIcon({ icon }: { icon?: TrustStripItem["icon"] }) {
  switch (icon) {
    case "pin":
      return <MapPin className="h-4 w-4 text-[#0d3331]" />;
    case "shield":
      return <ShieldCheck className="h-4 w-4 text-[#0d3331]" />;
    case "support":
      return <Headphones className="h-4 w-4 text-[#0d3331]" />;
    case "plane":
    default:
      return <Plane className="h-4 w-4 text-[#0d3331]" />;
  }
}

export default function Destinations({ showAll = false }: DestinationsProps) {
  const dest = websiteData.categories.TravelBlog.sections.Destinations.variants
    .WanderDestinations1 as DestinationsVariantData;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(4);

  useEffect(() => {
    const updateView = () => {
      if (window.innerWidth < 640) {
        setItemsPerView(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2);
      } else {
        setItemsPerView(4);
      }
    };

    updateView();
    window.addEventListener("resize", updateView);
    return () => window.removeEventListener("resize", updateView);
  }, []);

  const maxIndex = Math.max(0, dest.items.length - itemsPerView);

  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [currentIndex, maxIndex]);

  const handlePrev = () => setCurrentIndex((prev) => Math.max(0, prev - 1));
  const handleNext = () =>
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));

  const trustItems =
    dest.trustStrip && dest.trustStrip.length > 0
      ? dest.trustStrip
      : DEFAULT_TRUST_STRIP;

  const renderCard = (item: DestinationItem) => {
    const targetHref = `/destinations/${item.slug}`;
    const displayName = item.country || item.name.split(",")[0];
    const subtitle = item.tagline || item.region;

    return (
      <Link
        href={targetHref}
        className="group relative block h-72 w-full overflow-hidden rounded-3xl bg-[#0d3331] shadow-[0_14px_30px_-18px_rgba(13,51,49,0.45)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_40px_-16px_rgba(13,51,49,0.55)] sm:h-80"
      >
        <img
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-[#061b1a]/90 via-[#0d3331]/25 to-transparent"
        />

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white">
          <div className="min-w-0">
            <div className="mb-2 inline-flex h-7 w-7 items-center justify-center overflow-hidden rounded-full bg-white shadow-sm ring-1 ring-white/70">
              <img
                src={item.flagImage}
                alt={`${item.country || item.name} flag`}
                className="h-full w-full object-cover"
              />
            </div>
            <h3 className="truncate font-serif text-2xl font-normal leading-tight">
              {displayName}
            </h3>
            <p className="mt-0.5 truncate text-xs text-white/85">{subtitle}</p>
          </div>

          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/40 bg-black/25 text-white backdrop-blur-sm transition duration-300 group-hover:border-orange-500 group-hover:bg-orange-600">
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    );
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#FAF9F6] py-7 lg:py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="relative flex flex-col items-center text-center">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-500">
            <span aria-hidden className="h-[1px] w-6 bg-stone-300" />
            <span>{dest.badge}</span>
          </div>

          <h2 className="mt-1 font-serif text-3xl font-normal tracking-[-0.02em] text-[#0d3331] sm:text-4xl">
            {dest.title}{" "}
            <span className="text-orange-600">{dest.titleHighlight}</span>
          </h2>

          <p className="mt-1 max-w-xl text-xs text-slate-500 sm:text-sm">
            {dest.description}
          </p>

          {dest.ctaLabel && dest.ctaHref && (
            <Link
              href={dest.ctaHref}
              className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#0d3331] transition hover:text-orange-600 lg:absolute lg:bottom-0 lg:right-0 lg:mt-0"
            >
              <span>{dest.ctaLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>

        {/* Cards */}
        {showAll ? (
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {dest.items.map((item) => (
              <div key={item.slug}>{renderCard(item)}</div>
            ))}
          </div>
        ) : (
          <div className="mt-5">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{
                  transform: `translateX(-${(currentIndex * 100) / itemsPerView}%)`,
                }}
              >
                {dest.items.map((item) => (
                  <div
                    key={item.slug}
                    className="shrink-0 px-2"
                    style={{ width: `${100 / itemsPerView}%` }}
                  >
                    {renderCard(item)}
                  </div>
                ))}
              </div>
            </div>

            {maxIndex > 0 && (
              <div className="mt-2.5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={currentIndex === 0}
                  aria-label="Previous destination"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-stone-300 bg-white text-[#0d3331] transition hover:border-[#0d3331] hover:bg-[#0d3331] hover:text-white disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={currentIndex >= maxIndex}
                  aria-label="Next destination"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-stone-300 bg-white text-[#0d3331] transition hover:border-[#0d3331] hover:bg-[#0d3331] hover:text-white disabled:opacity-40"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Bottom Trust Strip */}
        <div className="mt-4 grid grid-cols-2 divide-y divide-stone-200/80 rounded-2xl border border-stone-200/80 bg-white/90 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {trustItems.map((entry) => (
            <div
              key={entry.title}
              className="flex items-center justify-center gap-2.5 px-3 py-2.5 text-left"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0d3331]/8">
                <TrustIcon icon={entry.icon} />
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold leading-tight text-[#0d3331] sm:text-[13px]">
                  {entry.title}
                </p>
                <p className="truncate text-[10px] leading-tight text-slate-500 sm:text-[11px]">
                  {entry.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
