import { Mail, Phone, MapPin } from "lucide-react";
import websiteData from "@/data/websiteData.json";

function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
      <path d="M9.5 9.5c.3 1.5 1.8 3.5 3.5 4.2l1.2-1.2c.3-.3.8-.3 1.1 0l1.2 1.2c.3.3.3.8 0 1.1-.8.8-2 1-3.1.5-2.2-1-4.3-3.1-5.3-5.3-.5-1.1-.3-2.3.5-3.1.3-.3.8-.3 1.1 0l1.2 1.2c.3.3.3.8 0 1.1Z" />
    </svg>
  );
}

export default function Topbar() {
  const data =
    websiteData.categories.TravelBlog.sections.Topbar.variants.WanderTopbar1;
  const social = websiteData.common.socialLinks;

  const socialItems = [
    {
      name: "YouTube",
      href: social.youtube,
      Icon: YouTubeIcon,
    },
    {
      name: "Instagram",
      href: social.instagram,
      Icon: InstagramIcon,
    },
    {
      name: "WhatsApp",
      href: social.whatsapp,
      Icon: WhatsAppIcon,
    },
  ];

  return (
    <div className="border-b border-[#062422] bg-[#0d3331] text-xs text-teal-50/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-4">
          <span className="inline-flex min-w-0 items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-orange-400" />
            <span className="truncate">{data.address}</span>
          </span>
          <a
            href={`tel:${data.phone.replace(/[^+\d]/g, "")}`}
            className="hidden shrink-0 items-center gap-1.5 transition hover:text-orange-400 md:inline-flex"
          >
            <Phone className="h-3.5 w-3.5 text-orange-400" />
            {data.phone}
          </a>
          <a
            href={`mailto:${data.email}`}
            className="hidden shrink-0 items-center gap-1.5 transition hover:text-orange-400 sm:inline-flex"
          >
            <Mail className="h-3.5 w-3.5 text-orange-400" />
            {data.email}
          </a>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {socialItems.map(({ name, href, Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-teal-50 transition hover:border-orange-500 hover:bg-orange-600 hover:text-white"
            >
              <Icon className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
