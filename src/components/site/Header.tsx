"use client";

import { useEffect, useState } from "react";
import { Link } from "./Link";
import { Logo } from "./Logo";
import { useRouter, activeNavKey, type Route } from "@/lib/router";
import { BRANDS } from "@/lib/site-data";
import {
  Menu,
  X,
  ChevronDown,
  Truck,
  Wrench,
  Package,
  Droplet,
  CircleDot,
  Zap,
  ArrowRight,
} from "lucide-react";

interface NavItem {
  label: string;
  route: Route;
  key: string;
}

const PRIMARY_NAV: NavItem[] = [
  { label: "Home", route: { name: "home" }, key: "home" },
  { label: "About", route: { name: "about" }, key: "about" },
  { label: "Products", route: { name: "products" }, key: "products" },
  { label: "Service & Support", route: { name: "service-support" }, key: "service-support" },
  { label: "Industries", route: { name: "industries" }, key: "industries" },
  { label: "Locations", route: { name: "locations" }, key: "locations" },
  { label: "Contact", route: { name: "contact" }, key: "contact" },
];

const BRAND_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "lt-construction-equipment": Truck,
  "komatsu-equipment": Truck,
  "propel-industries": Package,
  "exxonmobil-lubricants": Droplet,
  "ascenso-tyres": CircleDot,
  "propel-ev": Zap,
};

