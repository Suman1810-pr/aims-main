"use client";

import { useState } from "react";
import { PageHero, PageBody, SectionHeading, ChamferedDivider } from "../primitives";
import { Link } from "../Link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { toast } from "sonner";
import { BRANDS, HQ_ADDRESS_LINES } from "@/lib/site-data";
import {
  Send,
  MapPin,
  Building2,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  MessageSquare,
  ClipboardList,
  CheckCircle2,
} from "lucide-react";

export function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact / Enquiry"
        title="Connect with AIMS Group — we're here to help."
        description="Have a product enquiry? Need equipment service? Looking for spare parts? Want to know more about lubricants, tyres, or electric mobility solutions? Whatever your requirement, our team is ready to understand it and help you find the right solution."
        breadcrumbs={[
          { label: "Home", route: { name: "home" } },
          { label: "Contact" },
        ]}
      />

      <PageBody>
        {/* Two forms side by side */}
        <section className="grid lg:grid-cols-2 gap-6">
          {/* Quick Enquiry */}
          <QuickEnquiryForm />

          {/* Product & Service Enquiry (fuller) */}
          <ProductServiceEnquiryForm />
        </section>

        <div className="mt-16 md:mt-20">
          <ChamferedDivider />
        </div>

        {/* Contact info + HQ */}
        <section className="mt-16 md:mt-20 grid lg:grid-cols-[1.2fr_1fr] gap-8 items-start">
          <div>
            <SectionHeading
              eyebrow="Reach Our Team"
              title="Where to find us, and how to reach us."
              description="Our growing branch network allows us to remain closer to our customers across Gujarat. Reach out using the enquiry forms above — or visit our Head Office in Ahmedabad."
            />
            <div className="mt-6 space-y-4 text-[14px] leading-relaxed text-aims-body">
              <p>
                <span className="font-semibold text-aims-graphite">AIMS Group</span> — Equipment,
                Service &amp; Solutions You Can Rely On. Whether you are planning to purchase new
                equipment, require service support, need spare parts, are looking for lubricant or
                tyre solutions, or want to explore electric mobility options, our team can assist
                you.
              </p>
              <p>
                Submit your requirement today and let our team help you find the right solution.
              </p>
            </div>

            <div className="mt-8">
              <Link
                to={{ name: "locations" }}
                className="inline-flex items-center gap-2 text-[13px] font-semibold text-aims-copper hover:text-aims-copper-dark"
              >
                View all branch locations
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <aside className="bg-white border border-[#DDD9D2] p-6 aims-chamfer-sm">
            <h3
              className="text-[12px] font-semibold tracking-[0.22em] uppercase text-aims-copper mb-5"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              Ahmedabad — Head Office
            </h3>

            <div className="flex items-start gap-3 mb-4">
              <MapPin className="h-4 w-4 mt-1 text-aims-copper flex-shrink-0" />
              <address className="not-italic text-[13.5px] text-aims-graphite leading-relaxed">
                {HQ_ADDRESS_LINES.map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </div>

            <ul className="space-y-3 pt-4 border-t border-[#ECE9E3]">
              <li className="flex items-center gap-3 text-[13px] text-aims-body">
                <Phone className="h-4 w-4 text-aims-copper flex-shrink-0" />
                <span>
                  Phone: <span className="italic text-aims-body/70">Details coming soon</span>
                </span>
              </li>
              <li className="flex items-center gap-3 text-[13px] text-aims-body">
                <MessageSquare className="h-4 w-4 text-aims-copper flex-shrink-0" />
                <span>
                  WhatsApp: <span className="italic text-aims-body/70">Details coming soon</span>
                </span>
              </li>
              <li className="flex items-center gap-3 text-[13px] text-aims-body">
                <Mail className="h-4 w-4 text-aims-copper flex-shrink-0" />
                <span>
                  Email: <span className="italic text-aims-body/70">Details coming soon</span>
                </span>
              </li>
              <li className="flex items-center gap-3 text-[13px] text-aims-body">
                <Clock className="h-4 w-4 text-aims-copper flex-shrink-0" />
                <span>
                  Business hours: <span className="italic text-aims-body/70">To be confirmed</span>
                </span>
              </li>
            </ul>

            <div className="mt-5 pt-4 border-t border-[#ECE9E3]">
              <div className="flex items-start gap-2 text-[11.5px] text-aims-body/80 leading-relaxed">
                <Building2 className="h-3.5 w-3.5 mt-0.5 text-aims-copper flex-shrink-0" />
                <span>
                  Contact methods will be published as soon as officially confirmed by the company.
                </span>
              </div>
            </div>
          </aside>
        </section>
      </PageBody>
    </>
  );
}

