"use client";

import { Link } from "../Link";
import { CTAButton, ChamferedDivider, SectionHeading, ImageBlock, NumberedSection, StatBlock } from "../primitives";
import { BRANDS, STATS, WHY_CHOOSE } from "@/lib/site-data";
import { IMAGES } from "@/lib/images";
import {
  ArrowRight,
  Truck,
  Wrench,
  Package,
  Droplet,
  CircleDot,
  Zap,
  Headset,
  ShieldCheck,
  Users,
  MapPin,
  ChevronRight,
} from "lucide-react";

const BRAND_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "lt-construction-equipment": Truck,
  "komatsu-equipment": Truck,
  "propel-industries": Package,
  "exxonmobil-lubricants": Droplet,
  "ascenso-tyres": CircleDot,
  "propel-ev": Zap,
};

export function HomePage() {
  return (
    <>
      {/* ============================================
          HERO — Full-bleed image with overlay text
          Swiss-Modern: asymmetric, oversized type, no decoration
          ============================================ */}
      <section
        className="relative overflow-hidden bg-aims-graphite"
        aria-labelledby="hero-title"
      >
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src={IMAGES.hero}
            alt="Heavy construction equipment operating on a job site at golden hour"
            className="h-full w-full object-cover"
            loading="eager"
          />
          {/* Gradient overlay — keeps text readable while showing image */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-aims-graphite via-aims-graphite/85 to-aims-graphite/40"
            aria-hidden="true"
          />
          {/* Subtle blueprint grid texture */}
          <div
            className="absolute inset-0 aims-blueprint-grid opacity-50"
            aria-hidden="true"
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 md:pt-28 pb-16 md:pb-24 min-h-[88vh] flex flex-col justify-end">
          <div className="max-w-4xl">
            {/* Eyebrow with section number */}
            <div className="flex items-center gap-3 mb-6">
              <span
                className="text-[11px] font-semibold tabular-nums tracking-[0.15em] text-aims-copper"
                style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
              >
                01 / 04
              </span>
              <span className="inline-block h-px w-8 bg-aims-copper/60" aria-hidden="true" />
              <span className="text-[11px] font-medium tracking-[0.25em] uppercase text-white/70">
                AIMS Group · Gujarat, India
              </span>
            </div>

            <h1
              id="hero-title"
              className="text-[44px] sm:text-6xl lg:text-[80px] font-medium leading-[1.02] tracking-tight text-white"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              Powering Businesses with{" "}
              <span className="text-aims-copper">Equipment, Service</span>{" "}
              &amp; Solutions.
            </h1>

            <p className="mt-7 text-[16px] md:text-[18px] leading-[1.65] text-white/80 max-w-2xl">
              AIMS Group is committed to providing dependable construction equipment, machinery,
              spare parts, lubricants, tyres, and electric mobility solutions to businesses across
              Gujarat and beyond — helping our customers keep their businesses moving.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <CTAButton to={{ name: "products" }} variant="primary">
                Explore Products
              </CTAButton>
              <Link
                to={{ name: "contact" }}
                className="inline-flex items-center justify-center gap-2 border border-white/30 hover:bg-white/10 text-white text-[12.5px] font-semibold tracking-wide px-5 py-3 aims-chamfer-sm transition-colors uppercase"
              >
                Request a Quote
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Stats strip pinned to bottom of hero */}
        <div className="relative border-t border-white/10 bg-aims-graphite/80 backdrop-blur">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 md:py-7">
            <div className="grid grid-cols-3 gap-6 md:gap-10">
              {STATS.map((stat, i) => (
                <div key={stat.label} className="flex items-baseline gap-3">
                  <span
                    className="text-[10px] font-semibold tabular-nums text-aims-copper/60"
                    style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                  >
                    0{i + 1}
                  </span>
                  <div className="min-w-0">
                    <div
                      className="text-2xl md:text-4xl font-medium text-white tabular-nums leading-none"
                      style={{
                        fontFamily: "var(--font-space-grotesk), sans-serif",
                        letterSpacing: "-0.04em",
                      }}
                    >
                      {stat.figure}
                    </div>
                    <div className="mt-1 text-[10px] md:text-[11px] font-medium tracking-[0.18em] uppercase text-white/60">
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[10.5px] text-white/40 tracking-wide">
              Figures pending official confirmation · AIMS Group, Gujarat
            </p>
          </div>
        </div>
      </section>

      {/* ============================================
          BRANDS STRIP — minimal text-only marquee
          ============================================ */}
      <section className="bg-aims-graphite border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center gap-6">
            <span className="text-[10px] font-medium tracking-[0.25em] uppercase text-white/40 flex-shrink-0">
              Authorized Partner
            </span>
            <div className="flex-1 h-px bg-white/10" aria-hidden="true" />
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-3">
            {BRANDS.map((brand) => (
              <Link
                key={brand.key}
                to={{ name: "brand", brandKey: brand.key }}
                className={`text-[13px] md:text-[14px] font-medium tracking-tight transition-colors ${
                  brand.accent === "teal"
                    ? "text-aims-teal hover:text-aims-teal/80"
                    : "text-white/85 hover:text-aims-copper"
                }`}
                style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
              >
                {brand.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          WHY CHOOSE — Numbered cards, Swiss grid
          ============================================ */}
      <section className="bg-background" aria-labelledby="why-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          {/* Section header — asymmetric */}
          <div className="grid lg:grid-cols-[1fr_1fr] gap-10 mb-16">
            <SectionHeading
              index={1}
              indexTotal={4}
              eyebrow="Why Choose AIMS"
              title="Built on trust. Driven by service. Focused on your success."
              id="why-title"
            />
            <div className="lg:pt-2 flex items-end">
              <p className="text-[14.5px] md:text-[16px] leading-[1.7] text-aims-body max-w-md">
                Equipment is a major investment. Customers need more than a product — they need
                a dependable partner who understands their operational requirements. Every
                relationship we build is grounded in that belief.
              </p>
            </div>
          </div>

          {/* 4 cards — Swiss grid with numbered indices */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#DDD9D2] border border-[#DDD9D2] aims-chamfer-sm overflow-hidden">
            {WHY_CHOOSE.slice(0, 4).map((card, i) => {
              const Icon = [Headset, ShieldCheck, Package, Users][i] ?? ShieldCheck;
              return (
                <Link
                  key={card.title}
                  to={{ name: "why-aims" }}
                  className="group relative bg-white hover:bg-[#FAF8F4] p-7 md:p-8 transition-colors"
                >
                  {/* Numbered corner */}
                  <div className="flex items-center justify-between mb-6">
                    <span
                      className="text-[11px] font-semibold tabular-nums tracking-[0.15em] text-aims-copper"
                      style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                    >
                      0{i + 1} / 04
                    </span>
                    <Icon className="h-4 w-4 text-aims-graphite/40 group-hover:text-aims-copper transition-colors" />
                  </div>
                  <h3
                    className="text-[16px] md:text-[17px] font-medium text-aims-graphite leading-snug mb-3"
                    style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                  >
                    {card.title}
                  </h3>
                  <p className="text-[13px] text-aims-body leading-relaxed line-clamp-4">
                    {card.body}
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#ECE9E3] flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-aims-copper opacity-0 group-hover:opacity-100 transition-opacity">
                    Read more
                    <ChevronRight className="h-3 w-3" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================
          PRODUCTS — Editorial layout with imagery
          ============================================ */}
      <section className="bg-[#ECE9E3]" aria-labelledby="products-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="grid lg:grid-cols-[1fr_1fr] gap-10 mb-14">
            <SectionHeading
              index={2}
              indexTotal={4}
              eyebrow="Our Products & Brands"
              title="A multi-brand portfolio for every operational need."
              id="products-title"
            />
            <div className="lg:pt-2 flex flex-col sm:flex-row lg:items-end sm:gap-6">
              <p className="text-[14.5px] md:text-[16px] leading-[1.7] text-aims-body max-w-md flex-1">
                Our portfolio brings together some of the most recognized names in the industry —
                covering construction equipment, crushing &amp; screening, lubricants, tyres, and
                electric mobility.
              </p>
              <Link
                to={{ name: "products" }}
                className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold uppercase tracking-wide text-aims-copper hover:text-aims-copper-dark flex-shrink-0"
              >
                View all
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Brand cards — 3 columns, image on top, minimal text */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {BRANDS.map((brand) => {
              const Icon = BRAND_ICONS[brand.key] ?? Truck;
              const isEv = brand.accent === "teal";
              const img = IMAGES.brands[brand.key as keyof typeof IMAGES.brands];
              return (
                <Link
                  key={brand.key}
                  to={{ name: "brand", brandKey: brand.key }}
                  className="group relative bg-white border border-[#DDD9D2] hover:border-aims-copper overflow-hidden aims-chamfer-sm transition-all hover:-translate-y-0.5 flex flex-col"
                >
                  {/* Image */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#ECE9E3]">
                    <img
                      src={img}
                      alt={`${brand.name} — equipment and solutions from AIMS Group`}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <div
                      className={`absolute inset-0 ${
                        isEv
                          ? "bg-gradient-to-t from-aims-graphite/85 via-aims-graphite/30 to-transparent"
                          : "bg-gradient-to-t from-aims-graphite/85 via-aims-graphite/30 to-transparent"
                      }`}
                      aria-hidden="true"
                    />
                    {/* EV badge */}
                    {isEv && (
                      <span className="absolute top-3 right-3 inline-flex items-center gap-1 bg-aims-teal text-white text-[9px] font-bold uppercase tracking-wider px-2 py-1 rounded-sm">
                        <Zap className="h-2.5 w-2.5" />
                        EV
                      </span>
                    )}
                    {/* Icon + short name on image */}
                    <div className="absolute bottom-3 left-4 flex items-center gap-2 text-white">
                      <Icon
                        className={`h-4 w-4 ${isEv ? "text-aims-teal" : "text-aims-copper"}`}
                      />
                      <span
                        className="text-[12px] font-medium tracking-wide uppercase"
                        style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                      >
                        {brand.shortName}
                      </span>
                    </div>
                  </div>

                  {/* Text body */}
                  <div className="p-6 flex-1 flex flex-col">
                    <h3
                      className="text-[16px] md:text-[17px] font-medium text-aims-graphite leading-tight mb-2"
                      style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                    >
                      {brand.name}
                    </h3>
                    <p className="text-[12.5px] text-aims-body leading-relaxed line-clamp-3 flex-1">
                      {brand.description}
                    </p>
                    <div
                      className={`mt-4 pt-3 border-t border-[#ECE9E3] inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide ${
                        isEv ? "text-aims-teal" : "text-aims-copper"
                      }`}
                    >
                      Explore
                      <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================
          FEATURE IMAGE BAND — full-bleed service technician
          ============================================ */}
      <section className="relative bg-aims-graphite">
        <div className="grid lg:grid-cols-2">
          {/* Image side */}
          <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[520px] overflow-hidden">
            <img
              src={IMAGES.service.primary}
              alt="AIMS Group service technician maintaining heavy equipment on site"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-transparent to-aims-graphite/40"
              aria-hidden="true"
            />
          </div>
          {/* Text side */}
          <div className="px-6 sm:px-10 lg:px-16 py-14 lg:py-20 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-6">
              <span
                className="text-[11px] font-semibold tabular-nums tracking-[0.15em] text-aims-copper"
                style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
              >
                03 / 04
              </span>
              <span className="inline-block h-px w-8 bg-aims-copper/60" aria-hidden="true" />
              <span className="text-[11px] font-medium tracking-[0.25em] uppercase text-aims-copper">
                Complete Lifecycle Support
              </span>
            </div>
            <h2
              className="text-[28px] md:text-[36px] lg:text-[44px] font-medium leading-[1.08] tracking-tight text-white mb-5"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              Sales. Service. Spare Parts. — All under one roof.
            </h2>
            <p className="text-[15px] md:text-[16px] leading-[1.7] text-white/75 max-w-xl">
              From the moment a customer considers a purchase to years of operation, our support
              continues. Choosing the right equipment is only the beginning of a long-term
              relationship — and we stay available long after the sale.
            </p>

            {/* 3 pillars — Swiss-style numbered list */}
            <ul className="mt-8 space-y-4">
              {[
                { num: "01", label: "Sales", body: "Identify the right equipment based on operational needs." },
                { num: "02", label: "Service", body: "Maintenance and responsive support that minimizes downtime." },
                { num: "03", label: "Spare Parts", body: "Genuine parts to maintain performance and reliability." },
              ].map((p) => (
                <li key={p.num} className="grid grid-cols-[auto_1fr] gap-4 items-start">
                  <span
                    className="text-[12px] font-semibold tabular-nums tracking-[0.15em] text-aims-copper pt-0.5"
                    style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                  >
                    {p.num}
                  </span>
                  <div className="min-w-0">
                    <div
                      className="text-[14px] font-medium text-white"
                      style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                    >
                      {p.label}
                    </div>
                    <p className="text-[12.5px] text-white/60 leading-relaxed mt-0.5">{p.body}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <Link
                to={{ name: "service-support" }}
                className="inline-flex items-center gap-2 bg-aims-copper hover:bg-aims-copper-dark text-white text-[12.5px] font-semibold tracking-wide px-5 py-3 aims-chamfer-sm transition-colors uppercase"
              >
                Service &amp; Support
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          LOCAL PRESENCE — stats + branch strip
          ============================================ */}
      <section className="bg-background" aria-labelledby="presence-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="grid lg:grid-cols-[1fr_1fr] gap-10 mb-14">
            <SectionHeading
              index={4}
              indexTotal={4}
              eyebrow="Local Presence"
              title="Closer to our customers, wherever they operate."
              id="presence-title"
            />
            <div className="lg:pt-2 flex items-end">
              <p className="text-[14.5px] md:text-[16px] leading-[1.7] text-aims-body max-w-md">
                Our branch network enables us to stay closer to our customers and provide accessible
                support across key locations in Gujarat — Ahmedabad (Head Office), Vadodara, Surat,
                Chikhali, Rajkot, and Bhuj.
              </p>
            </div>
          </div>

          {/* Branch list — Swiss table-style */}
          <div className="border-t border-[#DDD9D2]">
            {[
              { city: "Ahmedabad", tag: "Head Office", status: "Confirmed" },
              { city: "Vadodara", tag: "Branch", status: "Address pending" },
              { city: "Surat", tag: "Branch", status: "Address pending" },
              { city: "Chikhali", tag: "Branch", status: "Address pending" },
              { city: "Rajkot", tag: "Branch", status: "Address pending" },
              { city: "Bhuj", tag: "Branch", status: "Address pending" },
            ].map((b, i) => (
              <Link
                key={b.city}
                to={{ name: "locations" }}
                className="group grid grid-cols-[auto_1fr_auto_auto] sm:grid-cols-[auto_1fr_auto_auto_auto] gap-4 sm:gap-6 items-center py-5 md:py-6 border-b border-[#DDD9D2] hover:bg-[#FAF8F4] transition-colors px-2 -mx-2"
              >
                <span
                  className="text-[11px] font-semibold tabular-nums tracking-[0.15em] text-aims-copper"
                  style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex items-center gap-3 min-w-0">
                  <MapPin className="h-4 w-4 text-aims-graphite/40 flex-shrink-0" />
                  <span
                    className="text-[16px] md:text-[20px] font-medium text-aims-graphite"
                    style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                  >
                    {b.city}
                  </span>
                </div>
                <span className="hidden sm:block text-[11px] font-medium tracking-wider uppercase text-aims-body/60">
                  {b.tag}
                </span>
                <span className="hidden md:block text-[12px] text-aims-body/70 italic">
                  {b.status}
                </span>
                <ArrowRight className="h-4 w-4 text-aims-copper opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          CLOSING CTA — full-bleed image
          ============================================ */}
      <section className="relative bg-aims-graphite overflow-hidden" aria-labelledby="cta-title">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src={IMAGES.industries.infrastructure}
            alt="Aerial view of large infrastructure construction project"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-aims-graphite via-aims-graphite/85 to-aims-graphite/60"
            aria-hidden="true"
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="inline-block h-px w-8 bg-aims-copper" />
              <span className="text-[11px] font-medium tracking-[0.25em] uppercase text-aims-copper">
                Need the right equipment or service support?
              </span>
            </div>
            <h2
              className="text-[32px] md:text-[44px] lg:text-[56px] font-medium leading-[1.05] tracking-tight text-white"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
              id="cta-title"
            >
              Connect with our team — and let us help you find the right solution.
            </h2>
            <p className="mt-6 text-[15px] md:text-[17px] leading-[1.65] text-white/75 max-w-2xl">
              Looking for construction equipment, machinery, spare parts, lubricants, tyres, or
              electric mobility solutions? Our team is ready to understand your requirement and help
              you identify a suitable solution.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <CTAButton to={{ name: "contact" }} variant="primary">
                Enquire Now
              </CTAButton>
              <Link
                to={{ name: "service-support" }}
                className="inline-flex items-center justify-center gap-2 border border-white/30 hover:bg-white/10 text-white text-[12.5px] font-semibold tracking-wide px-5 py-3 aims-chamfer-sm transition-colors uppercase"
              >
                Get Service Support
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
