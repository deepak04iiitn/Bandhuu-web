const navLinks = [
  { href: "#", icon: "explore", label: "Discover", active: false },
  { href: "#", icon: "auto_stories", label: "Stories", active: false },
  { href: "#", icon: "hub", label: "The Bond", active: false },
];

export default function Sidebar() {
  return (
    <aside className="hidden lg:flex flex-col h-screen border-r border-outline-variant w-[320px] sticky top-0 z-40 bg-background justify-between p-8">
      {/* Top: wordmark + nav */}
      <div>
        <h1 className="font-display-lg text-display-lg text-on-background leading-none tracking-tighter mb-4">
          BANDHUU
        </h1>
        <p className="font-label-caps text-label-caps text-on-surface-variant tracking-widest">
          EST. 2024
        </p>

        <nav className="mt-20 flex flex-col gap-6">
          {navLinks.map(({ href, icon, label }) => (
            <a
              key={label}
              href={href}
              className="font-label-caps text-label-caps text-on-surface-variant hover:text-on-surface hover-sophisticated flex items-center gap-4 py-2 px-4 rounded"
            >
              <span className="material-symbols-outlined text-[20px] opacity-70">{icon}</span>
              {label}
            </a>
          ))}

          {/* Active "Join" link */}
          <a
            href="#"
            className="font-label-caps text-label-caps text-primary font-bold flex items-center gap-4 w-fit py-2 px-4 border-b-2 border-primary"
          >
            <span className="material-symbols-outlined text-[20px]">person_add</span>
            Join
          </a>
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
          <button className="w-full py-4 border border-on-background font-label-caps text-label-caps hover:bg-primary hover:border-primary hover:text-white transition-all duration-300 rounded tracking-widest">
            Start Your Bond
          </button>

          <div className="flex gap-8">
            <a
              href="#"
              className="font-label-caps text-label-caps text-on-surface-variant hover:text-on-surface transition-colors flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-[16px]">history</span>
              Archive
            </a>
            <a
              href="#"
              className="font-label-caps text-label-caps text-on-surface-variant hover:text-on-surface transition-colors flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-[16px]">gavel</span>
              Legal
            </a>
          </div>
        </div>
      </div>
    </aside>
  );
}