function QuickEnquiryForm() {
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const payload = {
      formType: "quick",
      name: formData.get("name"),
      email: formData.get("email"),
      mobile: formData.get("mobile"),
      requirement: formData.get("requirement"),
      message: formData.get("message"),
      submittedAt: new Date().toISOString(),
    };
    await new Promise((r) => setTimeout(r, 600));
    console.log("[AIMS] quick enquiry", payload);
    setSubmitting(false);
    (e.target as HTMLFormElement).reset();
    toast.success("Quick enquiry submitted. Our team will review and get back to you.");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-[#DDD9D2] p-7 aims-chamfer-sm"
    >
      <div className="flex items-center gap-3 mb-5">
        <span className="inline-flex h-10 w-10 items-center justify-center bg-aims-copper/10 text-aims-copper aims-chamfer-sm">
          <MessageSquare className="h-5 w-5" />
        </span>
        <div>
          <h2
            className="text-[18px] font-semibold text-aims-graphite"
            style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
          >
            Quick Enquiry
          </h2>
          <p className="text-[12px] text-aims-body">Short form — fastest way to reach us.</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="q-name" className="text-[12.5px] font-medium text-aims-graphite">
            Name <span className="text-aims-copper">*</span>
          </Label>
          <Input
            id="q-name"
            name="name"
            required
            autoComplete="name"
            placeholder="Your full name"
            className="bg-[#FAF8F4] border-[#DDD9D2] focus-visible:ring-aims-copper"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="q-email" className="text-[12.5px] font-medium text-aims-graphite">
              Email <span className="text-aims-copper">*</span>
            </Label>
            <Input
              id="q-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@business.com"
              className="bg-[#FAF8F4] border-[#DDD9D2] focus-visible:ring-aims-copper"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="q-mobile" className="text-[12.5px] font-medium text-aims-graphite">
              Mobile Number <span className="text-aims-copper">*</span>
            </Label>
            <Input
              id="q-mobile"
              name="mobile"
              type="tel"
              required
              autoComplete="tel"
              placeholder="+91"
              className="bg-[#FAF8F4] border-[#DDD9D2] focus-visible:ring-aims-copper"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label
            htmlFor="q-requirement"
            className="text-[12.5px] font-medium text-aims-graphite"
          >
            Product / Service Requirement <span className="text-aims-copper">*</span>
          </Label>
          <Select name="requirement" required>
            <SelectTrigger id="q-requirement" className="bg-[#FAF8F4] border-[#DDD9D2]">
              <SelectValue placeholder="Select a product or service" />
            </SelectTrigger>
            <SelectContent>
              {BRANDS.map((brand) => (
                <SelectItem key={brand.key} value={brand.name}>
                  {brand.name}
                </SelectItem>
              ))}
              <SelectItem value="Service & After-Sales Support">
                Service &amp; After-Sales Support
              </SelectItem>
              <SelectItem value="Spare Parts">Spare Parts</SelectItem>
              <SelectItem value="Other / General Enquiry">Other / General Enquiry</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="q-message" className="text-[12.5px] font-medium text-aims-graphite">
            Message
          </Label>
          <Textarea
            id="q-message"
            name="message"
            rows={3}
            placeholder="Briefly describe your requirement…"
            className="bg-[#FAF8F4] border-[#DDD9D2] focus-visible:ring-aims-copper resize-none"
          />
        </div>

        <Button
          type="submit"
          disabled={submitting}
          className="w-full bg-aims-copper hover:bg-aims-copper-dark text-white"
        >
          {submitting ? "Submitting…" : "Submit Quick Enquiry"}
          {!submitting && <Send className="ml-2 h-3.5 w-3.5" />}
        </Button>
      </div>
    </form>
  );
}

