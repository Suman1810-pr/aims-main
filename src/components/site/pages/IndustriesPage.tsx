"use client";

import { PageHero, PageBody, SectionHeading, ChamferedDivider, CTAButton } from "../primitives";
import { INDUSTRIES } from "@/lib/site-data";
import { IMAGES } from "@/lib/images";
import {
  HardHat,
  Building2,
  Mountain,
  Package,
  Forklift,
  Truck,
  Factory,
  Users,
  Wrench,
  Zap,
  ArrowRight,
} from "lucide-react";
import { Link } from "../Link";

const INDUSTRY_ICONS: React.ComponentType<{ className?: string }>[] = [
  HardHat,        // Construction
  Building2,      // Infrastructure
  Mountain,       // Mining and quarrying
  Package,        // Crushing and screening
  Forklift,       // Material handling
  Truck,          // Heavy equipment operations
  Factory,        // Industrial applications
  Users,          // Commercial and fleet operations
  Wrench,         // Equipment maintenance
  Zap,            // Electric mobility
];

// Featured industries with images (top 4)
const FEATURED_INDUSTRIES = [
  { name: "Construction", image: IMAGES.industries.construction, body: "Heavy equipment, machinery, and after-sales support for construction projects — from infrastructure builds to commercial development sites." },
  { name: "Infrastructure", image: IMAGES.industries.infrastructure, body: "Equipment and service solutions for infrastructure projects including roads, bridges, utilities, and large-scale civil works." },
  { name: "Mining and quarrying", image: IMAGES.industries.mining, body: "Rugged equipment, lubricants, and tyres built for the demanding conditions of mining and quarrying operations." },
  { name: "Crushing and screening", image: IMAGES.industries.crushing, body: "Propel Industries crushing and screening solutions — supported by service, spare parts, and operational guidance." },
];

