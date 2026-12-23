"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// One soft grey bar with five text tabs. The active tab sits on a
// raised white chip that slides across the bar.
// Phones: fixed to the bottom. Laptops: top left of the white half.
const TABS = [
  { href: "/", label: "Home" },
  { href: "/wall", label: "Wall" },
  { href: "/signout", label: "Sign out" },
  { href: "/info", label: "Info" },
  { href: "/pass", label: "My pass" },
];

export default function TabNav() {
  const pathname = usePathname();

  const isActive = (href) => {
    if (href === "/") return pathname === "/" || pathname === "/names"; // "All names" opens from Home
    // Leaving a message is part of the Sign out flow
    if (href === "/signout")
      return pathname.startsWith("/signout") || pathname.startsWith("/message");
    return pathname.startsWith(href);
  };

  const activeIndex = TABS.findIndex((t) => isActive(t.href));

  return (
    <nav className="tabnav" aria-label="Main">
      {/* The white chip; --i tells CSS which slot to slide to */}
      <span
        className={`tab-chip ${activeIndex === -1 ? "hidden" : ""}`}
        style={{ "--i": Math.max(activeIndex, 0) }}
        aria-hidden="true"
      />
      {TABS.map((tab, i) => (
        <Link
          key={tab.href}
          href={tab.href}
          className={`tab ${i === activeIndex ? "active" : ""}`}
          aria-current={i === activeIndex ? "page" : undefined}
        >
          {tab.label}
        </Link>
      ))}
    </nav>
  );
}