export function Header() {
  const { route } = useRouter();
  const activeKey = activeNavKey(route);

  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Close menus on route change — React "adjust state during render" pattern
  // (allowed + avoids setState-in-effect anti-pattern).
  const [prevRoute, setPrevRoute] = useState(route);
  if (route !== prevRoute) {
    setPrevRoute(route);
    if (megaOpen) setMegaOpen(false);
    if (mobileOpen) setMobileOpen(false);
    if (mobileProductsOpen) setMobileProductsOpen(false);
  }

  // Lock body scroll when mobile menu open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Skip link for keyboard users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-aims-copper focus:text-white focus:px-4 focus:py-2 focus:text-sm"
      >
        Skip to main content
      </a>

      <header
        className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
          scrolled
            ? "bg-white/95 backdrop-blur border-b border-[#DDD9D2]"
            : "bg-white border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Logo />

          {/* Desktop nav */}
          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="Primary"
          >
            {PRIMARY_NAV.map((item) => {
              const isActive = activeKey === item.key;
              const isProducts = item.key === "products";

              if (isProducts) {
                return (
                  <div
                    key={item.key}
                    className="relative"
                    onMouseEnter={() => setMegaOpen(true)}
                    onMouseLeave={() => setMegaOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setMegaOpen((v) => !v)}
                      aria-expanded={megaOpen}
                      aria-haspopup="true"
                      className={`flex items-center gap-1 px-3 py-2 text-[13.5px] font-medium transition-colors ${
                        isActive || megaOpen
                          ? "text-aims-copper"
                          : "text-aims-graphite hover:text-aims-copper"
                      }`}
                    >
                      {item.label}
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform ${megaOpen ? "rotate-180" : ""}`}
                      />
                    </button>

                    {megaOpen && <MegaMenu />}
                  </div>
                );
              }

              return (
                <Link
                  key={item.key}
                  to={item.route}
                  className={`px-3 py-2 text-[13.5px] font-medium transition-colors ${
                    isActive
                      ? "text-aims-copper"
                      : "text-aims-graphite hover:text-aims-copper"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Quick Enquiry CTA */}
          <div className="hidden lg:block">
            <Link
              to={{ name: "contact" }}
              className="inline-flex items-center gap-2 bg-aims-copper hover:bg-aims-copper-dark text-white text-[13px] font-semibold tracking-wide px-4 py-2.5 aims-chamfer-sm transition-colors"
            >
              Quick Enquiry
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center h-10 w-10 -mr-2 text-aims-graphite"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      {mobileOpen && (
        <MobileNav
          activeKey={activeKey}
          mobileProductsOpen={mobileProductsOpen}
          setMobileProductsOpen={setMobileProductsOpen}
          onNavigate={() => setMobileOpen(false)}
        />
      )}
    </>
  );
}

function MegaMenu() {
  return (
    <div
      className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3"
      role="menu"
    >
      <div className="aims-mega-enter w-[680px] max-w-[calc(100vw-2rem)] bg-white border border-[#DDD9D2] shadow-[0_24px_48px_-12px_rgba(28,35,43,0.18)] aims-chamfer-sm overflow-hidden">
        <div className="grid grid-cols-2 gap-0">
          {BRANDS.map((brand, idx) => {
            const Icon = BRAND_ICONS[brand.key] ?? Truck;
            const isEv = brand.accent === "teal";
            return (
              <Link
                key={brand.key}
                to={{ name: "brand", brandKey: brand.key }}
                className="group flex items-start gap-3 px-5 py-4 border-b border-r border-[#ECE9E3] hover:bg-[#FAF8F4] transition-colors"
              >
                <span
                  className={`mt-0.5 inline-flex h-9 w-9 items-center justify-center aims-chamfer-sm ${
                    isEv
                      ? "bg-aims-teal/10 text-aims-teal"
                      : "bg-aims-graphite/5 text-aims-graphite"
                  } group-hover:bg-aims-copper group-hover:text-white transition-colors`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[13.5px] font-semibold text-aims-graphite">
                      {brand.name}
                    </span>
                    {isEv && (
                      <span className="rounded-sm bg-aims-teal/10 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-aims-teal">
                        EV
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-[11.5px] leading-snug text-aims-body line-clamp-2">
                    {brand.tagline}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
        <div className="flex items-center justify-between px-5 py-3 bg-[#FAF8F4] border-t border-[#ECE9E3]">
          <span className="text-[11.5px] text-aims-body">
            Multi-brand authorized partner across Gujarat
          </span>
          <Link
            to={{ name: "products" }}
            className="inline-flex items-center gap-1 text-[12px] font-semibold text-aims-copper hover:text-aims-copper-dark"
          >
            View all products
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}

function MobileNav({
  activeKey,
  mobileProductsOpen,
  setMobileProductsOpen,
  onNavigate,
}: {
  activeKey: string;
  mobileProductsOpen: boolean;
  setMobileProductsOpen: (v: boolean) => void;
  onNavigate: () => void;
}) {
  return (
    <div
      className="lg:hidden fixed inset-0 z-[60] bg-aims-graphite/40 backdrop-blur-sm"
      onClick={onNavigate}
    >
      <div
        className="absolute right-0 top-0 h-full w-[88%] max-w-sm bg-white shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between h-16 px-4 border-b border-[#ECE9E3]">
          <Logo />
        </div>

        <nav
          className="flex-1 overflow-y-auto aims-scroll px-2 py-4"
          aria-label="Mobile primary"
        >
          <ul className="space-y-1">
            {PRIMARY_NAV.map((item) => {
              const isActive = activeKey === item.key;
              const isProducts = item.key === "products";

              if (isProducts) {
                return (
                  <li key={item.key}>
                    <button
                      type="button"
                      onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                      aria-expanded={mobileProductsOpen}
                      className="w-full flex items-center justify-between px-3 py-3 text-[15px] font-medium text-aims-graphite"
                    >
                      <span className={isActive ? "text-aims-copper" : ""}>
                        {item.label}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          mobileProductsOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {mobileProductsOpen && (
                      <ul className="ml-2 mt-1 space-y-1 border-l border-[#ECE9E3] pl-3">
                        {BRANDS.map((brand) => {
                          const Icon = BRAND_ICONS[brand.key] ?? Truck;
                          const isEv = brand.accent === "teal";
                          return (
                            <li key={brand.key}>
                              <Link
                                to={{ name: "brand", brandKey: brand.key }}
                                onClick={onNavigate}
                                className="flex items-center gap-2.5 px-3 py-2.5 text-[13.5px] text-aims-graphite hover:bg-[#FAF8F4] rounded-sm"
                              >
                                <Icon
                                  className={`h-4 w-4 ${
                                    isEv ? "text-aims-teal" : "text-aims-copper"
                                  }`}
                                />
                                {brand.name}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </li>
                );
              }

              return (
                <li key={item.key}>
                  <Link
                    to={item.route}
                    onClick={onNavigate}
                    className={`block px-3 py-3 text-[15px] font-medium ${
                      isActive
                        ? "text-aims-copper bg-[#FAF8F4]"
                        : "text-aims-graphite hover:bg-[#FAF8F4]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="p-4 border-t border-[#ECE9E3]">
          <Link
            to={{ name: "contact" }}
            onClick={onNavigate}
            className="flex items-center justify-center gap-2 w-full bg-aims-copper hover:bg-aims-copper-dark text-white text-sm font-semibold px-4 py-3 aims-chamfer-sm"
          >
            Quick Enquiry
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
