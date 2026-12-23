"use client";

import { useState } from "react";
import { MessageSquare } from "lucide-react";
import { EnquiryModal } from "./EnquiryModal";

/**
 * Sticky bottom CTA bar — mobile only.
 * Mirrors the "Quick Enquiry" CTA pattern from the master prompt.
 */
export function MobileEnquiryBar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[#DDD9D2] shadow-[0_-8px_24px_-12px_rgba(28,35,43,0.15)]">
        <div className="grid grid-cols-2 gap-px bg-[#ECE9E3]">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex items-center justify-center gap-2 bg-aims-copper text-white py-3.5 text-[13px] font-semibold active:bg-aims-copper-dark transition-colors"
          >
            <MessageSquare className="h-4 w-4" />
            Quick Enquiry
          </button>
          <a
            href="#/contact"
            className="flex items-center justify-center bg-white text-aims-graphite py-3.5 text-[13px] font-semibold hover:bg-[#FAF8F4]"
          >
            Full Enquiry Form
          </a>
        </div>
      </div>

      <EnquiryModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
