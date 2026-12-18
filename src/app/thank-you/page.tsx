import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import websiteData from "@/data/websiteData.json";

export default function ThankYouPage() {
  const thankYou =
    websiteData.categories.TravelBlog.sections.ThankYou.variants.WanderThankYou1;

  return (
    <main className="bg-gradient-to-b from-amber-50/60 via-[#FFFDF9] to-teal-50/40 py-20">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <div className="rounded-3xl border border-orange-100 bg-white p-8 text-center shadow-sm sm:p-12">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 ring-1 ring-teal-200">
            <CheckCircle2 className="h-7 w-7" />
          </div>

          <span className="inline-block rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1 text-xs font-medium uppercase text-orange-600">
            {thankYou.badge}
          </span>

          <h1 className="mt-4 text-3xl font-normal tracking-tight text-slate-900 sm:text-4xl">
            {thankYou.title}{" "}
            <span className="text-orange-500">{thankYou.titleHighlight}</span>
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            {thankYou.description}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={thankYou.primaryButton.href}
              className="rounded-full bg-orange-500 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-orange-600"
            >
              {thankYou.primaryButton.label}
            </Link>
            <Link
              href={thankYou.secondaryButton.href}
              className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-6 py-2.5 text-sm font-medium text-teal-900 transition hover:border-teal-400"
            >
              {thankYou.secondaryButton.label}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
