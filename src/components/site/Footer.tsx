"use client";

import { Link } from "./Link";
import { Logo } from "./Logo";
import { HQ_ADDRESS_LINES } from "@/lib/site-data";
import { MapPin, ArrowRight } from "lucide-react";

interface FooterSection {
  title: string;
  links: { label: string; route: Parameters<typeof Link>[0]["to"] }[];
}

const FOOTER_LINKS: FooterSection[] = [
  {
    title: "Company",
    links: [
      { label: "About Us", route: { name: "about" } },
      { label: "Why Choose AIMS", route: { name: "why-aims" } },
      { label: "Leadership & Group Companies", route: { name: "company" } },
      { label: "Our Presence", route: { name: "locations" } },
    ],
  },
  {
    title: "Products & Brands",
    links: [
      { label: "All Products", route: { name: "products" } },
      { label: "L&T Construction Equipment", route: { name: "brand", brandKey: "lt-construction-equipment" } },
      { label: "Komatsu Equipment", route: { name: "brand", brandKey: "komatsu-equipment" } },
      { label: "Propel Industries", route: { name: "brand", brandKey: "propel-industries" } },
      { label: "ExxonMobil Lubricants", route: { name: "brand", brandKey: "exxonmobil-lubricants" } },
      { label: "ASCENSO Tyres", route: { name: "brand", brandKey: "ascenso-tyres" } },
      { label: "PROPEL EV", route: { name: "brand", brandKey: "propel-ev" } },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Service & Spare Parts Support", route: { name: "service-support" } },
      { label: "Industries & Applications", route: { name: "industries" } },
      { label: "Enquire With Us", route: { name: "contact" } },
      { label: "Visit Our Branches", route: { name: "locations" } },
    ],
  },
];

export function Footer() {
  return (
    <footer
      className="bg-aims-graphite text-[#F5F3EF] mt-auto"
      aria-labelledby="footer-heading"
    >
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>

      {/* CTA strip */}
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 md:py-10">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-[11px] font-semibold tracking-[0.25em] text-aims-copper uppercase mb-2">
                Need the right equipment or service support?
              </p>
              <h3
                className="text-2xl md:text-3xl font-semibold text-white"
                style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
              >
                Talk to our team today.
              </h3>
              <p className="mt-2 text-[14px] text-white/70 leading-relaxed">
                Whether you need new equipment, service support, spare parts, lubricants, tyres,
                or information about PROPEL EV — connect with our team and we&apos;ll help you
                find the right solution.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to={{ name: "products" }}
                className="inline-flex items-center gap-2 bg-aims-copper hover:bg-aims-copper-dark text-white text-[13px] font-semibold px-5 py-3 aims-chamfer-sm transition-colors"
              >
                Explore Products
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to={{ name: "contact" }}
                className="inline-flex items-center gap-2 border border-white/30 hover:bg-white/10 text-white text-[13px] font-semibold px-5 py-3 aims-chamfer-sm transition-colors"
              >
                Request a Quote
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer body */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand + HQ */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="relative inline-flex h-9 w-9 items-center justify-center bg-white aims-chamfer-sm">
                <svg viewBox="0 0 32 32" className="h-5 w-5" aria-hidden="true" fill="none">
                  <path d="M16 4 L26 28 L21 28 L19 22 L13 22 L11 28 L6 28 Z" fill="#1C232B" />
                  <path d="M16 12 L18 18 L14 18 Z" fill="#C9762B" />
                </svg>
              </span>
              <span className="flex flex-col leading-none">
                <span
                  className="text-[15px] font-semibold tracking-[0.18em] text-white"
                  style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                >
                  AIMS
                </span>
                <span className="text-[10px] font-medium tracking-[0.32em] text-aims-copper uppercase">
                  Group
                </span>
              </span>
            </div>
            <p className="mt-5 text-[13.5px] text-white/70 leading-relaxed max-w-md">
              AIMS Group provides equipment, machinery, service, spare parts, lubricants, tyres,
              and electric mobility solutions through a growing network across Gujarat. We are
              committed to delivering dependable products, professional support, and long-term
              value to our customers.
            </p>
            <div className="mt-6 text-[12px] font-semibold tracking-[0.2em] text-aims-copper uppercase">
              Your Trusted Partner in Equipment &amp; Solutions
            </div>

            {/* HQ address */}
            <div className="mt-6 flex items-start gap-3">
              <MapPin className="h-4 w-4 mt-1 text-aims-copper flex-shrink-0" />
              <div>
                <p className="text-[12px] font-semibold tracking-wider text-white/80 uppercase mb-1.5">
                  Head Office — Ahmedabad
                </p>
                <address className="text-[13px] text-white/70 leading-relaxed not-italic">
                  {HQ_ADDRESS_LINES.map((line, i) => (
                    <span key={i} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
            </div>
          </div>

          {/* Link columns */}
          {FOOTER_LINKS.map((section) => (
            <div key={section.title}>
              <h3 className="text-[11px] font-semibold tracking-[0.22em] text-white/50 uppercase mb-4">
                {section.title}
              </h3>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.route}
                      className="text-[13.5px] text-white/80 hover:text-aims-copper transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Sub-footer */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <p className="text-[11.5px] text-white/50">
            © {new Date().getFullYear()} AIMS Group. All rights reserved.
          </p>
          <p className="text-[11px] text-white/40">
            Brand names belong to their respective owners. AIMS Group is an authorized
            distributor / partner for the listed brands across Gujarat.
          </p>
        </div>
      </div>
    </footer>
  );
}
