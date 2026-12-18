import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import websiteData from "@/data/websiteData.json";

export default function Topbar() {
  const data =
    websiteData.categories.TravelBlog.sections.Topbar.variants.WanderTopbar1;

  return (
    <div className="bg-teal-950 text-amber-50/90 text-xs border-b border-teal-900">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-4">
          <span className="inline-flex min-w-0 items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-amber-400" />
            <span className="truncate">{data.address}</span>
          </span>
          <a
            href={`tel:${data.phone.replace(/[^+\d]/g, "")}`}
            className="hidden md:inline-flex shrink-0 items-center gap-1.5 transition hover:text-amber-300"
          >
            <Phone className="h-3.5 w-3.5 text-amber-400" />
            {data.phone}
          </a>
          <a
            href={`mailto:${data.email}`}
            className="hidden sm:inline-flex shrink-0 items-center gap-1.5 transition hover:text-amber-300"
          >
            <Mail className="h-3.5 w-3.5 text-amber-400" />
            {data.email}
          </a>
        </div>

        <Link
          href={data.quoteButtonLink}
          className="shrink-0 whitespace-nowrap rounded-full bg-orange-500 px-3.5 py-1 font-medium text-white transition hover:bg-orange-600"
        >
          {data.quoteButtonText}
        </Link>
      </div>
    </div>
  );
}
