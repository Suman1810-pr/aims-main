"use client";

import { PageHero, PageBody, SectionHeading, ChamferedDivider, CTAButton } from "../primitives";
import { DIRECTORS, MANAGEMENT_TEAM, GROUP_COMPANIES } from "@/lib/site-data";
import { Building2, ArrowRight } from "lucide-react";
import { Link } from "../Link";

export function CompanyPage() {
  return (
    <>
      <PageHero
        eyebrow="Leadership & Group Companies"
        title="An experienced team driving customer-focused growth."
        description="AIMS Group is supported by an experienced leadership and management team focused on business growth, customer relationships, operational excellence, and organizational development. Our group companies work collectively to strengthen capabilities and serve customers across multiple industries."
        breadcrumbs={[
          { label: "Home", route: { name: "home" } },
          { label: "Leadership & Group Companies" },
        ]}
      />

      <PageBody>
        {/* Directors */}
        <section>
          <SectionHeading
            eyebrow="Board of Directors"
            title="Direction, vision, and accountability."
            description="Our directors guide the group's strategic direction, ensuring we stay aligned with our commitment to customers, employees, and the industries we serve."
          />
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {DIRECTORS.map((director) => (
              <div
                key={director.name}
                className="group bg-white border border-[#DDD9D2] hover:border-aims-copper p-6 aims-chamfer-sm transition-colors"
              >
                <div className="flex items-center gap-4">
                  {/* Avatar placeholder — initial monogram */}
                  <div className="flex-shrink-0 inline-flex h-14 w-14 items-center justify-center bg-aims-graphite text-white aims-chamfer-sm">
                    <span
                      className="text-[18px] font-semibold"
                      style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                    >
                      {director.name
                        .split(" ")
                        .map((n) => n[0])
                        .slice(0, 2)
                        .join("")}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <h3
                      className="text-[16px] font-semibold text-aims-graphite leading-tight"
                      style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                    >
                      {director.name}
                    </h3>
                    <p className="text-[12px] text-aims-copper font-medium tracking-wide uppercase mt-1">
                      {director.title}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-16 md:mt-20">
          <ChamferedDivider />
        </div>

        {/* Management Team */}
        <section className="mt-16 md:mt-20">
          <SectionHeading
            eyebrow="Management Team"
            title="Operational leadership across functions."
            description="Our management team works collectively to strengthen the organization's capabilities, develop our people, improve customer service, and support sustainable business growth."
          />
          <div className="mt-10 grid sm:grid-cols-2 gap-5 max-w-3xl">
            {MANAGEMENT_TEAM.map((member) => (
              <div
                key={member.name}
                className="bg-white border border-[#DDD9D2] p-6 aims-chamfer-sm"
              >
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0 inline-flex h-14 w-14 items-center justify-center bg-aims-copper text-white aims-chamfer-sm">
                    <span
                      className="text-[18px] font-semibold"
                      style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                    >
                      {member.name
                        .split(" ")
                        .map((n) => n[0])
                        .slice(0, 2)
                        .join("")}
                    </span>
                  </div>
                  <div>
                    <h3
                      className="text-[16px] font-semibold text-aims-graphite leading-tight"
                      style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                    >
                      {member.name}
                    </h3>
                    <p className="text-[12px] text-aims-copper font-medium tracking-wide uppercase mt-1">
                      {member.title}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-16 md:mt-20">
          <ChamferedDivider />
        </div>

        {/* Group Companies */}
        <section className="mt-16 md:mt-20">
          <SectionHeading
            eyebrow="AIMS Group of Companies"
            title="Multiple businesses, one shared commitment."
            description="AIMS Group comprises multiple businesses working across different areas of the equipment, infrastructure, and solutions ecosystem. Together, the group companies enable AIMS to serve customers across a broader range of products, services, and applications."
          />

          <div className="mt-10 grid md:grid-cols-3 gap-5">
            {GROUP_COMPANIES.map((company, i) => (
              <div
                key={company.name}
                className="group relative bg-white border border-[#DDD9D2] hover:border-aims-copper p-7 aims-chamfer-sm transition-colors flex flex-col"
              >
                <div className="flex items-start justify-between mb-5">
                  <span className="inline-flex h-11 w-11 items-center justify-center bg-aims-graphite text-white aims-chamfer-sm">
                    <Building2 className="h-5 w-5" />
                  </span>
                  <span
                    className="text-[42px] font-semibold text-aims-copper/15 leading-none"
                    style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                  >
                    0{i + 1}
                  </span>
                </div>
                <h3
                  className="text-[15.5px] font-semibold text-aims-graphite leading-snug mb-3"
                  style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                >
                  {company.name}
                </h3>
                <p className="text-[13px] text-aims-body leading-relaxed flex-1">
                  {company.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 p-5 bg-[#ECE9E3] border-l-2 border-aims-copper aims-chamfer-sm max-w-3xl">
            <p className="text-[13px] text-aims-graphite leading-relaxed">
              <span className="font-semibold">AIMS Group / Infra Solutions:</span> The AIMS Group
              brings together its businesses and capabilities with a shared focus on customer
              service, dependable solutions, and long-term business relationships. Together, the
              group companies enable AIMS to serve customers across a broader range of products,
              services, and applications.
            </p>
          </div>
        </section>

        <div className="mt-16 md:mt-20">
          <ChamferedDivider />
        </div>

        {/* CTA */}
        <section className="mt-16 md:mt-20 text-center">
          <h2
            className="text-2xl md:text-3xl font-semibold text-aims-graphite mb-3"
            style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
          >
            Want to learn more about working with AIMS Group?
          </h2>
          <p className="text-[14.5px] text-aims-body max-w-xl mx-auto mb-6">
            Speak with our team about your equipment, service, or partnership requirements.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <CTAButton to={{ name: "contact" }} variant="primary">
              Contact Our Team
            </CTAButton>
            <Link
              to={{ name: "products" }}
              className="inline-flex items-center gap-2 text-[13px] font-semibold text-aims-graphite hover:text-aims-copper"
            >
              Explore Products
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>
      </PageBody>
    </>
  );
}
