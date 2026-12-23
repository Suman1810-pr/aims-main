"use client";

import { PageHero, PageBody, SectionHeading, ChamferedDivider, CTAButton } from "../primitives";
import { BRANCHES, HQ_ADDRESS_LINES } from "@/lib/site-data";
import { IMAGES } from "@/lib/images";
import { MapPin, Building2, Navigation, Clock, Phone, Mail, ArrowRight } from "lucide-react";
import { Link } from "../Link";

export function LocationsPage() {
  const confirmed = BRANCHES.filter((b) => b.status === "confirmed");
  const pending = BRANCHES.filter((b) => b.status === "pending");

  return (
    <>
      <PageHero
        eyebrow="Our Presence"
        title="Closer to our customers across Gujarat."
        description="AIMS Group has a growing branch network designed to provide customers with convenient access to our products and services. Our locations span key industrial and commercial centers across the state — and we continue to expand."
        breadcrumbs={[
          { label: "Home", route: { name: "home" } },
          { label: "Our Presence" },
        ]}
      />

      <PageBody>
        {/* Confirmed branches */}
        <section>
          <SectionHeading
            eyebrow="Confirmed Locations"
            title="Visit our Head Office in Ahmedabad."
            description="Our Head Office serves as the central hub for our operations across Gujarat. Complete branch addresses, phone numbers, WhatsApp details, and official email information for other branches will be added once confirmed by the company."
          />

          <div className="mt-10 grid lg:grid-cols-[1.2fr_1fr] gap-6">
            {/* HQ card */}
            <div className="bg-white border border-[#DDD9D2] p-7 md:p-8 aims-chamfer-sm">
              <div className="flex items-start justify-between mb-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 bg-aims-copper/10 text-aims-copper text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-sm mb-3">
                    <Building2 className="h-3 w-3" />
                    Head Office
                  </span>
                  <h3
                    className="text-2xl font-semibold text-aims-graphite"
                    style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                  >
                    Ahmedabad
                  </h3>
                </div>
                <MapPin className="h-6 w-6 text-aims-copper" />
              </div>

              <address className="not-italic text-[14px] text-aims-body leading-relaxed mb-6">
                {HQ_ADDRESS_LINES.map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
              </address>

              {/* Contact placeholders */}
              <div className="grid sm:grid-cols-2 gap-3 pt-5 border-t border-[#ECE9E3]">
                <div className="flex items-center gap-2.5 text-[12.5px] text-aims-body">
                  <Phone className="h-3.5 w-3.5 text-aims-copper flex-shrink-0" />
                  <span>
                    Phone:{" "}
                    <span className="italic text-aims-body/70">Details coming soon</span>
                  </span>
                </div>
                <div className="flex items-center gap-2.5 text-[12.5px] text-aims-body">
                  <Mail className="h-3.5 w-3.5 text-aims-copper flex-shrink-0" />
                  <span>
                    Email:{" "}
                    <span className="italic text-aims-body/70">Details coming soon</span>
                  </span>
                </div>
                <div className="flex items-center gap-2.5 text-[12.5px] text-aims-body">
                  <Clock className="h-3.5 w-3.5 text-aims-copper flex-shrink-0" />
                  <span>
                    Hours:{" "}
                    <span className="italic text-aims-body/70">To be confirmed</span>
                  </span>
                </div>
                <div className="flex items-center gap-2.5 text-[12.5px] text-aims-body">
                  <Navigation className="h-3.5 w-3.5 text-aims-copper flex-shrink-0" />
                  <span>Sanathal Changodar Road, Navapura</span>
                </div>
              </div>
            </div>

            {/* Map placeholder — now uses a real Gujarat image */}
            <div className="bg-[#ECE9E3] border border-[#DDD9D2] aims-chamfer-sm overflow-hidden min-h-[280px] relative">
              <img
                src={IMAGES.locations.gujarat}
                alt="Industrial skyline of Ahmedabad, Gujarat — AIMS Group head office location"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-aims-graphite/85 via-aims-graphite/30 to-transparent"
                aria-hidden="true"
              />
              <div className="relative h-full min-h-[280px] flex flex-col justify-end p-6">
                <div className="flex items-center gap-2 text-aims-copper mb-2">
                  <MapPin className="h-4 w-4" />
                  <span className="text-[10px] font-semibold tracking-[0.2em] uppercase">
                    Head Office
                  </span>
                </div>
                <p
                  className="text-white text-[15px] font-medium"
                  style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                >
                  Ahmedabad, Gujarat
                </p>
                <p className="text-[11.5px] text-white/70 max-w-[260px] mt-1 leading-relaxed">
                  Embedded map view to be added once a Google Business Profile link is provided.
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-16 md:mt-20">
          <ChamferedDivider />
        </div>

        {/* Other branches */}
        <section className="mt-16 md:mt-20">
          <SectionHeading
            eyebrow="Branch Network"
            title="Five additional locations across Gujarat."
            description="Our branch network enables us to stay closer to our customers and provide accessible support across key locations. Branch-specific addresses and contact details for these cities will be added with the company's official information."
          />

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {pending.map((branch) => (
              <div
                key={branch.city}
                className="bg-white border border-[#DDD9D2] p-6 aims-chamfer-sm"
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center bg-aims-graphite/5 text-aims-graphite aims-chamfer-sm">
                    <Building2 className="h-5 w-5" />
                  </span>
                  <span className="text-[10px] font-medium tracking-wider uppercase text-aims-body/60 border border-[#DDD9D2] px-1.5 py-0.5 rounded-sm">
                    Branch
                  </span>
                </div>
                <h3
                  className="text-[18px] font-semibold text-aims-graphite mb-2"
                  style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                >
                  {branch.city}
                </h3>
                <p className="text-[12.5px] text-aims-body/70 italic leading-relaxed">
                  Address and contact details to be added.
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-16 md:mt-20">
          <ChamferedDivider />
        </div>

        {/* Note + CTA */}
        <section className="mt-16 md:mt-20">
          <div className="bg-[#ECE9E3] border-l-2 border-aims-copper p-6 md:p-7 aims-chamfer-sm max-w-3xl">
            <h3
              className="text-[14px] font-semibold text-aims-graphite mb-2"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              Information still pending official confirmation
            </h3>
            <p className="text-[13px] text-aims-body leading-relaxed">
              Complete branch addresses, phone numbers, WhatsApp details, Google Business Profile
              link, and official email information for all branches (including the Ahmedabad Head
              Office contact details) will be added once confirmed by the company. We do not
              publish unconfirmed contact information.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <CTAButton to={{ name: "contact" }} variant="primary">
              Enquire With Us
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
