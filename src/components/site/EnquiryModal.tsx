"use client";

import { useState } from "react";
import { X, Send } from "lucide-react";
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
import { BRANDS, QUICK_ENQUIRY_FIELDS } from "@/lib/site-data";

interface EnquiryModalProps {
  open: boolean;
  onClose: () => void;
  /** Pre-fill the product/service field with a brand or topic. */
  prefillTopic?: string;
  title?: string;
}

export function EnquiryModal({
  open,
  onClose,
  prefillTopic,
  title = "Quick Enquiry",
}: EnquiryModalProps) {
  const [submitting, setSubmitting] = useState(false);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      mobile: formData.get("mobile"),
      requirement: formData.get("requirement"),
      message: formData.get("message"),
      submittedAt: new Date().toISOString(),
    };

    // Simulate async submission — no backend configured per sandbox constraint.
    // Wire this to /api/enquiry when the real endpoint is ready.
    await new Promise((resolve) => setTimeout(resolve, 600));

    console.log("[AIMS] enquiry submission", payload);
    setSubmitting(false);
    onClose();
    toast.success("Thank you — our team will review your requirement and get in touch.");
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
    >
      <div
        className="absolute inset-0 bg-aims-graphite/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full sm:max-w-lg bg-white shadow-2xl aims-chamfer-sm overflow-hidden max-h-[92vh] flex flex-col">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#ECE9E3] bg-aims-graphite">
          <div>
            <h3
              id="enquiry-modal-title"
              className="text-base font-semibold text-white"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              {title}
            </h3>
            <p className="text-[11px] text-white/60 mt-0.5">
              Fields marked with * are required.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enquiry form"
            className="text-white/70 hover:text-white p-1"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex-1 overflow-y-auto aims-scroll px-5 py-5 space-y-4"
        >
          <div className="space-y-1.5">
            <Label htmlFor="q-name" className="text-[12.5px] font-medium text-aims-graphite">
              {QUICK_ENQUIRY_FIELDS[0]} <span className="text-aims-copper">*</span>
            </Label>
            <Input
              id="q-name"
              name="name"
              autoComplete="name"
              required
              placeholder="Your full name"
              className="bg-[#FAF8F4] border-[#DDD9D2] focus-visible:ring-aims-copper"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="q-email" className="text-[12.5px] font-medium text-aims-graphite">
                {QUICK_ENQUIRY_FIELDS[1]} <span className="text-aims-copper">*</span>
              </Label>
              <Input
                id="q-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="you@business.com"
                className="bg-[#FAF8F4] border-[#DDD9D2] focus-visible:ring-aims-copper"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="q-mobile" className="text-[12.5px] font-medium text-aims-graphite">
                {QUICK_ENQUIRY_FIELDS[2]} <span className="text-aims-copper">*</span>
              </Label>
              <Input
                id="q-mobile"
                name="mobile"
                type="tel"
                autoComplete="tel"
                required
                placeholder="+91"
                className="bg-[#FAF8F4] border-[#DDD9D2] focus-visible:ring-aims-copper"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="q-requirement" className="text-[12.5px] font-medium text-aims-graphite">
              {QUICK_ENQUIRY_FIELDS[3]} <span className="text-aims-copper">*</span>
            </Label>
            <Select name="requirement" defaultValue={prefillTopic} required>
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
              {QUICK_ENQUIRY_FIELDS[4]}
            </Label>
            <Textarea
              id="q-message"
              name="message"
              rows={4}
              placeholder="Tell us about your application, project, and timeline…"
              className="bg-[#FAF8F4] border-[#DDD9D2] focus-visible:ring-aims-copper resize-none"
            />
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3 sm:justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="border-[#DDD9D2] text-aims-graphite hover:bg-[#ECE9E3] order-2 sm:order-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={submitting}
              className="bg-aims-copper hover:bg-aims-copper-dark text-white order-1 sm:order-2"
            >
              {submitting ? "Submitting…" : "Submit Enquiry"}
              {!submitting && <Send className="ml-2 h-3.5 w-3.5" />}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
