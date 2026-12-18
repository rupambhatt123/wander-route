import type { CSSProperties } from "react";
import { ShieldCheck } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import websiteData from "@/data/websiteData.json";

/* All animation lives in this one file: plain CSS keyframes, no extra components. */
const css = `
@keyframes ppUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: none; } }
@keyframes ppGrow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes ppFloat { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
@keyframes ppDriftA { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(12px, 18px); } }
@keyframes ppDriftB { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(-12px, -18px); } }

@media (prefers-reduced-motion: no-preference) {
  .pp-up { animation: ppUp .6s ease-out both; animation-delay: var(--d, 0s); }
  .pp-grow { transform-origin: left; animation: ppGrow .7s ease-out both; animation-delay: var(--d, .3s); }
  .pp-float { animation: ppFloat 4s ease-in-out infinite; }
  .pp-drift-a { animation: ppDriftA 12s ease-in-out infinite; }
  .pp-drift-b { animation: ppDriftB 10s ease-in-out infinite; }

  /* Reveal on scroll for the clause cards (modern browsers; otherwise they simply show) */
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

      <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#FFFDF9] via-teal-50/40 to-[#FFFDF9] py-16">
        <style dangerouslySetInnerHTML={{ __html: css }} />

        {/* Background theme: drifting glows + dotted texture */}
        <div
          aria-hidden
          className="pp-drift-a pointer-events-none absolute -left-24 top-10 -z-10 h-80 w-80 rounded-full bg-teal-200/30 blur-3xl"
        />
        <div
          aria-hidden
          className="pp-drift-b pointer-events-none absolute -right-24 bottom-10 -z-10 h-96 w-96 rounded-full bg-orange-200/40 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.35] [background-image:radial-gradient(#5eead4_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
        />

        <div className="mx-auto max-w-3xl space-y-8 px-4 sm:px-6">
          {/* Intro */}
          <div className="relative space-y-3">
            <div className="flex items-center gap-3">
              <span
                aria-hidden
                className="pp-float flex h-11 w-11 items-center justify-center rounded-xl bg-teal-700 text-white shadow-lg shadow-teal-900/20"
              >
                <ShieldCheck className="h-5 w-5" />
              </span>
              <p
                style={delay(0.05)}
                className="pp-up inline-block rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1 text-xs font-medium uppercase text-orange-500"
              >
                {policy.lastUpdated}
              </p>
            </div>
            <div
              style={delay(0.3)}
              className="pp-grow h-0.5 w-16 rounded-full bg-orange-400"
            />
            <p
              style={delay(0.15)}
              className="pp-up text-base font-normal leading-relaxed text-slate-600"
            >
              {policy.intro}
            </p>
          </div>

          {/* Clauses */}
          <div className="space-y-6">
            {policy.clauses.map((clause, idx) => (
              <div
                key={clause.heading}
                className="pp-scroll group relative overflow-hidden rounded-2xl border border-orange-100 bg-white/85 p-6 shadow-sm backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-xl hover:shadow-orange-900/10"
              >
                {/* Left accent bar grows on hover */}
                <span
                  aria-hidden
                  className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 rounded-full bg-gradient-to-b from-orange-400 to-teal-500 transition-transform duration-500 group-hover:scale-y-100"
                />
                {/* Corner glow on hover */}
                <div
                  aria-hidden
                  className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-orange-200/0 blur-2xl transition duration-500 group-hover:bg-orange-200/60"
                />

                <div className="relative flex items-start gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-xs font-medium text-orange-500 ring-1 ring-orange-100 transition duration-300 group-hover:bg-orange-500 group-hover:text-white group-hover:ring-orange-500">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h2 className="text-lg font-medium tracking-tight text-slate-900 transition-colors group-hover:text-orange-500">
                      {clause.heading}
                    </h2>
                    <p className="mt-2 text-sm font-normal leading-relaxed text-slate-600">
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