export default function MobileNav() {
  return (
    <nav className="lg:hidden flex justify-between items-center px-6 py-4 w-full bg-background/90 backdrop-blur-md top-0 sticky z-50 border-b border-outline-variant">
      <span className="font-display-lg-mobile text-display-lg-mobile text-on-background tracking-tight leading-none">
        BANDHUU
      </span>
      <div className="flex gap-4">
        <button
          className="text-on-surface hover:opacity-70 transition-opacity duration-200"
          aria-label="Open menu"
        >
          <span className="material-symbols-outlined">menu</span>
        </button>
      </div>
    </nav>
  );
}
