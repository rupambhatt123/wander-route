"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import websiteData from "@/data/websiteData.json";

const DESTINATION_SELECT_EVENT = "wander:destination-select";

function dispatchDestinationSelect(path: string) {
  const match = path.match(/^\/destinations\/([^/?#]+)/);
  if (!match?.[1] || typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(DESTINATION_SELECT_EVENT, {
      detail: { slug: match[1] },
    })
  );
}

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [destOpen, setDestOpen] = useState(false);

  const header =
    websiteData.categories.TravelBlog.sections.Header.variants.WanderHeader1;
  const brandName = websiteData.common.siteName;

  const isPathActive = (path: string) => {
    if (path === "/") return pathname === "/";
    return pathname === path || pathname.startsWith(`${path}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[#FAF9F6]/95 shadow-[0_6px_24px_-18px_rgba(13,51,49,0.22)] backdrop-blur-md">
      <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label={brandName}
          className="group flex shrink-0 items-center"
        >
          <img
            src={header.logo}
            alt={brandName}
            className="h-16 w-16 rounded-full object-cover ring-2 ring-[#0d3331]/20 shadow-sm transition duration-300 group-hover:scale-105 group-hover:ring-orange-600/50 sm:h-[72px] sm:w-[72px]"
          />
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-normal text-[#0d3331]/85 lg:flex">
          {header.navLinks.map((item) => {
            const active = isPathActive(item.path);

            return item.children ? (
              <div key={item.title} className="group relative">
                <Link
                  href={item.path}
                  aria-current={active ? "page" : undefined}
                  className={`relative inline-flex items-center gap-1 py-2 transition-colors ${
                    active
                      ? "font-medium text-orange-600"
                      : "text-[#0d3331]/85 hover:text-orange-600"
                  }`}
                >
                  <span>{item.title}</span>
                  <ChevronDown className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180" />
                  <span
                    aria-hidden
                    className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left rounded-full bg-orange-600 transition-transform duration-300 ${
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
                <div className="invisible absolute left-0 top-full w-64 translate-y-1.5 rounded-2xl border border-stone-200/90 bg-white p-2 opacity-0 shadow-[0_18px_36px_-18px_rgba(13,51,49,0.28)] transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  {item.children.map((child, idx) => {
                    const childActive = pathname === child.path;
                    return (
                      <Link
                        key={`${child.title}-${idx}`}
                        href={child.path}
                        onClick={() => dispatchDestinationSelect(child.path)}
                        aria-current={childActive ? "page" : undefined}
                        className={`block rounded-xl px-3.5 py-2 text-xs transition-colors ${
                          childActive
                            ? "bg-[#0d3331]/8 font-medium text-orange-600"
                            : "text-[#0d3331]/85 hover:bg-[#FAF9F6] hover:text-orange-600"
                        }`}
                      >
                        {child.title}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ) : (
              <Link
                key={item.path}
                href={item.path}
                aria-current={active ? "page" : undefined}
                className={`group relative py-2 transition-colors ${
                  active
                    ? "font-medium text-orange-600"
                    : "text-[#0d3331]/85 hover:text-orange-600"
                }`}
              >
                <span>{item.title}</span>
                <span
                  aria-hidden
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left rounded-full bg-orange-600 transition-transform duration-300 ${
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href={header.ctaButton.path}
            className="rounded-full bg-orange-600 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-[0_10px_22px_-10px_rgba(234,88,12,0.55)] transition-colors hover:bg-orange-500"
          >
            {header.ctaButton.text}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Menu"
          className="rounded-xl border border-stone-200 bg-white p-2.5 text-[#0d3331] shadow-xs transition hover:border-orange-600/40 hover:text-orange-600 lg:hidden"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="space-y-1.5 border-t border-stone-200/80 bg-[#FAF9F6] px-4 py-4 lg:hidden">
          {header.navLinks.map((item) => {
            const active = isPathActive(item.path);

            return (
              <div key={item.title}>
                <div className="flex items-center justify-between rounded-xl px-2 py-1 hover:bg-white">
                  <Link
                    href={item.path}
                    onClick={() => setMobileOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`block py-1.5 text-sm font-medium ${
                      active ? "text-orange-600" : "text-[#0d3331]"
                    }`}
                  >
                    {item.title}
                  </Link>
                  {item.children && (
                    <button
                      type="button"
                      onClick={() => setDestOpen(!destOpen)}
                      aria-label={`Toggle ${item.title} submenu`}
                      className="rounded-lg p-2 text-[#0d3331]/70 transition hover:text-orange-600"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          destOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  )}
                </div>
                {item.children && destOpen && (
                  <div className="ml-3 space-y-1 border-l border-stone-200 pl-3 pb-2 pt-1">
                    {item.children.map((child, idx) => {
                      const childActive = pathname === child.path;
                      return (
                        <Link
                          key={`${child.title}-${idx}`}
                          href={child.path}
                          onClick={() => {
                            dispatchDestinationSelect(child.path);
                            setMobileOpen(false);
                          }}
                          aria-current={childActive ? "page" : undefined}
                          className={`block rounded-lg px-2 py-1.5 text-xs ${
                            childActive
                              ? "bg-white font-medium text-orange-600"
                              : "text-[#0d3331]/75 hover:bg-white hover:text-orange-600"
                          }`}
                        >
                          {child.title}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
          <Link
            href={header.ctaButton.path}
            onClick={() => setMobileOpen(false)}
            className="mt-3 block w-full rounded-full bg-orange-600 py-2.5 text-center text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-orange-500"
          >
            {header.ctaButton.text}
          </Link>
        </div>
      )}
    </header>
  );
}
