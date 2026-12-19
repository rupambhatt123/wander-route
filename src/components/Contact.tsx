"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, Phone, MapPin } from "lucide-react";
import websiteData from "@/data/websiteData.json";

export default function Contact() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    destination: "",
    message: "",
  });

  const contact =
    websiteData.categories.TravelBlog.sections.Contact.variants.WanderContact1;
  const common = websiteData.common;

  const mapQuery = encodeURIComponent(common.address);
  const mapSrc = `https://www.google.com/maps?q=${mapQuery}&output=embed`;

  return (
    <section className="relative isolate overflow-hidden bg-[#FAF9F6] py-10 lg:py-12">
      {/* Subtle dark green ambient shadows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-1/3 -z-10 h-72 w-72 rounded-full bg-[#0d3331]/12 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 bottom-0 -z-10 h-64 w-64 rounded-full bg-[#062422]/10 blur-3xl"
      />

      <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0d3331]">
              <span>{contact.badge}</span>
              <span aria-hidden className="h-[1.5px] w-8 bg-orange-600/70" />
            </div>

            <h2 className="font-serif text-3xl font-normal tracking-[-0.02em] text-[#0d3331] sm:text-4xl">
              {contact.title}{" "}
              <span className="text-orange-600">{contact.titleHighlight}</span>
            </h2>

            <p className="text-sm font-normal leading-relaxed text-slate-600">
              {contact.description}
            </p>

            <div className="space-y-3 pt-1 text-sm">
              <div className="flex items-start gap-3 rounded-2xl border border-stone-200/80 bg-white p-3.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" />
                <div>
                  <p className="font-medium text-[#0d3331]">
                    {contact.officeTitle}
                  </p>
                  <p className="text-xs text-slate-600">{common.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-stone-200/80 bg-white p-3.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#0d3331]" />
                <div>
                  <p className="font-medium text-[#0d3331]">
                    {contact.phoneTitle}
                  </p>
                  <a
                    href={`tel:${common.phone.replace(/[^+\d]/g, "")}`}
                    className="text-xs text-slate-600 transition hover:text-orange-600"
                  >
                    {common.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-stone-200/80 bg-white p-3.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" />
                <div>
                  <p className="font-medium text-[#0d3331]">
                    {contact.emailTitle}
                  </p>
                  <a
                    href={`mailto:${common.email}`}
                    className="text-xs text-slate-600 transition hover:text-orange-600"
                  >
                    {common.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-stone-200/80 bg-white p-5 shadow-[0_12px_30px_-20px_rgba(13,51,49,0.22)] sm:p-6 lg:col-span-7">
            <h3 className="mb-4 font-serif text-2xl font-normal tracking-[-0.01em] text-[#0d3331]">
              {contact.formTitle}
            </h3>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setFormData({
                  name: "",
                  email: "",
                  destination: "",
                  message: "",
                });
                router.push("/thank-you");
              }}
              className="space-y-3.5"
            >
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="Your Name"
                  className="w-full rounded-xl border border-stone-200 bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#0d3331] placeholder:text-slate-400 focus:border-orange-600 focus:bg-white focus:outline-none"
                />
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, email: e.target.value }))
                  }
                  placeholder="Email Address"
                  className="w-full rounded-xl border border-stone-200 bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#0d3331] placeholder:text-slate-400 focus:border-orange-600 focus:bg-white focus:outline-none"
                />
              </div>
              <input
                type="text"
                value={formData.destination}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    destination: e.target.value,
                  }))
                }
                placeholder="Destination of Interest (e.g., Kyoto, Swiss Alps)"
                className="w-full rounded-xl border border-stone-200 bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#0d3331] placeholder:text-slate-400 focus:border-orange-600 focus:bg-white focus:outline-none"
              />
              <textarea
                rows={4}
                required
                value={formData.message}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, message: e.target.value }))
                }
                placeholder="Share your travel month, budget questions, or route notes..."
                className="w-full rounded-xl border border-stone-200 bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#0d3331] placeholder:text-slate-400 focus:border-orange-600 focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-orange-600 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-orange-500"
              >
                {contact.submitLabel}
              </button>
            </form>
          </div>
        </div>

        {/* Embedded Google Map */}
        <div className="overflow-hidden rounded-3xl border border-stone-200/80 bg-white shadow-[0_12px_30px_-20px_rgba(13,51,49,0.2)]">
          <iframe
            title={`${common.siteName} Location Map`}
            src={mapSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-72 w-full border-0 sm:h-80"
          />
        </div>
      </div>
    </section>
  );
}
