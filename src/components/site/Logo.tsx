"use client";

import { Link } from "./Link";

/**
 * AIMS Group logo — a custom SVG mark built from the brand palette:
 * an angular "A" glyph with a chamfered copper accent, paired with
 * the wordmark "AIMS GROUP".
 *
 * No external logo asset is shipped in the source doc, so this mark is
 * an original design — not a reproduction of any OEM brand.
 */
export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      to={{ name: "home" }}
      className="flex items-center gap-2.5 group"
      ariaLabel="AIMS Group — home"
    >
      <span className="relative inline-flex h-9 w-9 items-center justify-center bg-aims-graphite aims-chamfer-sm transition-transform group-hover:translate-y-[-1px]">
        <svg
          viewBox="0 0 32 32"
          className="h-5 w-5"
          aria-hidden="true"
          fill="none"
        >
          {/* Angled "A" mark */}
          <path
            d="M16 4 L26 28 L21 28 L19 22 L13 22 L11 28 L6 28 Z"
            fill="#F5F3EF"
          />
          <path
            d="M16 12 L18 18 L14 18 Z"
            fill="#C9762B"
          />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className="text-[15px] font-semibold tracking-[0.18em] text-aims-graphite"
            style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
          >
            AIMS
          </span>
          <span className="text-[10px] font-medium tracking-[0.32em] text-aims-copper uppercase">
            Group
          </span>
        </span>
      )}
    </Link>
  );
}
