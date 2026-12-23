"use client";

import { useEffect, useCallback } from "react";
import { create } from "zustand";

/**
 * Hash-based router for a single-page Next.js deployment.
 * The sandbox only exposes the `/` route, so all "pages" are rendered
 * via hash URLs like `#/about`, `#/products/lt-construction-equipment`.
 *
 * State is held in a Zustand store so the header, footer, mobile bar,
 * and page body all stay in sync.
 */

export type Route =
  | { name: "home" }
  | { name: "about" }
  | { name: "why-aims" }
  | { name: "company" }
  | { name: "products" }
  | { name: "brand"; brandKey: string }
  | { name: "service-support" }
  | { name: "industries" }
  | { name: "locations" }
  | { name: "contact" }
  | { name: "awards" }
  | { name: "not-found" };

const BRAND_SLUGS = [
  "lt-construction-equipment",
  "komatsu-equipment",
  "propel-industries",
  "exxonmobil-lubricants",
  "ascenso-tyres",
  "propel-ev",
];

export function parseHash(hash: string): Route {
  const raw = hash.replace(/^#\/?/, "").trim();
  if (!raw) return { name: "home" };

  const parts = raw.split("/").filter(Boolean);

  if (parts[0] === "products") {
    if (parts.length === 1) return { name: "products" };
    const slug = parts[1];
    if (BRAND_SLUGS.includes(slug)) {
      return { name: "brand", brandKey: slug };
    }
    return { name: "not-found" };
  }

  switch (parts[0]) {
    case "about":
      return { name: "about" };
    case "why-aims":
      return { name: "why-aims" };
    case "company":
      return { name: "company" };
    case "service-support":
      return { name: "service-support" };
    case "industries":
      return { name: "industries" };
    case "locations":
      return { name: "locations" };
    case "contact":
      return { name: "contact" };
    case "awards":
      return { name: "awards" };
    default:
      return { name: "not-found" };
  }
}

export function routeToHash(route: Route): string {
  switch (route.name) {
    case "home":
      return "#/";
    case "about":
      return "#/about";
    case "why-aims":
      return "#/why-aims";
    case "company":
      return "#/company";
    case "products":
      return "#/products";
    case "brand":
      return `#/products/${route.brandKey}`;
    case "service-support":
      return "#/service-support";
    case "industries":
      return "#/industries";
    case "locations":
      return "#/locations";
    case "contact":
      return "#/contact";
    case "awards":
      return "#/awards";
    default:
      return "#/";
  }
}

interface RouterState {
  route: Route;
  setRoute: (route: Route) => void;
}

const useRouterStore = create<RouterState>((set) => ({
  route: typeof window !== "undefined" ? parseHash(window.location.hash) : { name: "home" },
  setRoute: (route) => set({ route }),
}));

/** Subscribe a component to the router store and keep it in sync with the URL. */
export function useRouter() {
  const route = useRouterStore((s) => s.route);
  const setRoute = useRouterStore((s) => s.setRoute);

  useEffect(() => {
    const sync = () => {
      const next = parseHash(window.location.hash);
      setRoute(next);
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [setRoute]);

  const navigate = useCallback(
    (next: Route) => {
      const hash = routeToHash(next);
      if (window.location.hash === hash) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        window.location.hash = hash;
      }
    },
    []
  );

  return { route, navigate };
}

/** Helper to get the active top-level nav key (for highlighting). */
export function activeNavKey(route: Route): string {
  if (route.name === "brand" || route.name === "products") return "products";
  if (route.name === "service-support") return "service-support";
  if (route.name === "industries") return "industries";
  if (route.name === "locations") return "locations";
  if (route.name === "contact") return "contact";
  if (route.name === "about" || route.name === "why-aims" || route.name === "company")
    return "about";
  return "home";
}
