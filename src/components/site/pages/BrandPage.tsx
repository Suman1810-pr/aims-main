"use client";

import { useState } from "react";
import { PageHero, PageBody, SectionHeading, ChamferedDivider, CTAButton } from "../primitives";
import { Link } from "../Link";
import { BRANDS, type Brand } from "@/lib/site-data";
import { IMAGES } from "@/lib/images";
import { EnquiryModal } from "../EnquiryModal";
import {
  Truck,
  Package,
  Droplet,
  CircleDot,
  Zap,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  Tag,
  Wrench,
  PackageCheck,
  Headset,
  CheckCircle2,
} from "lucide-react";

const BRAND_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "lt-construction-equipment": Truck,
  "komatsu-equipment": Truck,
  "propel-industries": Package,
  "exxonmobil-lubricants": Droplet,
  "ascenso-tyres": CircleDot,
  "propel-ev": Zap,
};

const BLOCK_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "Sales": Tag,
  "Service": Wrench,
  "Spare Parts": PackageCheck,
  "Service & Support": Headset,
};

interface BrandPageProps {
  brandKey: string;
}

export function BrandPage({ brandKey }: BrandPageProps) {
  const brand = BRANDS.find((b) => b.key === brandKey);
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  if (!brand) {
    return (
      <PageBody>
        <div className="text-center py-20">
          <h1 className="text-3xl font-semibold text-aims-graphite">Brand not found</h1>
          <p className="mt-3 text-aims-body">We couldn&apos;t find the brand you were looking for.</p>
          <div className="mt-6">
            <CTAButton to={{ name: "products" }} variant="primary">
              Back to Products
            </CTAButton>
          </div>
        </div>
      </PageBody>
    );
  }

  const Icon = BRAND_ICONS[brand.key] ?? Truck;
  const isEv = brand.accent === "teal";
  const brandHeroImg = IMAGES.brandHeroes[brand.key as keyof typeof IMAGES.brandHeroes];

  // Index for prev/next brand navigation
  const idx = BRANDS.findIndex((b) => b.key === brandKey);
  const prev = idx > 0 ? BRANDS[idx - 1] : null;
  const next = idx < BRANDS.length - 1 ? BRANDS[idx + 1] : null;

  return (
    <>
      {/* Custom brand hero — full-bleed image, asymmetric text */}
      <section
        className={`relative overflow-hidden ${isEv ? "bg-aims-graphite" : "bg-aims-graphite"}`}
        aria-labelledby="brand-hero-title"
      >
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src={brandHeroImg}
            alt={`${brand.name} — equipment, service, and solutions from AIMS Group`}
            className="h-full w-full object-cover"
          />
          <div
            className={`absolute inset-0 ${
              isEv
                ? "bg-gradient-to-r from-aims-graphite via-aims-graphite/85 to-aims-graphite/40"
                : "bg-gradient-to-r from-aims-graphite via-aims-graphite/85 to-aims-graphite/40"
            }`}
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 aims-blueprint-grid opacity-50"
            aria-hidden="true"
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 md:pt-20 pb-12 md:pb-20">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-[12px]">
              <li className="flex items-center gap-1.5">
                <Link to={{ name: "home" }} className="text-white/60 hover:text-white">
                  Home
                </Link>
                <ChevronRight className="h-3 w-3 text-white/40" />
              </li>
              <li className="flex items-center gap-1.5">
                <Link to={{ name: "products" }} className="text-white/60 hover:text-white">
                  Products
                </Link>
                <ChevronRight className="h-3 w-3 text-white/40" />
              </li>
              <li>
                <span className="text-white font-medium" aria-current="page">
                  {brand.name}
                </span>
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-5">
              <Icon
                className={`h-4 w-4 ${isEv ? "text-aims-teal" : "text-aims-copper"}`}
              />
              <span className="text-[11px] font-medium tracking-[0.25em] uppercase text-white/70">
                {isEv ? "Electric Mobility" : "Products & Brands"}
              </span>
              {isEv && (
                <span className="inline-flex items-center gap-1 bg-aims-teal text-white text-[9px] font-bold uppercase tracking-wider px-2 py-1 rounded-sm">
                  <Zap className="h-2.5 w-2.5" />
                  EV
                </span>
              )}
            </div>
            <h1
              id="brand-hero-title"
              className="text-[36px] sm:text-5xl lg:text-[64px] font-medium leading-[1.04] tracking-tight text-white"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              {brand.name}
            </h1>
            <p
              className={`mt-5 text-[14px] md:text-[16px] font-medium ${
                isEv ? "text-aims-teal" : "text-aims-copper"
              }`}
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              {brand.tagline}
            </p>
            <p className="mt-4 text-[15px] md:text-[17px] leading-[1.65] text-white/80 max-w-2xl">
              {brand.description}
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {brand.blocks.map((block) => (
                <span
                  key={block.heading}
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-white/80 border border-white/20 px-2.5 py-1 rounded-sm"
                >
                  <CheckCircle2
                    className={`h-3 w-3 ${isEv ? "text-aims-teal" : "text-aims-copper"}`}
                  />
                  {block.heading}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PageBody>
        {/* Brand intro + Enquiry CTA */}
        <section className="grid lg:grid-cols-[1.5fr_1fr] gap-8 items-start">
          <div>
            <SectionHeading
              eyebrow="Overview"
              title={`Solutions for ${brand.name}.`}
              description={brand.description}
            />
            <div className="mt-6 space-y-4 text-[14.5px] leading-relaxed text-aims-body">
              <p>
                At AIMS Group, our approach to {brand.name} is built around the customer&apos;s
                operational reality — understanding the application, operating environment, and
                business objectives before recommending a solution. We work closely with customers
                to ensure that the equipment, product, or service recommended aligns with their
                day-to-day operations and long-term goals.
              </p>
              <p>
                Our support extends across the {brand.blocks.length === 1 ? "sales" : "sales, service, and spare-parts"}{" "}
                lifecycle, helping customers maintain performance, reduce unnecessary downtime, and
                achieve dependable value throughout the operating life of their equipment or
                product.
              </p>
            </div>
          </div>

          <aside className="bg-white border border-[#DDD9D2] p-6 aims-chamfer-sm">
            <h3
              className="text-[12.5px] font-semibold tracking-[0.2em] uppercase text-aims-copper mb-3"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              Enquire about {brand.shortName}
            </h3>
            <p className="text-[13px] text-aims-body leading-relaxed mb-5">
              Talk to our team about your requirement. We&apos;ll help you identify a suitable
              {brand.shortName === "PROPEL EV" ? " electric mobility " : " "}solution for your
              application.
            </p>
            <button
              type="button"
              onClick={() => setEnquiryOpen(true)}
              className={`w-full inline-flex items-center justify-center gap-2 text-[13px] font-semibold px-5 py-3 aims-chamfer-sm transition-colors text-white ${
                isEv ? "bg-aims-teal hover:bg-aims-teal/90" : "bg-aims-copper hover:bg-aims-copper-dark"
              }`}
            >
              Enquire about {brand.shortName}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </aside>
        </section>

        <div className="mt-16 md:mt-20">
          <ChamferedDivider />
        </div>

        {/* Blocks: Sales / Service / Spare Parts */}
        <section className="mt-16 md:mt-20">
          <SectionHeading
            eyebrow="What We Offer"
            title={`${brand.blocks.length === 1 ? "Sales & guidance" : "Sales · Service · Spare Parts"} for ${brand.name}.`}
            description="Each block below represents how we support customers at that stage of the product or equipment lifecycle."
          />

          <div className="mt-12 space-y-5">
            {brand.blocks.map((block, i) => {
              const BlockIcon = BLOCK_ICONS[block.heading] ?? Tag;
              return (
                <div
                  key={block.heading}
                  className="group relative bg-white border border-[#DDD9D2] hover:border-aims-copper p-7 md:p-10 aims-chamfer-sm transition-colors"
                >
                  <div className="grid md:grid-cols-[auto_1fr_auto] gap-6 md:gap-8 items-start">
                    <div className="flex md:flex-col items-center md:items-start gap-4 md:gap-3">
                      <span
                        className={`inline-flex h-12 w-12 items-center justify-center aims-chamfer-sm ${
                          isEv
                            ? "bg-aims-teal/10 text-aims-teal"
                            : "bg-aims-graphite/5 text-aims-graphite group-hover:bg-aims-copper group-hover:text-white"
                        } transition-colors`}
                      >
                        <BlockIcon className="h-5 w-5" />
                      </span>
                      <span
                        className="text-[11px] font-semibold tracking-[0.2em] uppercase text-aims-copper"
                        style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                      >
                        Block 0{i + 1}
                      </span>
                    </div>
                    <div>
                      <h3
                        className="text-[20px] md:text-[22px] font-semibold text-aims-graphite mb-3"
                        style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                      >
                        {block.heading}
                      </h3>
                      <p className="text-[14px] md:text-[14.5px] text-aims-body leading-relaxed">
                        {block.body}
                      </p>
                    </div>
                    <div className="hidden md:block">
                      <button
                        type="button"
                        onClick={() => setEnquiryOpen(true)}
                        className="inline-flex items-center gap-1 text-[12px] font-semibold text-aims-copper hover:text-aims-copper-dark whitespace-nowrap"
                      >
                        Enquire
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <div className="mt-16 md:mt-20">
          <ChamferedDivider />
        </div>

        {/* Other brands */}
        <section className="mt-16 md:mt-20">
          <SectionHeading
            eyebrow="More from AIMS Group"
            title="Explore our other brands."
          />
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {BRANDS.filter((b) => b.key !== brandKey).slice(0, 3).map((other) => {
              const OtherIcon = BRAND_ICONS[other.key] ?? Truck;
              const otherEv = other.accent === "teal";
              return (
                <Link
                  key={other.key}
                  to={{ name: "brand", brandKey: other.key }}
                  className="group bg-white border border-[#DDD9D2] hover:border-aims-copper p-6 aims-chamfer-sm transition-colors"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center aims-chamfer-sm ${
                        otherEv ? "bg-aims-teal/10 text-aims-teal" : "bg-aims-graphite/5 text-aims-graphite"
                      } group-hover:bg-aims-copper group-hover:text-white transition-colors`}
                    >
                      <OtherIcon className="h-4 w-4" />
                    </span>
                    <h3
                      className="text-[15.5px] font-semibold text-aims-graphite"
                      style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                    >
                      {other.name}
                    </h3>
                  </div>
                  <p className="text-[12.5px] text-aims-body leading-relaxed line-clamp-2">
                    {other.description}
                  </p>
                  <div
                    className={`mt-3 inline-flex items-center gap-1 text-[11.5px] font-semibold ${
                      otherEv ? "text-aims-teal" : "text-aims-copper"
                    }`}
                  >
                    View page
                    <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Prev / Next */}
          <div className="mt-10 flex items-center justify-between border-t border-[#ECE9E3] pt-6">
            {prev ? (
              <Link
                to={{ name: "brand", brandKey: prev.key }}
                className="group flex items-center gap-2 text-[12.5px] font-semibold text-aims-graphite hover:text-aims-copper"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <div className="text-left">
                  <div className="text-[10px] uppercase tracking-wider text-aims-body">Previous</div>
                  <div>{prev.name}</div>
                </div>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link
                to={{ name: "brand", brandKey: next.key }}
                className="group flex items-center gap-2 text-[12.5px] font-semibold text-aims-graphite hover:text-aims-copper"
              >
                <div className="text-right">
                  <div className="text-[10px] uppercase tracking-wider text-aims-body">Next</div>
                  <div>{next.name}</div>
                </div>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            ) : (
              <span />
            )}
          </div>
        </section>

        <EnquiryModal
          open={enquiryOpen}
          onClose={() => setEnquiryOpen(false)}
          prefillTopic={brand.name}
          title={`Enquire about ${brand.name}`}
        />
      </PageBody>
    </>
  );
}
