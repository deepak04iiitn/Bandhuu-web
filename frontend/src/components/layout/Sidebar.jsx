"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/discover",  icon: "explore",     label: "Discover" },
  { href: "/stories",   icon: "auto_stories", label: "Stories" },
  { href: "/the-bond",  icon: "hub",          label: "The Bond" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex flex-col h-screen border-r border-outline-variant w-[320px] sticky top-0 z-40 bg-background justify-between p-8">
      {/* Top: wordmark + nav */}
      <div>
        <Link href="/">
          <h1 className="font-display-lg text-display-lg text-on-background leading-none tracking-tighter mb-4 hover:text-primary transition-colors duration-200">
            BANDHUU
          </h1>
        </Link>
        <p className="font-label-caps text-label-caps text-on-surface-variant tracking-widest">
          EST. 2024
        </p>

        <nav className="mt-20 flex flex-col gap-6">
          {navLinks.map(({ href, icon, label }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={label}
                href={href}
                className={`font-label-caps text-label-caps flex items-center gap-4 py-2 px-4 rounded transition-all duration-200 ${
                  isActive
                    ? "text-primary font-bold border-b-2 border-primary w-fit"
                    : "text-on-surface-variant hover:text-on-surface hover-sophisticated"
                }`}
              >
                <span
                  className={`material-symbols-outlined text-[20px] ${isActive ? "" : "opacity-70"}`}
                >
                  {icon}
                </span>
                {label}
              </Link>
            );
          })}

          <Link
            href="/"
            className={`font-label-caps text-label-caps flex items-center gap-4 w-fit py-2 px-4 font-bold transition-all duration-200 ${
              pathname === "/"
                ? "text-primary border-b-2 border-primary"
                : "text-on-surface-variant hover:text-on-surface hover-sophisticated rounded"
            }`}
          >
            <span className={`material-symbols-outlined text-[20px] ${pathname === "/" ? "" : "opacity-70"}`}>
              person_add
            </span>
            Join
          </Link>
        </nav>
      </div>

      {/* Bottom: community pulse + CTA */}
      <div>
        <div className="p-6 bg-surface-container-low rounded mb-6">
          <p className="font-label-caps text-[10px] text-primary tracking-widest mb-2">
            COMMUNITY PULSE
          </p>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-display-lg-mobile text-on-background">1.2k</span>
            <span className="text-xs font-body-md text-on-surface-variant">Bonds formed today</span>
          </div>
        </div>

        <div className="flex flex-col gap-10">
          <Link
            href="/start-your-bond"
            className="w-full py-4 border border-on-background font-label-caps text-label-caps hover:bg-primary hover:border-primary hover:text-white transition-all duration-300 rounded tracking-widest text-center block"
          >
            Start Your Bond
          </Link>

          <div className="flex gap-8">
            <Link
              href="/archive"
              className="font-label-caps text-label-caps text-on-surface-variant hover:text-on-surface transition-colors flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-[16px]">history</span>
              Archive
            </Link>
            <Link
              href="/terms"
              className="font-label-caps text-label-caps text-on-surface-variant hover:text-on-surface transition-colors flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-[16px]">gavel</span>
              Legal
            </Link>
          </div>
        </div>
      </div>
    </aside>
  );
}
