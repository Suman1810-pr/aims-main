"use client";

import { PageHero, PageBody, SectionHeading, CTAButton, ChamferedDivider } from "../primitives";
import { Link } from "../Link";
import { BRANDS } from "@/lib/site-data";
import { IMAGES } from "@/lib/images";
import {
  Truck,
  Package,
  Droplet,
  CircleDot,
  Zap,
  ArrowRight,
  Wrench,
  ShieldCheck,
  Headset,
} from "lucide-react";

const BRAND_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "lt-construction-equipment": Truck,
  "komatsu-equipment": Truck,
  "propel-industries": Package,
  "exxonmobil-lubricants": Droplet,
  "ascenso-tyres": CircleDot,
  "propel-ev": Zap,
};

export function ProductsHubPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Products & Brands"
        title="A multi-brand portfolio covering the full equipment lifecycle."
        description="Our portfolio brings together some of the most recognized names in the industry — including L&T Construction Equipment, Komatsu Equipment, Propel Industries, ExxonMobil Lubricants, ASCENSO Tyres, and PROPEL EV. From equipment sales to ongoing service and genuine spare parts, we cover every stage of the customer journey."
        breadcrumbs={[
          { label: "Home", route: { name: "home" } },
          { label: "Products" },
        ]}
      />

      <PageBody>
        <section>
          <SectionHeading
            eyebrow="Brands We Represent"
            title="Six categories. One trusted partner."
            description="Each brand page includes details on Sales, Service, and Spare Parts (or Service & Support for lubricants, and Sales for PROPEL EV) — reflecting how we support customers across the complete equipment lifecycle."
          />

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {BRANDS.map((brand) => {
              const Icon = BRAND_ICONS[brand.key] ?? Truck;
              const isEv = brand.accent === "teal";
              const blockCount = brand.blocks.length;
              const img = IMAGES.brands[brand.key as keyof typeof IMAGES.brands];
              return (
                <Link
                  key={brand.key}
                  to={{ name: "brand", brandKey: brand.key }}
                  className={`group relative bg-white border border-[#DDD9D2] hover:border-aims-copper overflow-hidden aims-chamfer-sm transition-all hover:-translate-y-0.5 flex flex-col ${
                    isEv ? "ring-1 ring-aims-teal/20" : ""
                  }`}
                >
                  {/* Image */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#ECE9E3]">
                    <img
                      src={img}
                      alt={`${brand.name} — equipment and solutions from AIMS Group`}
                      loading="eager"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-aims-graphite/85 via-aims-graphite/30 to-transparent"
                      aria-hidden="true"
                    />
                    {isEv && (
                      <span className="absolute top-3 right-3 inline-flex items-center gap-1 bg-aims-teal text-white text-[9px] font-bold uppercase tracking-wider px-2 py-1 rounded-sm">
                        <Zap className="h-2.5 w-2.5" />
                        EV
                      </span>
                    )}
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

                  <div className="p-6 flex-1 flex flex-col">
                    <h3
                      className="text-[16px] md:text-[17px] font-medium text-aims-graphite leading-tight mb-2"
                      style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                    >
                      {brand.name}
                    </h3>
                    <p className="text-[12px] font-medium text-aims-copper mb-3">
                      {brand.tagline}
                    </p>
                    <p className="text-[12.5px] text-aims-body leading-relaxed flex-1 line-clamp-3">
                      {brand.description}
                    </p>

                    {/* Service tags */}
                    <div className="mt-5 pt-4 border-t border-[#ECE9E3] flex flex-wrap gap-1.5">
                      {brand.blocks.map((block) => (
                        <span
                          key={block.heading}
                          className="text-[9.5px] font-semibold uppercase tracking-wider text-aims-body bg-[#ECE9E3] px-2 py-1 rounded-sm"
                        >
                          {block.heading}
                        </span>
                      ))}
                      {blockCount < 3 && (
                        <span className="text-[9.5px] font-semibold uppercase tracking-wider text-aims-body/50 px-2 py-1">
                          {3 - blockCount} more
                        </span>
                      )}
                    </div>

                    <div
                      className={`mt-4 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide ${
                        isEv ? "text-aims-teal" : "text-aims-copper"
                      }`}
                    >
                      View brand page
                      <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <div className="mt-16 md:mt-20">
          <ChamferedDivider />
        </div>

        {/* Lifecycle support band */}
        <section className="mt-16 md:mt-20">
          <SectionHeading
            eyebrow="Complete Lifecycle Support"
            title="Sales. Service. Spare Parts. — All under one roof."
            description="From the moment a customer considers a purchase to years of operation, our support continues. Choosing the right equipment is only the beginning of a long-term relationship."
            align="center"
          />
          <div className="mt-12 grid md:grid-cols-3 gap-5 max-w-4xl mx-auto">
            {[
              {
                icon: ShieldCheck,
                title: "Sales",
                body: "Our sales team helps customers identify suitable equipment based on operational requirements, project needs, application, and business objectives.",
              },
              {
                icon: Wrench,
                title: "Service",
                body: "Reliable equipment performance depends on timely and professional service — focused on minimizing downtime and achieving dependable operational performance.",
              },
              {
                icon: Headset,
                title: "Spare Parts & Support",
                body: "Genuine and appropriate spare parts play an important role in maintaining equipment performance and reliability throughout its operating life.",
              },
            ].map((pillar) => (
              <div
                key={pillar.title}
                className="bg-white border border-[#DDD9D2] p-7 aims-chamfer-sm text-center"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center bg-aims-copper/10 text-aims-copper aims-chamfer-sm mx-auto mb-4">
                  <pillar.icon className="h-5 w-5" />
                </span>
                <h3
                  className="text-[16px] font-semibold text-aims-graphite mb-2"
                  style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                >
                  {pillar.title}
                </h3>
                <p className="text-[12.5px] text-aims-body leading-relaxed">{pillar.body}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-16 md:mt-20 text-center">
          <CTAButton to={{ name: "contact" }} variant="primary">
            Request a Quote
          </CTAButton>
        </div>
      </PageBody>
    </>
  );
}
