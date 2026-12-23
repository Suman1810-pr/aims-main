"use client";

import { CTAButton } from "../primitives";
import { Home, ArrowLeft } from "lucide-react";

export function NotFoundPage() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 md:py-32 text-center">
        <div
          className="text-[120px] md:text-[160px] font-semibold text-aims-graphite leading-none mb-2"
          style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
        >
          404
        </div>
        <div className="inline-block h-px w-12 bg-aims-copper mx-auto mb-6" />
        <h1
          className="text-2xl md:text-3xl font-semibold text-aims-graphite mb-3"
          style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
        >
          Page not found.
        </h1>
        <p className="text-[14.5px] text-aims-body max-w-md mx-auto mb-8">
          The page you&apos;re looking for may have moved, or the URL may be incorrect. Try heading
          back to the homepage, or explore our products.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <CTAButton to={{ name: "home" }} variant="primary">
            <Home className="h-3.5 w-3.5" />
            Back to Home
          </CTAButton>
          <CTAButton to={{ name: "products" }} variant="outline">
            <ArrowLeft className="h-3.5 w-3.5" />
            Browse Products
          </CTAButton>
        </div>
      </div>
    </section>
  );
}
