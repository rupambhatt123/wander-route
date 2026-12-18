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
    <section className="py-14 bg-[#FFFDF9]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-block rounded-full bg-orange-50 border border-orange-200 px-3.5 py-1 text-xs font-medium text-orange-600 uppercase">
              {contact.badge}
            </span>
            <h2 className="text-3xl font-normal tracking-tight text-slate-900 sm:text-4xl">
              {contact.title}{" "}
              <span className="text-orange-500">{contact.titleHighlight}</span>
            </h2>
            <p className="text-sm font-normal leading-relaxed text-slate-600">
              {contact.description}
            </p>

            <div className="space-y-4 pt-2 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-orange-500 shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-slate-900">
                    {contact.officeTitle}
                  </p>
                  <p className="text-slate-600">{common.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-teal-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-slate-900">
                    {contact.phoneTitle}
                  </p>
                  <a
                    href={`tel:${common.phone.replace(/[^+\d]/g, "")}`}
                    className="text-slate-600 hover:text-orange-500"
                  >
                    {common.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-orange-500 shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-slate-900">
                    {contact.emailTitle}
                  </p>
                  <a
                    href={`mailto:${common.email}`}
                    className="text-slate-600 hover:text-orange-500"
                  >
                    {common.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl border border-orange-100 bg-white p-6 sm:p-8 shadow-sm">
            <h3 className="text-xl font-normal tracking-tight text-slate-900 mb-6">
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
              className="space-y-4"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="Your Name"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-orange-500 focus:outline-none"
                />
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, email: e.target.value }))
                  }
                  placeholder="Email Address"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-orange-500 focus:outline-none"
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
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-orange-500 focus:outline-none"
              />
              <textarea
                rows={4}
                required
                value={formData.message}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, message: e.target.value }))
                }
                placeholder="Share your travel month, budget questions, or route notes..."
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-orange-500 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-orange-500 px-7 py-3 text-sm font-medium text-white transition hover:bg-orange-600"
              >
                {contact.submitLabel}
              </button>
            </form>
          </div>
        </div>

        {/* Embedded Google Map */}
        <div className="overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm">
          <iframe
            title={`${common.siteName} Location Map`}
            src={mapSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-80 w-full border-0 sm:h-96"
          />
        </div>
      </div>
    </section>
  );
}
