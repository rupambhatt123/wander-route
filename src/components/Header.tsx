"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import websiteData from "@/data/websiteData.json";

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
    <header className="sticky top-0 z-40 border-b border-orange-100 bg-[#FFFDF9]/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center">
          <img
            src={header.logo}
            alt={brandName}
            className="h-12 w-12 rounded-full object-cover ring-2 ring-teal-600/25"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-6 text-sm font-normal text-slate-700">
          {header.navLinks.map((item) => {
            const active = isPathActive(item.path);

            return item.children ? (
              <div key={item.title} className="group relative">
                <Link
                  href={item.path}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex items-center gap-1 py-2 transition ${
                    active
                      ? "font-medium text-orange-500"
                      : "text-slate-700 hover:text-orange-500"
                  }`}
                >
                  {item.title}
                  <ChevronDown className="h-4 w-4" />
                </Link>
                <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-150 absolute left-0 top-full w-60 rounded-2xl border border-orange-100 bg-white p-2 shadow-lg">
                  {item.children.map((child, idx) => {
                    const childActive = pathname === child.path;
                    return (
                      <Link
                        key={`${child.title}-${idx}`}
                        href={child.path}
                        aria-current={childActive ? "page" : undefined}
                        className={`block rounded-xl px-3.5 py-2 text-xs font-normal ${
                          childActive
                            ? "bg-amber-50 font-medium text-orange-500"
                            : "text-slate-700 hover:bg-amber-50 hover:text-orange-500"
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
                className={`py-2 transition ${
                  active
                    ? "font-medium text-orange-500"
                    : "text-slate-700 hover:text-orange-500"
                }`}
              >
                {item.title}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            href={header.ctaButton.path}
            className="rounded-full bg-orange-500 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-orange-600"
          >
            {header.ctaButton.text}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Menu"
          className="lg:hidden rounded-xl border border-orange-200 p-2 text-slate-900"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-orange-100 bg-white px-4 py-4 space-y-2">
          {header.navLinks.map((item) => {
            const active = isPathActive(item.path);

            return (
              <div key={item.title}>
                <div className="flex items-center justify-between">
                  <Link
                    href={item.path}
                    onClick={() => setMobileOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`block py-2 text-sm font-medium ${
                      active ? "text-orange-500" : "text-slate-800"
                    }`}
                  >
                    {item.title}
                  </Link>
                  {item.children && (
                    <button
                      type="button"
                      onClick={() => setDestOpen(!destOpen)}
                      className="p-2 text-slate-600"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          destOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  )}
                </div>
                {item.children && destOpen && (
                  <div className="pl-4 space-y-1 pb-2">
                    {item.children.map((child, idx) => {
                      const childActive = pathname === child.path;
                      return (
                        <Link
                          key={`${child.title}-${idx}`}
                          href={child.path}
                          onClick={() => setMobileOpen(false)}
                          aria-current={childActive ? "page" : undefined}
                          className={`block rounded-lg py-1.5 text-xs ${
                            childActive
                              ? "font-medium text-orange-500"
                              : "text-slate-600 hover:text-orange-500"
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
            className="mt-3 block w-full rounded-full bg-orange-500 py-2.5 text-center text-sm font-medium text-white"
          >
            {header.ctaButton.text}
          </Link>
        </div>
      )}
    </header>
  );
}
