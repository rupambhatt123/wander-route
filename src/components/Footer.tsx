import Link from "next/link";
import websiteData from "@/data/websiteData.json";

export default function Footer() {
  const footer =
    websiteData.categories.TravelBlog.sections.Footer.variants
      .WanderFooter1 as typeof websiteData.categories.TravelBlog.sections.Footer.variants.WanderFooter1 & {
      poweredByLabel?: string;
      poweredByText?: string;
      poweredByHref?: string;
    };
  const common = websiteData.common;

  return (
    <footer className="relative isolate overflow-hidden border-t border-[#062422] bg-[#0d3331] text-teal-50">
      {/* Subtle dark-green ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 -top-24 -z-10 h-72 w-72 rounded-full bg-orange-600/15 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -right-24 -z-10 h-80 w-80 rounded-full bg-[#062422]/60 blur-3xl"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5 lg:col-span-2">
          <img
            src={footer.logo}
            alt={common.siteName}
            className="h-20 w-20 shrink-0 rounded-full object-cover ring-2 ring-orange-500/35 sm:h-24 sm:w-24"
          />
          <div className="space-y-1.5">
            <p className="font-serif text-xl font-normal text-white">
              {common.siteName}
            </p>
            <p className="max-w-md text-xs font-normal leading-relaxed text-teal-100/80 sm:text-sm">
              {footer.about}
            </p>
          </div>
        </div>

        <div className="space-y-2.5 text-sm">
          <h4 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-200/90">
            <span>Explore</span>
            <span aria-hidden className="h-[1px] w-6 bg-orange-500/60" />
          </h4>
          <ul className="space-y-1.5 text-xs font-normal text-teal-100/80 sm:text-sm">
            <li>
              <Link
                href="/destinations"
                className="transition hover:text-orange-400"
              >
                Foreign Destinations
              </Link>
            </li>
            <li>
              <Link href="/blog" className="transition hover:text-orange-400">
                Travel Blog
              </Link>
            </li>
            <li>
              <Link
                href="/gallery"
                className="transition hover:text-orange-400"
              >
                Photo Gallery
              </Link>
            </li>
            <li>
              <Link href="/about" className="transition hover:text-orange-400">
                About Us
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-2.5 text-sm">
          <h4 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-200/90">
            <span>Connect</span>
            <span aria-hidden className="h-[1px] w-6 bg-orange-500/60" />
          </h4>
          <p className="text-xs leading-relaxed text-teal-100/80">
            {common.address}
          </p>
          <p className="text-xs text-teal-100/80">
            <a
              href={`mailto:${common.email}`}
              className="transition hover:text-orange-400"
            >
              {common.email}
            </a>
          </p>
          <p className="text-xs text-teal-100/80">
            <a
              href={`tel:${common.phone.replace(/[^+\d]/g, "")}`}
              className="transition hover:text-orange-400"
            >
              {common.phone}
            </a>
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#061b1a]/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-4 text-xs text-teal-100/75 sm:flex-row sm:px-6 lg:px-8">
          <p>
            {footer.copyright}{" "}
            <span className="mx-1.5 text-teal-200/35">|</span>
            {footer.poweredByLabel ?? "Powered by"}{" "}
            <a
              href={footer.poweredByHref ?? "https://lestow.com"}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-amber-200 underline decoration-orange-500/70 underline-offset-2 transition hover:text-orange-400"
            >
              {footer.poweredByText ?? "Lestow"}
            </a>
          </p>
          <div className="flex items-center gap-5">
            <Link
              href={footer.privacyPolicyHref}
              className="transition hover:text-orange-400"
            >
              {footer.privacyPolicyLabel}
            </Link>
            <Link
              href={footer.termsHref}
              className="transition hover:text-orange-400"
            >
              {footer.termsLabel}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
