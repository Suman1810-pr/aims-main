"use client";

import { useRouter, type Route } from "@/lib/router";

interface LinkProps {
  to: Route;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
  onClick?: () => void;
}

/**
 * Hash-based navigation link.
 * Renders a real <a href="#..."> so it's shareable + right-clickable,
 * but intercepts click to use the in-app router (avoids full reload).
 */
export function Link({ to, className, children, ariaLabel, onClick }: LinkProps) {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(to);
    onClick?.();
  };

  const href =
    to.name === "home"
      ? "#/"
      : to.name === "brand"
        ? `#/products/${to.brandKey}`
        : `#/${to.name}`;

  return (
    <a
      href={href}
      onClick={handleClick}
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </a>
  );
}
