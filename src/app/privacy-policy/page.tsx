import type { CSSProperties } from "react";
import { ShieldCheck } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import websiteData from "@/data/websiteData.json";

/* All animation lives in this one file: plain CSS keyframes, no extra components. */
const css = `
@keyframes ppUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
@keyframes ppGrow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes ppFloat { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
@keyframes ppDriftA { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(12px, 16px); } }
@keyframes ppDriftB { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(-12px, -16px); } }

@media (prefers-reduced-motion: no-preference) {
  .pp-up { animation: ppUp .55s ease-out both; animation-delay: var(--d, 0s); }
  .pp-grow { transform-origin: left; animation: ppGrow .65s ease-out both; animation-delay: var(--d, .25s); }
  .pp-float { animation: ppFloat 4s ease-in-out infinite; }
  .pp-drift-a { animation: ppDriftA 12s ease-in-out infinite; }
  .pp-drift-b { animation: ppDriftB 10s ease-in-out infinite; }

  @supports (animation-timeline: view()) {
    .pp-scroll { animation: ppUp linear both; animation-timeline: view(); animation-range: entry 0% entry 40%; }
  }
}
`;

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

export default function PrivacyPolicyPage() {
  const policy =
    websiteData.categories.TravelBlog.sections.PrivacyPolicy.variants
      .WanderPrivacyPolicy1;

  return (
    <>
      <PageBanner pageKey="privacyPolicy" />

      <section className="relative isolate overflow-hidden bg-[#FAF9F6] py-10 lg:py-12">
        <style dangerouslySetInnerHTML={{ __html: css }} />

        {/* Subtle dark green ambient shadows */}
        <div
          aria-hidden
          className="pp-drift-a pointer-events-none absolute -left-24 top-10 -z-10 h-72 w-72 rounded-full bg-[#0d3331]/12 blur-3xl"
        />
        <div
          aria-hidden
          className="pp-drift-b pointer-events-none absolute -right-24 bottom-10 -z-10 h-80 w-80 rounded-full bg-[#062422]/10 blur-3xl"
        />

        <div className="mx-auto max-w-3xl space-y-6 px-4 sm:px-6">
          {/* Intro */}
          <div className="relative space-y-3">
            <div className="flex items-center gap-3">
              <span
                aria-hidden
                className="pp-float flex h-10 w-10 items-center justify-center rounded-xl bg-[#0d3331] text-white shadow-sm"
              >
                <ShieldCheck className="h-5 w-5 text-orange-400" />
              </span>
              <p
                style={delay(0.05)}
                className="pp-up text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0d3331]"
              >
                {policy.lastUpdated}
              </p>
            </div>

            <div
              style={delay(0.25)}
              className="pp-grow h-[1.5px] w-12 rounded-full bg-orange-600"
            />

            <p
              style={delay(0.15)}
              className="pp-up text-sm font-normal leading-relaxed text-slate-600 sm:text-[15px]"
            >
              {policy.intro}
            </p>
          </div>

          {/* Clauses */}
          <div className="space-y-4">
            {policy.clauses.map((clause, idx) => (
              <div
                key={clause.heading}
                className="pp-scroll group relative overflow-hidden rounded-2xl border border-stone-200/80 bg-white p-5 shadow-[0_12px_28px_-20px_rgba(13,51,49,0.2)] transition duration-300 hover:-translate-y-0.5 hover:border-orange-600/35 hover:shadow-[0_16px_32px_-18px_rgba(13,51,49,0.28)]"
              >
                {/* Left accent bar grows on hover */}
                <span
                  aria-hidden
                  className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 rounded-full bg-orange-600 transition-transform duration-500 group-hover:scale-y-100"
                />

                <div className="relative flex items-start gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0d3331]/10 text-xs font-semibold text-[#0d3331] transition duration-300 group-hover:bg-orange-600 group-hover:text-white">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h2 className="font-serif text-lg font-normal tracking-[-0.01em] text-[#0d3331] transition-colors group-hover:text-orange-600 sm:text-xl">
                      {clause.heading}
                    </h2>
                    <p className="mt-1.5 text-sm font-normal leading-relaxed text-slate-600">
                      {clause.body}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
