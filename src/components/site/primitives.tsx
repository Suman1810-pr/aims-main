"use client";

import { Link } from "./Link";
import { ArrowRight, ChevronRight } from "lucide-react";
import type { Route } from "@/lib/router";

export interface BreadcrumbItem {
  label: string;
  route?: Route;
}

/** Chamfered section divider — the "cut steel edge" between major sections. */
export function ChamferedDivider({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={`relative h-px w-full ${dark ? "bg-white/10" : "bg-[#DDD9D2]"}`}
      aria-hidden="true"
    />
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  /** Optional numeric index — Swiss-style "01 / 04" indicator. */
  index?: number;
  indexTotal?: number;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  id?: string;
}

export function SectionHeading({
  eyebrow,
  index,
  indexTotal,
  title,
  description,
  align = "left",
  dark = false,
  id,
}: SectionHeadingProps) {
  return (
    <div
      id={id}
      className={`${align === "center" ? "text-center mx-auto" : "text-left"} max-w-3xl`}
    >
      {/* Numbered eyebrow — Swiss style */}
      {(index || eyebrow) && (
        <div
          className={`flex items-center gap-3 mb-5 ${
            align === "center" ? "justify-center" : ""
          }`}
        >
          {typeof index === "number" && (
            <span
              className="text-[11px] font-semibold tabular-nums tracking-[0.15em] text-aims-copper"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              {String(index).padStart(2, "0")}
              {typeof indexTotal === "number" && (
                <span className="text-aims-body/50"> / {String(indexTotal).padStart(2, "0")}</span>
              )}
            </span>
          )}
          {index && eyebrow && (
            <span className="inline-block h-px w-4 bg-aims-copper/50" aria-hidden="true" />
          )}
          {eyebrow && (
            <span
              className={`text-[11px] font-medium tracking-[0.22em] uppercase ${
                dark ? "text-aims-copper" : "text-aims-copper"
              }`}
            >
              {eyebrow}
            </span>
          )}
        </div>
      )}
      <h2
        className={`text-[28px] md:text-[40px] lg:text-[44px] font-medium leading-[1.08] tracking-tight ${
          dark ? "text-white" : "text-aims-graphite"
        }`}
        style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 text-[15px] md:text-[17px] leading-[1.65] max-w-2xl ${
            dark ? "text-white/70" : "text-aims-body"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

interface CTAButtonProps {
  to: Route;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "ghost";
  className?: string;
}

export function CTAButton({
  to,
  children,
  variant = "primary",
  className = "",
}: CTAButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 text-[12.5px] font-semibold tracking-wide px-5 py-3 aims-chamfer-sm transition-colors uppercase";
  const variants = {
    primary: "bg-aims-copper hover:bg-aims-copper-dark text-white",
    outline: "border border-aims-graphite/30 hover:bg-aims-graphite hover:text-white text-aims-graphite",
    ghost: "text-aims-copper hover:text-aims-copper-dark",
  };
  return (
    <Link to={to} className={`${base} ${variants[variant]} ${className}`}>
      {children}
      <ArrowRight className="h-3.5 w-3.5" />
    </Link>
  );
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  /** Optional dark or accent-colored variant. */
  variant?: "graphite" | "offwhite";
  /** Right-side content (e.g. icon, image). */
  aside?: React.ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  variant = "offwhite",
  aside,
}: PageHeroProps) {
  const dark = variant === "graphite";
  return (
    <section
      className={`relative overflow-hidden ${
        dark ? "bg-aims-graphite text-white aims-blueprint-grid" : "bg-[#ECE9E3]"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 md:pt-20 pb-12 md:pb-20">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-1.5 text-[12px]">
            {breadcrumbs.map((item, i) => {
              const last = i === breadcrumbs.length - 1;
              return (
                <li key={i} className="flex items-center gap-1.5">
                  {item.route && !last ? (
                    <Link
                      to={item.route}
                      className={`${
                        dark ? "text-white/60 hover:text-white" : "text-aims-body hover:text-aims-graphite"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span
                      className={last ? (dark ? "text-white" : "text-aims-graphite font-medium") : ""}
                      aria-current={last ? "page" : undefined}
                    >
                      {item.label}
                    </span>
                  )}
                  {!last && (
                    <ChevronRight
                      className={`h-3 w-3 ${dark ? "text-white/40" : "text-aims-body/50"}`}
                    />
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <div className={`grid gap-10 ${aside ? "lg:grid-cols-[1.4fr_1fr]" : ""} items-end`}>
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="inline-block h-px w-8 bg-aims-copper" />
              <span className="text-[11px] font-medium tracking-[0.25em] uppercase text-aims-copper">
                {eyebrow}
              </span>
            </div>
            <h1
              className={`text-[36px] sm:text-5xl lg:text-[56px] font-medium leading-[1.04] tracking-tight ${
                dark ? "text-white" : "text-aims-graphite"
              }`}
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              {title}
            </h1>
            <p
              className={`mt-6 text-[15px] md:text-[17.5px] leading-[1.65] max-w-2xl ${
                dark ? "text-white/75" : "text-aims-body"
              }`}
            >
              {description}
            </p>
          </div>

          {aside && <div className="hidden lg:block">{aside}</div>}
        </div>
      </div>
    </section>
  );
}

/** Container for content below a PageHero. */
export function PageBody({ children }: { children: React.ReactNode }) {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 md:py-24">
        {children}
      </div>
    </section>
  );
}

/**
 * ImageBlock — Swiss-style full-bleed image with optional caption.
 * Uses next/image for optimization when available, falls back to <img>.
 */
interface ImageBlockProps {
  src: string;
  alt: string;
  caption?: string;
  /** Optional overlay scrim (for text on top of image). */
  overlay?: "none" | "light" | "dark";
  className?: string;
  /** Aspect ratio — defaults to 16/9 */
  ratio?: "16/9" | "21/9" | "4/3" | "1/1" | "3/2";
  priority?: boolean;
}

export function ImageBlock({
  src,
  alt,
  caption,
  overlay = "none",
  className = "",
  ratio = "16/9",
  priority = false,
}: ImageBlockProps) {
  const aspectClass = {
    "16/9": "aspect-[16/9]",
    "21/9": "aspect-[21/9]",
    "4/3": "aspect-[4/3]",
    "1/1": "aspect-square",
    "3/2": "aspect-[3/2]",
  }[ratio];

  const overlayClass = {
    none: "",
    light: "bg-gradient-to-t from-aims-graphite/30 to-transparent",
    dark: "bg-gradient-to-t from-aims-graphite/80 via-aims-graphite/30 to-transparent",
  }[overlay];

  return (
    <figure className={`relative overflow-hidden aims-chamfer-sm bg-[#ECE9E3] ${aspectClass} ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {overlay !== "none" && (
        <div
          className={`absolute inset-0 ${overlayClass}`}
          aria-hidden="true"
        />
      )}
      {caption && (
        <figcaption className="absolute bottom-3 left-3 right-3 text-[11px] text-white/80 tracking-wide">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/**
 * NumberedSection — Swiss-style section with a large numeric label (01, 02, ...)
 * on the left, content on the right. Creates strong visual rhythm.
 */
interface NumberedSectionProps {
  index: string; // e.g. "01"
  label?: string;
  children: React.ReactNode;
  className?: string;
}

export function NumberedSection({
  index,
  label,
  children,
  className = "",
}: NumberedSectionProps) {
  return (
    <div className={`grid grid-cols-[auto_1fr] gap-6 md:gap-10 ${className}`}>
      <div className="flex flex-col items-start">
        <span
          className="text-[44px] md:text-[64px] lg:text-[72px] font-medium leading-none text-aims-graphite/15 tabular-nums"
          style={{ fontFamily: "var(--font-space-grotesk), sans-serif", letterSpacing: "-0.05em" }}
        >
          {index}
        </span>
        {label && (
          <span
            className="mt-2 text-[10.5px] font-medium tracking-[0.25em] uppercase text-aims-copper"
            style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
          >
            {label}
          </span>
        )}
      </div>
      <div className="min-w-0 pt-2 md:pt-4">{children}</div>
    </div>
  );
}

/**
 * StatBlock — large numeric display, Swiss-style.
 */
interface StatBlockProps {
  figure: string;
  label: string;
  body?: string;
  pending?: boolean;
  dark?: boolean;
}

export function StatBlock({
  figure,
  label,
  body,
  pending,
  dark = false,
}: StatBlockProps) {
  return (
    <div className={dark ? "text-white" : ""}>
      <div
        className={`text-[56px] md:text-[72px] lg:text-[80px] font-medium leading-none tabular-nums ${
          dark ? "text-white" : "text-aims-graphite"
        }`}
        style={{
          fontFamily: "var(--font-space-grotesk), sans-serif",
          letterSpacing: "-0.04em",
        }}
      >
        {figure}
      </div>
      <div
        className={`mt-3 text-[13px] font-semibold tracking-wide uppercase ${
          dark ? "text-aims-copper" : "text-aims-copper"
        }`}
      >
        {label}
      </div>
      {body && (
        <p
          className={`mt-2 text-[13px] leading-relaxed max-w-xs ${
            dark ? "text-white/60" : "text-aims-body"
          }`}
        >
          {body}
        </p>
      )}
      {pending && (
        <span
          className={`inline-block mt-2 text-[9.5px] font-medium tracking-wider uppercase border px-1.5 py-0.5 ${
            dark
              ? "text-white/40 border-white/15"
              : "text-aims-body/60 border-[#DDD9D2]"
          }`}
        >
          Pending official confirmation
        </span>
      )}
    </div>
  );
}
