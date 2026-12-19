"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";
import websiteData from "@/data/websiteData.json";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

type PageKey =
  keyof typeof websiteData.categories.TravelBlog.sections.PageBanners.variants.WanderPageBanner1.pages;

interface PageBannerProps {
  pageKey?: PageKey;
  title?: string;
  image?: string;
  breadcrumbs?: BreadcrumbItem[];
  syncWithDestinationsDropdown?: boolean;
}

export const DESTINATION_SELECT_EVENT = "wander:destination-select";

export default function PageBanner({
  pageKey,
  title,
  image,
  breadcrumbs,
  syncWithDestinationsDropdown = true,
}: PageBannerProps) {
  const pathname = usePathname();
  const bannerData =
    websiteData.categories.TravelBlog.sections.PageBanners.variants
      .WanderPageBanner1;
  const destinations =
    websiteData.categories.TravelBlog.sections.Destinations.variants
      .WanderDestinations1.items;

  const routeSlug = useMemo(() => {
    const match = pathname?.match(/^\/destinations\/([^/?#]+)/);
    return match?.[1] ?? null;
  }, [pathname]);

  const [eventSlug, setEventSlug] = useState<string | null>(null);

  useEffect(() => {
    setEventSlug(null);
  }, [pathname]);

  useEffect(() => {
    if (!syncWithDestinationsDropdown || !routeSlug) return;

    const onSelect = (event: Event) => {
      const customEvent = event as CustomEvent<{ slug?: string }>;
      setEventSlug(customEvent.detail?.slug ?? null);
    };

    window.addEventListener(DESTINATION_SELECT_EVENT, onSelect);
    return () => window.removeEventListener(DESTINATION_SELECT_EVENT, onSelect);
  }, [syncWithDestinationsDropdown, routeSlug]);

  const effectiveSlug = routeSlug ? eventSlug ?? routeSlug : null;

  const activeDestination = useMemo(() => {
    if (!effectiveSlug) return null;
    return destinations.find((d) => d.slug === effectiveSlug) ?? null;
  }, [destinations, effectiveSlug]);

  const pageInfo = pageKey ? bannerData.pages[pageKey] : undefined;

  const resolvedTitle =
    activeDestination?.name ||
    title ||
    `${pageInfo?.title ?? ""} ${pageInfo?.titleHighlight ?? ""}`.trim();

  const resolvedImage = activeDestination?.image || image;

  const trail: BreadcrumbItem[] = activeDestination
    ? [
        { label: bannerData.homeLabel, href: bannerData.homeHref },
        {
          label: bannerData.pages.destinations.currentLabel,
          href: "/destinations",
        },
        { label: activeDestination.name },
      ]
    : breadcrumbs ?? [
        { label: bannerData.homeLabel, href: bannerData.homeHref },
        ...(pageInfo ? [{ label: pageInfo.currentLabel }] : []),
      ];

  return (
    <header className="relative overflow-hidden bg-[#0d3331] py-8 text-white sm:py-10">
      {resolvedImage && (
        <div className="absolute inset-0">
          <img
            src={resolvedImage}
            alt={resolvedTitle}
            className="h-full w-full object-cover object-center opacity-25"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-r from-[#061b1a]/95 via-[#0d3331]/85 to-[#0d3331]/65"
          />
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-teal-100/80"
        >
          {trail.map((item, idx) => {
            const isLast = idx === trail.length - 1;
            return (
              <span
                key={`${item.label}-${idx}`}
                className="flex items-center gap-1.5"
              >
                {idx > 0 && (
                  <ChevronRight className="h-3.5 w-3.5 text-teal-200/50" />
                )}
                {item.href && !isLast ? (
                  <Link
                    href={item.href}
                    className="transition hover:text-orange-400"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className="font-medium text-orange-400">
                    {item.label}
                  </span>
                )}
              </span>
            );
          })}
        </nav>

        <h1 className="mt-2.5 font-serif text-3xl font-normal leading-[1.12] tracking-[-0.02em] text-white sm:text-4xl">
          {resolvedTitle}
        </h1>
      </div>
    </header>
  );
}
