"use client";

import { PageHero, PageBody, SectionHeading, CTAButton, ChamferedDivider } from "../primitives";
import { Award, Trophy, Calendar, FileText, ImageOff, Info } from "lucide-react";

/**
 * Awards & Achievements — TEMPLATE ONLY.
 *
 * Per the master prompt: this page is built as a template, kept
 * unpublished and hidden from primary navigation, until the client
 * supplies real award data (names, years, descriptions, photographs).
 *
 * The page is reachable via direct hash URL (#/awards) for preview,
 * but does NOT appear in the header nav or footer.
 */

const PLACEHOLDER_AWARDS = [
  { year: "—", title: "Award name to be added", description: "Description to be added once officially provided by the company." },
  { year: "—", title: "Award name to be added", description: "Description to be added once officially provided by the company." },
  { year: "—", title: "Award name to be added", description: "Description to be added once officially provided by the company." },
];

export function AwardsPage() {
  return (
    <>
      <PageHero
        eyebrow="Awards & Achievements · Template"
        title="Our achievements reflect the trust of our customers, partners, and industry associates."
        description="We believe every milestone is a result of teamwork, commitment, customer relationships, and consistent performance. This page will showcase our major awards, recognitions, certificates, and achievements — including the award name, year/date, description, and relevant photographs."
        breadcrumbs={[
          { label: "Home", route: { name: "home" } },
          { label: "Awards & Achievements" },
        ]}
      />

      <PageBody>
        {/* Notice */}
        <div className="bg-[#ECE9E3] border-l-2 border-aims-copper p-5 md:p-6 aims-chamfer-sm max-w-3xl flex items-start gap-3">
          <Info className="h-5 w-5 mt-0.5 text-aims-copper flex-shrink-0" />
          <div>
            <h2
              className="text-[14px] font-semibold text-aims-graphite mb-1"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              Template page — pending official award data
            </h2>
            <p className="text-[13px] text-aims-body leading-relaxed">
              Official award details and supporting photographs should be provided by the company
              before publication. This page is currently a layout template and is intentionally
              hidden from primary navigation.
            </p>
          </div>
        </div>

        {/* Awards grid (placeholders) */}
        <section className="mt-12">
          <SectionHeading
            eyebrow="Awards & Recognitions"
            title="Showcase template — replace with real awards."
            description="Each card below represents the structure an award entry will take once data is supplied: year/date, award name, description, and a photograph."
          />

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PLACEHOLDER_AWARDS.map((award, i) => (
              <article
                key={i}
                className="group bg-white border border-dashed border-[#DDD9D2] p-6 aims-chamfer-sm"
                aria-label={`Award placeholder ${i + 1}`}
              >
                {/* Photo placeholder */}
                <div className="aspect-[4/3] bg-[#ECE9E3] flex items-center justify-center mb-5 aims-chamfer-sm">
                  <div className="text-center">
                    <ImageOff className="h-6 w-6 text-aims-body/40 mx-auto mb-1.5" />
                    <span className="text-[10.5px] text-aims-body/60 font-medium tracking-wider uppercase">
                      Photo placeholder
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="h-3.5 w-3.5 text-aims-copper" />
                  <span className="text-[11px] font-semibold tracking-wider uppercase text-aims-copper">
                    {award.year}
                  </span>
                </div>
                <h3
                  className="text-[15.5px] font-semibold text-aims-graphite mb-2 leading-snug"
                  style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                >
                  {award.title}
                </h3>
                <p className="text-[12.5px] text-aims-body leading-relaxed">{award.description}</p>

                <div className="mt-4 pt-4 border-t border-[#ECE9E3] flex items-center gap-2 text-[11px] text-aims-body/60">
                  <FileText className="h-3.5 w-3.5" />
                  <span>Award details pending official confirmation</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="mt-16 md:mt-20">
          <ChamferedDivider />
        </div>

        {/* Stat / recognition band (template) */}
        <section className="mt-16 md:mt-20">
          <SectionHeading
            eyebrow="Milestones & Recognitions"
            title="A foundation built on trust and consistent performance."
            description="Once official award data is supplied, this section will highlight key recognitions, certifications, and milestones achieved by AIMS Group."
          />

          <div className="mt-10 grid sm:grid-cols-3 gap-5">
            {[
              { icon: Award, label: "Industry Recognitions", body: "Awards and recognitions from industry bodies and partners." },
              { icon: Trophy, label: "Customer Milestones", body: "Key milestones in customer relationships and service milestones." },
              { icon: FileText, label: "Certifications", body: "Official certifications and authorizations held by AIMS Group." },
            ].map((card) => (
              <div
                key={card.label}
                className="bg-white border border-dashed border-[#DDD9D2] p-6 aims-chamfer-sm"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center bg-aims-graphite/5 text-aims-graphite aims-chamfer-sm mb-4">
                  <card.icon className="h-5 w-5" />
                </span>
                <h3
                  className="text-[15.5px] font-semibold text-aims-graphite mb-2"
                  style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                >
                  {card.label}
                </h3>
                <p className="text-[13px] text-aims-body leading-relaxed">{card.body}</p>
                <p className="mt-3 text-[11px] text-aims-body/60 italic">
                  Details to be added.
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-16 md:mt-20 text-center">
          <CTAButton to={{ name: "about" }} variant="primary">
            Back to About
          </CTAButton>
        </div>
      </PageBody>
    </>
  );
}
