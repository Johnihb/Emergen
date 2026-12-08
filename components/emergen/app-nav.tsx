"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  House,
  Map,
  Phone,
  Settings,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

const links: Array<{ href: string; label: string; short: string; icon: LucideIcon }> = [
  { href: "/dashboard", label: "Overview", short: "Home", icon: House },
  { href: "/map", label: "Map", short: "Map", icon: Map },
  { href: "/contacts", label: "Circle", short: "Circle", icon: Phone },
  { href: "/assistant", label: "Assistant", short: "Assistant", icon: Sparkles },
  { href: "/settings", label: "Settings", short: "Settings", icon: Settings },
];

function isActive(pathname: string, href: string) {
  if (href === "/dashboard") return pathname === "/dashboard";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function AppNav({ variant }: { variant: "desktop" | "mobile" }) {
  const pathname = usePathname();

  if (variant === "desktop") {
    return (
      <nav className="app-nav" aria-label="Signed-in navigation">
        {links.map((link) => (
          <Link
            key={link.href}
            className="app-nav-link"
            href={link.href}
            aria-current={isActive(pathname, link.href) ? "page" : undefined}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    );
  }

  return (
    <nav className="app-mobile-nav" aria-label="Signed-in navigation">
      {links.map((link) => {
        const Icon = link.icon;
        return (
          <Link
            key={link.href}
            className="app-mobile-link"
            href={link.href}
            aria-current={isActive(pathname, link.href) ? "page" : undefined}
          >
            <Icon aria-hidden="true" />
            {link.short}
          </Link>
        );
      })}
    </nav>
  );
}