function ProductServiceEnquiryForm() {
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const payload = {
      formType: "full",
      company: formData.get("company"),
      name: formData.get("name"),
      email: formData.get("email"),
      mobile: formData.get("mobile"),
      city: formData.get("city"),
      productCategory: formData.get("productCategory"),
      application: formData.get("application"),
      timeline: formData.get("timeline"),
      message: formData.get("message"),
      submittedAt: new Date().toISOString(),
    };
    await new Promise((r) => setTimeout(r, 700));
    console.log("[AIMS] full enquiry", payload);
    setSubmitting(false);
    (e.target as HTMLFormElement).reset();
    toast.success("Product & Service enquiry submitted. Our team will be in touch.");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-aims-graphite text-white p-7 aims-chamfer-sm aims-blueprint-grid"
    >
      <div className="flex items-center gap-3 mb-5">
        <span className="inline-flex h-10 w-10 items-center justify-center bg-aims-copper text-white aims-chamfer-sm">
          <ClipboardList className="h-5 w-5" />
        </span>
        <div>
          <h2
            className="text-[18px] font-semibold text-white"
            style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
          >
            Product &amp; Service Enquiry
          </h2>
          <p className="text-[12px] text-white/60">
            Fuller form — tell us about your application in detail.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="f-company" className="text-[12.5px] font-medium text-white/90">
            Company / Business Name
          </Label>
          <Input
            id="f-company"
            name="company"
            autoComplete="organization"
            placeholder="Your company name"
            className="bg-white/[0.06] border-white/15 text-white placeholder:text-white/40 focus-visible:ring-aims-copper"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="f-name" className="text-[12.5px] font-medium text-white/90">
              Name <span className="text-aims-copper">*</span>
            </Label>
            <Input
              id="f-name"
              name="name"
              required
              autoComplete="name"
              placeholder="Contact person"
              className="bg-white/[0.06] border-white/15 text-white placeholder:text-white/40 focus-visible:ring-aims-copper"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="f-city" className="text-[12.5px] font-medium text-white/90">
              City / Location
            </Label>
            <Input
              id="f-city"
              name="city"
              autoComplete="address-level2"
              placeholder="e.g. Ahmedabad"
              className="bg-white/[0.06] border-white/15 text-white placeholder:text-white/40 focus-visible:ring-aims-copper"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="f-email" className="text-[12.5px] font-medium text-white/90">
              Email <span className="text-aims-copper">*</span>
            </Label>
            <Input
              id="f-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@business.com"
              className="bg-white/[0.06] border-white/15 text-white placeholder:text-white/40 focus-visible:ring-aims-copper"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="f-mobile" className="text-[12.5px] font-medium text-white/90">
              Mobile Number <span className="text-aims-copper">*</span>
            </Label>
            <Input
              id="f-mobile"
              name="mobile"
              type="tel"
              required
              autoComplete="tel"
              placeholder="+91"
              className="bg-white/[0.06] border-white/15 text-white placeholder:text-white/40 focus-visible:ring-aims-copper"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label
              htmlFor="f-productCategory"
              className="text-[12.5px] font-medium text-white/90"
            >
              Product / Service Category <span className="text-aims-copper">*</span>
            </Label>
            <Select name="productCategory" required>
              <SelectTrigger
                id="f-productCategory"
                className="bg-white/[0.06] border-white/15 text-white"
              >
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {BRANDS.map((brand) => (
                  <SelectItem key={brand.key} value={brand.name}>
                    {brand.name}
                  </SelectItem>
                ))}
                <SelectItem value="Service & After-Sales Support">
                  Service &amp; After-Sales Support
                </SelectItem>
                <SelectItem value="Spare Parts">Spare Parts</SelectItem>
                <SelectItem value="Other / General Enquiry">Other / General Enquiry</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="f-timeline" className="text-[12.5px] font-medium text-white/90">
              Expected Timeline
            </Label>
            <Select name="timeline">
              <SelectTrigger
                id="f-timeline"
                className="bg-white/[0.06] border-white/15 text-white"
              >
                <SelectValue placeholder="When do you need it?" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Immediate (within 1 month)">Immediate (within 1 month)</SelectItem>
                <SelectItem value="1–3 months">1–3 months</SelectItem>
                <SelectItem value="3–6 months">3–6 months</SelectItem>
                <SelectItem value="Exploring options">Just exploring options</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="f-application" className="text-[12.5px] font-medium text-white/90">
            Application / Industry
          </Label>
          <Input
            id="f-application"
            name="application"
            placeholder="e.g. Construction, mining, fleet operations…"
            className="bg-white/[0.06] border-white/15 text-white placeholder:text-white/40 focus-visible:ring-aims-copper"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="f-message" className="text-[12.5px] font-medium text-white/90">
            Requirement Details
          </Label>
          <Textarea
            id="f-message"
            name="message"
            rows={4}
            placeholder="Describe your application, project, capacity, operating environment, and any specific requirements…"
            className="bg-white/[0.06] border-white/15 text-white placeholder:text-white/40 focus-visible:ring-aims-copper resize-none"
          />
        </div>

        <Button
          type="submit"
          disabled={submitting}
          className="w-full bg-aims-copper hover:bg-aims-copper-dark text-white"
        >
          {submitting ? "Submitting…" : "Submit Detailed Enquiry"}
          {!submitting && <Send className="ml-2 h-3.5 w-3.5" />}
        </Button>

        <div className="flex items-start gap-2 pt-2 text-[11.5px] text-white/60 leading-relaxed">
          <CheckCircle2 className="h-3.5 w-3.5 mt-0.5 text-aims-copper flex-shrink-0" />
          <span>
            Your enquiry is routed to our sales and service team. We typically respond within one
            business day.
          </span>
        </div>
      </div>
    </form>
  );
}
