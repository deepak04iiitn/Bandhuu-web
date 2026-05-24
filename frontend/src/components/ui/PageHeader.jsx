export default function PageHeader({ eyebrow, title, subtitle, centered = false }) {
  return (
    <div className="relative p-8 lg:p-16 grid-line-bottom bg-surface-bright overflow-hidden">
      {/* Dot-grid background */}
      <div className="absolute inset-0 z-0 opacity-30" aria-hidden="true">
        <div className="absolute inset-0 bg-pattern" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-br from-surface via-surface/60 to-transparent z-0" aria-hidden="true" />

      <div className={`relative z-10 max-w-4xl ${centered ? "mx-auto text-center" : ""}`}>
        {eyebrow && (
          <p className="font-label-caps text-label-caps text-primary tracking-widest mb-6">
            {eyebrow}
          </p>
        )}
        <h1 className="font-display-lg text-display-lg-mobile lg:text-display-lg text-on-background tracking-tighter leading-none mb-6">
          {title}
        </h1>
        {subtitle && (
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
