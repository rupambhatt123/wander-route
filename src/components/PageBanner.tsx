import Link from "next/link";
import websiteData from "@/data/websiteData.json";
import { PageBannerKey } from "@/types/website";

interface PageBannerExtraProps {
  middleLabel?: string;
  middleHref?: string;
  currentLabelOverride?: string;
  titleOverride?: string;
  titleHighlightOverride?: string;
}

export default function PageBanner({
  pageKey,
  middleLabel,
  middleHref,
  currentLabelOverride,
  titleOverride,
  titleHighlightOverride,
}: PageBannerKey & PageBannerExtraProps) {
  const banner =
    websiteData.categories.TravelBlog.sections.PageBanners.variants
      .WanderPageBanner1;
  const page = banner.pages[pageKey];

  const currentLabel = currentLabelOverride ?? page.currentLabel;
  const title = titleOverride ?? page.title;
  const titleHighlight = titleHighlightOverride ?? page.titleHighlight;

  return (
    <section className="relative overflow-hidden border-b border-teal-800/60 bg-gradient-to-r from-teal-950 via-teal-900 to-slate-900 py-14 text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-orange-500/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 left-1/4 h-56 w-56 rounded-full bg-amber-400/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-3 flex items-center gap-2 text-xs font-medium text-amber-100/80">
          <Link
            href={banner.homeHref}
            className="transition hover:text-orange-400"
          >
            {banner.homeLabel}
          </Link>
          <span className="text-teal-400">/</span>
          {middleLabel && middleHref ? (
            <>
              <Link
                href={middleHref}
                className="transition hover:text-orange-400"
              >
                {middleLabel}
              </Link>
              <span className="text-teal-400">/</span>
            </>
          ) : null}
          <span className="text-orange-400">{currentLabel}</span>
        </div>

        <h1 className="text-3xl font-normal tracking-tight text-white sm:text-5xl">
          {title}{" "}
          <span className="text-orange-400">{titleHighlight}</span>
        </h1>
      </div>
    </section>
  );
}
