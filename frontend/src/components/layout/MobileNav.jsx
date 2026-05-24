"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/",               label: "Home" },
  { href: "/discover",       label: "Discover" },
  { href: "/stories",        label: "Stories" },
  { href: "/the-bond",       label: "The Bond" },
  { href: "/start-your-bond", label: "Start Your Bond" },
  { href: "/archive",        label: "Archive" },
  { href: "/contact",        label: "Contact" },
];

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <nav className="lg:hidden flex justify-between items-center px-6 py-4 w-full bg-background/90 backdrop-blur-md top-0 sticky z-50 border-b border-outline-variant">
        <Link
          href="/"
          className="font-display-lg-mobile text-display-lg-mobile text-on-background tracking-tight leading-none"
        >
          BANDHUU
        </Link>
        <button
          onClick={() => setOpen((o) => !o)}
          className="text-on-surface hover:opacity-70 transition-opacity duration-200"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <span className="material-symbols-outlined">{open ? "close" : "menu"}</span>
        </button>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden fixed inset-0 top-[57px] z-40 bg-background/95 backdrop-blur-md flex flex-col p-8 gap-6 border-t border-outline-variant">
          {navLinks.map(({ href, label }) => (
            <Link
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              className={`font-label-caps text-label-caps tracking-widest py-3 border-b border-outline-variant transition-colors duration-200 ${
                pathname === href ? "text-primary" : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
