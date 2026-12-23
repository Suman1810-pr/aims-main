"use client";

import { PageHero, PageBody, SectionHeading, ChamferedDivider, CTAButton } from "../primitives";
import { WHY_CHOOSE } from "@/lib/site-data";
import {
  Headset,
  ShieldCheck,
  Package,
  Users,
  MapPin,
  ArrowRight,
} from "lucide-react";
import { Link } from "../Link";

const ICONS = [Headset, ShieldCheck, Package, Users, MapPin];

export function WhyAimsPage() {
  return (
    <>
      <PageHero
        eyebrow="Why Choose AIMS Group"
        title="Experience that understands your business — support that doesn't end at the sale."
        description="At AIMS Group, we combine product knowledge, service support, spare-parts assistance, and customer-focused solutions to deliver value beyond the initial sale. Our relationship with customers does not end when a product is delivered."
        breadcrumbs={[
          { label: "Home", route: { name: "home" } },
          { label: "Why Choose AIMS" },
        ]}
      />

      <PageBody>
        {/* Five cards */}
        <section>
          <SectionHeading
            eyebrow="Five Reasons Customers Choose AIMS"
            title="What sets us apart — beyond product availability."
            description="Every customer has different requirements. We take the time to understand the application, operating environment, equipment needs, and business objectives before recommending solutions."
          />

          <div className="mt-12 grid md:grid-cols-2 gap-5">
            {WHY_CHOOSE.map((card, i) => {
              const Icon = ICONS[i] ?? ShieldCheck;
              const isLast = i === WHY_CHOOSE.length - 1;
              return (
                <div
                  key={card.title}
                  className={`group relative bg-white border border-[#DDD9D2] hover:border-aims-copper p-7 md:p-8 aims-chamfer-sm transition-all ${
                    isLast ? "md:col-span-2" : ""
                  }`}
                >
                  <div className="flex items-start gap-5">
                    <div className="flex-shrink-0">
                      <span className="inline-flex h-12 w-12 items-center justify-center bg-aims-graphite/5 text-aims-graphite group-hover:bg-aims-copper group-hover:text-white aims-chamfer-sm transition-colors">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div
                        className="mt-3 text-[10px] font-semibold tracking-[0.2em] text-aims-copper text-center"
                        style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                      >
                        0{i + 1}
                      </div>
                    </div>
                    <div className="min-w-0">
                      <h3
                        className="text-[18px] font-semibold text-aims-graphite leading-snug mb-3"
                        style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                      >
                        {card.title}
                      </h3>
                      <p className="text-[14px] text-aims-body leading-relaxed">{card.body}</p>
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

        {/* Customer Commitment */}
        <section className="mt-16 md:mt-20">
          <SectionHeading
            eyebrow="Customer Commitment"
            title="The Right Product. The Right Support. The Right Partnership."
            description="At AIMS Group, we understand that every customer relationship is different. Our commitment is built on three pillars."
          />
          <div className="mt-10 grid md:grid-cols-3 gap-5">
            {[
              {
                title: "The Right Product",
                body: "Solutions aligned with the customer's application and requirements.",
              },
              {
                title: "The Right Support",
                body: "Responsive service and assistance throughout the customer journey.",
              },
              {
                title: "The Right Partnership",
                body: "A long-term relationship built on trust, transparency, and reliability.",
              },
            ].map((item, i) => (
              <div
                key={item.title}
                className="bg-aims-graphite text-white p-7 aims-chamfer-sm aims-blueprint-grid"
              >
                <span
                  className="text-[44px] font-semibold text-aims-copper/30 leading-none block mb-3"
                  style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                >
                  0{i + 1}
                </span>
                <h3
                  className="text-[17px] font-semibold text-white mb-2"
                  style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                >
                  {item.title}
                </h3>
                <p className="text-[13px] text-white/70 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[14px] text-aims-body leading-relaxed max-w-3xl">
            We measure our success not only by the products we sell, but also by the relationships
            we build and the support we provide after the sale.
          </p>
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
            Ready to talk to our team?
          </h2>
          <p className="text-[14.5px] text-aims-body max-w-xl mx-auto mb-6">
            Tell us what you&apos;re looking for — equipment, service support, spare parts, or
            electric mobility. We&apos;ll help you find the right solution.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <CTAButton to={{ name: "contact" }} variant="primary">
              Enquire Now
            </CTAButton>
            <Link
              to={{ name: "products" }}
              className="inline-flex items-center gap-2 text-[13px] font-semibold text-aims-graphite hover:text-aims-copper"
            >
              Browse our products
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>
      </PageBody>
    </>
  );
}
