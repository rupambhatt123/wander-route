import Link from "next/link";
import websiteData from "@/data/websiteData.json";

export default function Footer() {
  const footer =
    websiteData.categories.TravelBlog.sections.Footer.variants.WanderFooter1 as typeof websiteData.categories.TravelBlog.sections.Footer.variants.WanderFooter1 & {
      poweredByLabel?: string;
      poweredByText?: string;
      poweredByHref?: string;
    };
  const common = websiteData.common;

  return (
    <footer className="relative isolate overflow-hidden bg-gradient-to-br from-teal-950 via-[#0d3331] to-slate-950 text-amber-50">
      {/* Background effects: soft glows + subtle dotted texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 -top-24 -z-10 h-80 w-80 rounded-full bg-orange-500/15 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -right-24 -z-10 h-96 w-96 rounded-full bg-teal-400/15 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-20 [background-image:radial-gradient(#fcd34d_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 md:grid-cols-4">
        <div className="md:col-span-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
          <img
            src={footer.logo}
            alt={common.siteName}
            className="h-20 w-20 sm:h-24 sm:w-24 shrink-0 rounded-full object-cover ring-2 ring-amber-300/30 shadow-lg"
          />
          <p className="max-w-md text-sm font-normal leading-relaxed text-amber-100/85">
            {footer.about}
          </p>
        </div>

        <div className="space-y-2.5 text-sm">
          <h4 className="font-medium text-amber-300 uppercase text-xs tracking-wider">
            Explore
          </h4>
          <ul className="space-y-2 text-amber-100/80 font-normal">
            <li><Link href="/destinations" className="transition hover:text-orange-400">Foreign Destinations</Link></li>
            <li><Link href="/blog" className="transition hover:text-orange-400">Travel Blog</Link></li>
            <li><Link href="/gallery" className="transition hover:text-orange-400">Photo Gallery</Link></li>
            <li><Link href="/about" className="transition hover:text-orange-400">About Us</Link></li>
          </ul>
        </div>

        <div className="space-y-2.5 text-sm">
          <h4 className="font-medium text-amber-300 uppercase text-xs tracking-wider">
            Connect
          </h4>
          <p className="text-amber-100/80 text-xs leading-relaxed">{common.address}</p>
          <p className="text-amber-100/80 text-xs">
            <a
              href={`mailto:${common.email}`}
              className="transition hover:text-amber-300"
            >
              {common.email}
            </a>
          </p>
          <p className="text-amber-100/80 text-xs">
            <a
              href={`tel:${common.phone.replace(/[^+\d]/g, "")}`}
              className="transition hover:text-amber-300"
            >
              {common.phone}
            </a>
          </p>
        </div>
      </div>

      <div className="border-t border-teal-800/70 bg-slate-950/30">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-3 px-4 py-5 text-xs text-amber-100/75 sm:px-6 lg:px-8">
          <p>
            {footer.copyright}{" "}
            <span className="mx-1.5 text-teal-600">|</span>
            {footer.poweredByLabel ?? "Powered by"}{" "}
            <a
              href={footer.poweredByHref ?? "https://lestow.com"}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-amber-300 underline decoration-amber-300/60 underline-offset-2 transition hover:text-orange-400 hover:decoration-orange-400"
            >
              {footer.poweredByText ?? "Lestow"}
            </a>
          </p>
          <div className="flex items-center gap-5">
            <Link href={footer.privacyPolicyHref} className="transition hover:text-amber-300">
              {footer.privacyPolicyLabel}
            </Link>
            <Link href={footer.termsHref} className="transition hover:text-amber-300">
              {footer.termsLabel}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
