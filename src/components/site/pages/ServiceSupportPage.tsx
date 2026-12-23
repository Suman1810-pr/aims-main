"use client";

import { PageHero, PageBody, SectionHeading, ChamferedDivider, CTAButton, ImageBlock } from "../primitives";
import { Link } from "../Link";
import { SERVICE_BULLETS, EQUIPMENT_REQUIREMENTS } from "@/lib/site-data";
import { IMAGES } from "@/lib/images";
import {
  Wrench,
  PackageCheck,
  Headset,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
} from "lucide-react";

export function ServiceSupportPage() {
  return (
    <>
      <PageHero
        eyebrow="Service & Spare Parts Support"
        title="Purchasing equipment is the beginning of a long-term relationship — not the end."
        description="Our service support is focused on helping customers maintain their equipment and reduce operational interruptions. From preventive maintenance to spare-parts support, we work to keep your operations moving."
        breadcrumbs={[
          { label: "Home", route: { name: "home" } },
          { label: "Service & Spare Parts Support" },
        ]}
      />

      <PageBody>
        {/* Hero image strip */}
        <div className="-mt-14 md:-mt-24 mb-16 md:mb-20">
          <ImageBlock
            src={IMAGES.service.primary}
            alt="AIMS Group technician servicing heavy equipment on site"
            ratio="21/9"
            overlay="dark"
            priority
          />
        </div>

        {/* Service & After-Sales Support */}
        <section>
          <SectionHeading
            eyebrow="Service & After-Sales Support"
            title="Dependable equipment performance, supported end to end."
            description="We believe that purchasing equipment is the beginning of a long-term relationship — not the end. Our service support is focused on helping customers maintain their equipment and reduce operational interruptions. Our objective is to help customers maintain their equipment and get dependable value throughout its operating life."
          />

          <div className="mt-10 grid lg:grid-cols-[1fr_1.2fr] gap-8 items-start">
            <div className="bg-white border border-[#DDD9D2] p-7 aims-chamfer-sm">
              <span className="inline-flex h-11 w-11 items-center justify-center bg-aims-copper/10 text-aims-copper aims-chamfer-sm mb-5">
                <Headset className="h-5 w-5" />
              </span>
              <h3
                className="text-[16px] font-semibold text-aims-graphite mb-4"
                style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
              >
                Our service approach includes:
              </h3>
              <ul className="space-y-3">
                {SERVICE_BULLETS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 text-aims-copper flex-shrink-0" />
                    <span className="text-[13.5px] text-aims-graphite">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-5">
              <div className="bg-aims-graphite text-white p-7 aims-chamfer-sm aims-blueprint-grid">
                <ShieldCheck className="h-6 w-6 text-aims-copper mb-4" />
                <h3
                  className="text-[16px] font-semibold text-white mb-2"
                  style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                >
                  Reducing avoidable operational interruptions
                </h3>
                <p className="text-[13px] text-white/75 leading-relaxed">
                  Our service team works to understand equipment requirements and provide responsive
                  support for maintenance and service needs. Proper service and maintenance are
                  essential for continuous equipment performance — and for protecting the
                  investment customers make in their machinery.
                </p>
              </div>

              <div className="bg-white border border-[#DDD9D2] p-7 aims-chamfer-sm">
                <Wrench className="h-6 w-6 text-aims-copper mb-4" />
                <h3
                  className="text-[16px] font-semibold text-aims-graphite mb-2"
                  style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                >
                  Across every brand we represent
                </h3>
                <p className="text-[13px] text-aims-body leading-relaxed">
                  Our service support covers L&amp;T Construction Equipment, Komatsu Equipment,
                  Propel Industries, ExxonMobil Lubricants, ASCENSO Tyres, and PROPEL EV. Whether
                  it&apos;s routine maintenance or a replacement requirement, our team is available
                  to assist customers with their service needs.
                </p>
                <div className="mt-4">
                  <Link
                    to={{ name: "products" }}
                    className="inline-flex items-center gap-1 text-[12px] font-semibold text-aims-copper hover:text-aims-copper-dark"
                  >
                    Browse supported brands
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-16 md:mt-20">
          <ChamferedDivider />
        </div>

        {/* Spare Parts Support */}
        <section className="mt-16 md:mt-20">
          <SectionHeading
            eyebrow="Spare Parts Support"
            title="The right parts, available when you need them."
            description="The availability of suitable spare parts is essential for maintaining equipment uptime. AIMS Group supports customers with spare-parts requirements across the brands and equipment categories we represent. We focus on helping customers identify the required parts and obtain appropriate support as efficiently as possible."
          />

          <div className="mt-10 grid md:grid-cols-3 gap-5">
            {[
              {
                icon: PackageCheck,
                title: "Genuine parts support",
                body: "Whether it is routine maintenance or a replacement requirement, our team is available to assist customers with their spare-parts needs across the brands we represent.",
              },
              {
                icon: ClipboardList,
                title: "Identify the right parts",
                body: "We help customers identify the required parts and obtain appropriate support as efficiently as possible — minimizing delays and unnecessary downtime.",
              },
              {
                icon: Headset,
                title: "Across our portfolio",
                body: "From L&T and Komatsu construction equipment to Propel crushing and screening, ExxonMobil lubricants, ASCENSO tyres, and PROPEL EV — spare-parts support spans every brand.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="bg-white border border-[#DDD9D2] hover:border-aims-copper p-6 aims-chamfer-sm transition-colors"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center bg-aims-graphite/5 text-aims-graphite aims-chamfer-sm mb-4">
                  <card.icon className="h-5 w-5" />
                </span>
                <h3
                  className="text-[15.5px] font-semibold text-aims-graphite mb-2"
                  style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                >
                  {card.title}
                </h3>
                <p className="text-[13px] text-aims-body leading-relaxed">{card.body}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-16 md:mt-20">
          <ChamferedDivider />
        </div>

        {/* Equipment solutions — what we evaluate */}
        <section className="mt-16 md:mt-20">
          <SectionHeading
            eyebrow="Equipment Solutions"
            title="How we help customers choose the right equipment."
            description="Choosing the right equipment can have a direct impact on productivity, operating costs, project timelines, and overall business performance. Our team works with customers to understand:"
          />

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {EQUIPMENT_REQUIREMENTS.map((req, i) => (
              <div
                key={req}
                className="bg-[#ECE9E3] border border-[#DDD9D2] p-5 aims-chamfer-sm flex items-start gap-3"
              >
                <span
                  className="flex-shrink-0 inline-flex h-7 w-7 items-center justify-center bg-aims-copper text-white text-[11px] font-semibold aims-chamfer-sm"
                  style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[13px] text-aims-graphite font-medium leading-snug">
                  {req}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[14px] text-aims-body leading-relaxed max-w-3xl">
            Based on these requirements, we help customers explore suitable equipment solutions
            from our portfolio — covering construction equipment, heavy equipment, crushing and
            screening, lubricants, tyres, and electric mobility.
          </p>
        </section>

        <div className="mt-16 md:mt-20 text-center">
          <CTAButton to={{ name: "contact" }} variant="primary">
            Request Service Support
          </CTAButton>
        </div>
      </PageBody>
    </>
  );
}