export function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries & Applications"
        title="Built for equipment-intensive and industrial operations."
        description="Our products and solutions are designed to support customers across a range of equipment-intensive and industrial applications — from construction and infrastructure to mining, material handling, fleet operations, and electric mobility."
        breadcrumbs={[
          { label: "Home", route: { name: "home" } },
          { label: "Industries & Applications" },
        ]}
      />

      <PageBody>
        {/* Featured industries — image grid */}
        <section>
          <SectionHeading
            index={1}
            indexTotal={2}
            eyebrow="Featured Industries"
            title="Where AIMS Group equipment and solutions are at work."
            description="From construction and infrastructure to mining and crushing — our portfolio supports customers across the most equipment-intensive industries in the region."
          />

          <div className="mt-12 grid sm:grid-cols-2 gap-5">
            {FEATURED_INDUSTRIES.map((ind, i) => (
              <article
                key={ind.name}
                className="group relative overflow-hidden aims-chamfer-sm bg-aims-graphite"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={ind.image}
                    alt={`${ind.name} — supported by AIMS Group's equipment and solutions`}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-aims-graphite via-aims-graphite/40 to-transparent"
                    aria-hidden="true"
                  />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-3 mb-2">
                    <span
                      className="text-[11px] font-semibold tabular-nums tracking-[0.15em] text-aims-copper"
                      style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                    >
                      0{i + 1} / 04
                    </span>
                    <span className="inline-block h-px w-4 bg-aims-copper/60" aria-hidden="true" />
                  </div>
                  <h3
                    className="text-[20px] md:text-[22px] font-medium text-white leading-tight mb-2"
                    style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                  >
                    {ind.name}
                  </h3>
                  <p className="text-[12.5px] text-white/75 leading-relaxed line-clamp-2">
                    {ind.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="mt-16 md:mt-20">
          <ChamferedDivider />
        </div>

        {/* All industries — text grid */}
        <section className="mt-16 md:mt-20">
          <SectionHeading
            index={2}
            indexTotal={2}
            eyebrow="All Industries & Applications"
            title="Multi-industry expertise, locally delivered."
            description="Our portfolio can support requirements across the industries listed below. Specific industry and application descriptions can be expanded based on the company's actual customer segments and project portfolio."
          />

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {INDUSTRIES.map((industry, i) => {
              const Icon = INDUSTRY_ICONS[i] ?? HardHat;
              return (
                <div
                  key={industry}
                  className="group relative bg-white border border-[#DDD9D2] hover:border-aims-copper p-7 aims-chamfer-sm transition-all hover:-translate-y-0.5"
                >
                  <div className="flex items-start justify-between mb-5">
                    <span className="inline-flex h-12 w-12 items-center justify-center bg-aims-graphite/5 text-aims-graphite group-hover:bg-aims-copper group-hover:text-white aims-chamfer-sm transition-colors">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span
                      className="text-[36px] font-medium text-aims-copper/15 leading-none tabular-nums"
                      style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3
                    className="text-[17px] font-semibold text-aims-graphite leading-tight mb-2"
                    style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                  >
                    {industry}
                  </h3>
                  <p className="text-[13px] text-aims-body leading-relaxed line-clamp-3">
                    {industryDescriptions[industry] ??
                      "Our portfolio supports customers across this industry with equipment, service, spare parts, and ongoing operational support."}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <div className="mt-16 md:mt-20">
          <ChamferedDivider />
        </div>

        {/* Application support band */}
        <section className="mt-16 md:mt-20">
          <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 items-start">
            <div>
              <SectionHeading
                eyebrow="Application-Focused Support"
                title="We start by understanding how you actually operate."
                description="Every customer's environment is different. Before recommending any product or solution, we work to understand the application, operating environment, equipment needs, and business objectives — so the recommendation fits the reality of the operation."
              />
              <div className="mt-6 space-y-4 text-[14.5px] leading-relaxed text-aims-body">
                <p>
                  Our team helps customers understand their equipment requirements and identify
                  suitable solutions for their projects and operations. We focus on providing
                  practical solutions based on application, capacity, operational requirements, and
                  customer expectations.
                </p>
                <p>
                  From there, support continues through the equipment lifecycle — covering service,
                  spare parts, lubrication, tyres, and ongoing after-sales assistance across every
                  brand we represent.
                </p>
              </div>
              <div className="mt-6">
                <CTAButton to={{ name: "contact" }} variant="primary">
                  Discuss Your Application
                </CTAButton>
              </div>
            </div>

            <aside className="bg-aims-graphite text-white p-7 aims-chamfer-sm aims-blueprint-grid">
              <h3
                className="text-[12px] font-semibold tracking-[0.22em] uppercase text-aims-copper mb-5"
                style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
              >
                Brands supporting these industries
              </h3>
              <ul className="space-y-3">
                {[
                  "L&T Construction Equipment",
                  "Komatsu Equipment",
                  "Propel Industries",
                  "ExxonMobil Lubricants",
                  "ASCENSO Tyres",
                  "PROPEL EV",
                ].map((brand) => (
                  <li key={brand}>
                    <Link
                      to={{ name: "products" }}
                      className="flex items-center gap-2 text-[13.5px] text-white/80 hover:text-aims-copper transition-colors group"
                    >
                      <span className="inline-block h-1 w-3 bg-aims-copper" />
                      {brand}
                      <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>
      </PageBody>
    </>
  );
}

const industryDescriptions: Record<string, string> = {
  Construction:
    "Heavy equipment, machinery, and after-sales support for construction projects — from infrastructure builds to commercial development sites.",
  Infrastructure:
    "Equipment and service solutions for infrastructure projects including roads, bridges, utilities, and large-scale civil works.",
  "Mining and quarrying":
    "Rugged equipment, lubricants, and tyres built for the demanding conditions of mining and quarrying operations.",
  "Crushing and screening":
    "Propel Industries crushing and screening solutions — supported by service, spare parts, and operational guidance.",
  "Material handling":
    "Equipment and tyres for material handling operations across industrial, port, and warehousing applications.",
  "Heavy equipment operations":
    "Sales, service, and spare-parts support for heavy equipment fleets operating across demanding job sites.",
  "Industrial applications":
    "Lubricants, tyres, and equipment solutions for industrial applications and continuous operations.",
  "Commercial and fleet operations":
    "Fleet-grade equipment, tyres, lubricants, and ongoing service support for commercial operators.",
  "Equipment maintenance":
    "Service, spare parts, and lubrication support to maintain equipment performance and uptime.",
  "Electric mobility":
    "PROPEL EV electric mobility solutions for cleaner, more sustainable transportation — a step toward the future of mobility.",
};
