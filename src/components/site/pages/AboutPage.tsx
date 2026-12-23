"use client";

import { PageHero, PageBody, SectionHeading, ChamferedDivider, CTAButton, ImageBlock } from "../primitives";
import { STATS, FOCUS_AREAS, ORG_VALUES } from "@/lib/site-data";
import { IMAGES } from "@/lib/images";
import { Target, Eye, TrendingUp, Users, Building2, CheckCircle2 } from "lucide-react";

export function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About AIMS Group"
        title="Built around practical solutions and dependable support."
        description="AIMS Group is a growing business group focused on equipment, machinery, service, spare parts, lubricants, tyres, and mobility solutions. Our operations are supported by a team of professionals who understand the importance of reliable products, responsive service, and long-term customer relationships."
        breadcrumbs={[
          { label: "Home", route: { name: "home" } },
          { label: "About Us" },
        ]}
      />

      <PageBody>
        {/* Hero image — full-bleed at top of body */}
        <div className="-mt-14 md:-mt-24 mb-16 md:mb-20">
          <ImageBlock
            src={IMAGES.about.team}
            alt="AIMS Group team of engineers and professionals on a construction site"
            ratio="21/9"
            overlay="dark"
            priority
          />
        </div>

        {/* Company Overview */}
        <section className="grid lg:grid-cols-[1.4fr_1fr] gap-12 items-start">
          <div>
            <SectionHeading
              eyebrow="Company Overview"
              title="A multi-brand authorized partner serving Gujarat and beyond."
              description="AIMS Group brings together multiple businesses and capabilities under a common commitment to customer service and business growth. We work with customers across different industries and applications, helping them select products and services that support their day-to-day operations."
            />
            <div className="mt-6 space-y-4 text-[14.5px] leading-relaxed text-aims-body">
              <p>
                Our business is driven by the belief that successful customer relationships are
                built through trust, transparency, product knowledge, and consistent service. The
                group has built its presence around serving customers with practical solutions and
                dependable support.
              </p>
              <p>
                From helping customers select the right equipment to providing servicing, genuine
                spare parts, lubrication solutions, tyres, and ongoing support, our approach is
                built around one simple objective: helping our customers keep their businesses
                moving.
              </p>
            </div>
          </div>

          <aside className="bg-white border border-[#DDD9D2] aims-chamfer-sm p-6 lg:p-7">
            <h3
              className="text-[13px] font-semibold tracking-[0.2em] uppercase text-aims-copper mb-5"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              Our Focus Areas
            </h3>
            <ul className="space-y-2.5">
              {FOCUS_AREAS.map((area) => (
                <li key={area} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 mt-0.5 text-aims-copper flex-shrink-0" />
                  <span className="text-[13.5px] text-aims-graphite">{area}</span>
                </li>
              ))}
            </ul>
          </aside>
        </section>

        <div className="mt-16 md:mt-20">
          <ChamferedDivider />
        </div>

        {/* Mission & Vision */}
        <section className="mt-16 md:mt-20 grid md:grid-cols-2 gap-6">
          <div className="bg-aims-graphite text-white p-8 md:p-10 aims-chamfer-sm aims-blueprint-grid">
            <div className="inline-flex h-11 w-11 items-center justify-center bg-aims-copper text-white aims-chamfer-sm mb-5">
              <Target className="h-5 w-5" />
            </div>
            <h3
              className="text-[11px] font-semibold tracking-[0.22em] uppercase text-aims-copper mb-3"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              Our Mission
            </h3>
            <p
              className="text-xl md:text-2xl font-semibold leading-snug text-white mb-4"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              Reliable products, professional service, practical solutions.
            </p>
            <p className="text-[14px] text-white/75 leading-relaxed">
              Our mission is to provide reliable products, professional service, and practical
              solutions that help our customers achieve greater productivity and operational
              efficiency. We strive to build long-term relationships by understanding customer
              requirements, delivering dependable support, and continuously improving the way we
              serve our customers.
            </p>
          </div>

          <div className="bg-white border border-[#DDD9D2] p-8 md:p-10 aims-chamfer-sm">
            <div className="inline-flex h-11 w-11 items-center justify-center bg-aims-graphite text-white aims-chamfer-sm mb-5">
              <Eye className="h-5 w-5" />
            </div>
            <h3
              className="text-[11px] font-semibold tracking-[0.22em] uppercase text-aims-copper mb-3"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              Our Vision
            </h3>
            <p
              className="text-xl md:text-2xl font-semibold leading-snug text-aims-graphite mb-4"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              A trusted, recognized name in equipment &amp; mobility.
            </p>
            <p className="text-[14px] text-aims-body leading-relaxed">
              Our vision is to become a trusted and recognized name in equipment, machinery,
              service, and mobility solutions by building a strong customer-focused organization
              with a reputation for reliability, professionalism, and long-term value. We aim to
              continuously expand our capabilities, strengthen our customer relationships, and grow
              responsibly alongside the industries we serve.
            </p>
          </div>
        </section>

        <div className="mt-16 md:mt-20">
          <ChamferedDivider />
        </div>

        {/* Organizational Values */}
        <section className="mt-16 md:mt-20">
          <SectionHeading
            eyebrow="Our Organizational Values"
            title="The principles that shape how we work."
            description="Strong relationships and consistent service are built on a foundation of shared values. These principles guide how we interact with customers, partners, and each other."
          />
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ORG_VALUES.map((value) => (
              <div
                key={value.title}
                className="bg-white border border-[#DDD9D2] p-6 aims-chamfer-sm hover:border-aims-copper transition-colors"
              >
                <h3
                  className="text-[15.5px] font-semibold text-aims-graphite mb-2"
                  style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                >
                  {value.title}
                </h3>
                <p className="text-[13px] text-aims-body leading-relaxed">{value.body}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-16 md:mt-20">
          <ChamferedDivider />
        </div>

        {/* Our Journey */}
        <section className="mt-16 md:mt-20 grid lg:grid-cols-[1fr_1.2fr] gap-12 items-start">
          <div>
            <SectionHeading
              eyebrow="Our Journey"
              title="Building presence through relationships and service."
              description="Over the years, our focus has remained consistent: understand the customer, provide the right solution, and remain available after the sale."
            />
            <div className="mt-6 p-5 bg-[#ECE9E3] border-l-2 border-aims-copper aims-chamfer-sm">
              <p className="text-[12.5px] text-aims-graphite leading-relaxed">
                <span className="font-semibold">Note:</span> Specific company history, founding
                year, milestones, and major expansion dates will be added once officially provided
                by the company.
              </p>
            </div>
          </div>
          <div className="space-y-5 text-[14.5px] leading-relaxed text-aims-body">
            <p>
              AIMS Group has been building its presence through a combination of industry
              relationships, customer trust, product knowledge, and service capabilities. Our
              journey has been shaped by listening to customers and responding to the operational
              realities of the industries we serve.
            </p>
            <p>
              With a growing team, expanding customer base, and presence across multiple locations,
              we continue to strengthen our capabilities and build the foundation for sustainable
              long-term growth. Every milestone so far has been the result of teamwork, commitment,
              customer relationships, and consistent performance.
            </p>
          </div>
        </section>

        <div className="mt-16 md:mt-20">
          <ChamferedDivider />
        </div>

        {/* Strength in Numbers */}
        <section className="mt-16 md:mt-20">
          <SectionHeading
            index={4}
            indexTotal={4}
            eyebrow="Our Strength in Numbers"
            title="A growing organization, built on trust."
            description="Our growing organization reflects the trust and relationships we have built with customers and partners across Gujarat."
          />
          <div className="mt-10 grid sm:grid-cols-3 gap-5">
            {STATS.map((stat) => {
              const Icon = [TrendingUp, Users, Building2][STATS.indexOf(stat)] ?? TrendingUp;
              return (
                <div
                  key={stat.label}
                  className="relative bg-aims-graphite text-white p-7 aims-chamfer-sm overflow-hidden"
                >
                  <div
                    aria-hidden="true"
                    className="absolute -top-12 -right-12 w-32 h-32 bg-aims-copper/20 blur-2xl rounded-full pointer-events-none"
                  />
                  <Icon className="h-5 w-5 text-aims-copper mb-4" />
                  <div
                    className="text-5xl md:text-6xl font-medium text-white leading-none mb-2 tabular-nums"
                    style={{
                      fontFamily: "var(--font-space-grotesk), sans-serif",
                      letterSpacing: "-0.04em",
                    }}
                  >
                    {stat.figure}
                  </div>
                  <div className="text-[13px] font-semibold text-white mb-1">{stat.label}</div>
                  <p className="text-[11.5px] text-white/60 leading-snug">{stat.body}</p>
                  {stat.pending && (
                    <div className="mt-3 inline-block text-[9.5px] font-medium tracking-wider uppercase text-white/40 border border-white/15 px-1.5 py-0.5">
                      Pending official confirmation
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <p className="mt-5 text-[12px] text-aims-body/80">
            These figures should be officially confirmed before being published on the website.
          </p>
        </section>

        <div className="mt-16 md:mt-20 flex flex-wrap justify-center gap-3">
          <CTAButton to={{ name: "why-aims" }} variant="primary">
            Why Choose AIMS
          </CTAButton>
          <CTAButton to={{ name: "company" }} variant="outline">
            Leadership &amp; Group Companies
          </CTAButton>
        </div>
      </PageBody>
    </>
  );
}
