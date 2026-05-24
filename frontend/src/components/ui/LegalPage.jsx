import PageHeader from "./PageHeader";

/**
 * Reusable layout for legal / editorial policy pages.
 * sections: Array<{ id: string, heading: string, paragraphs: string[] }>
 */
export default function LegalPage({ eyebrow, title, lastUpdated, sections }) {
  return (
    <>
      <PageHeader
        eyebrow={eyebrow}
        title={title}
        subtitle={`Last updated: ${lastUpdated}`}
      />

      <div className="flex flex-col lg:flex-row gap-0 w-full">
        {/* Sticky table of contents (desktop) */}
        <aside className="hidden lg:block w-64 shrink-0 border-r border-outline-variant">
          <div className="sticky top-0 p-8">
            <p className="font-label-caps text-label-caps text-primary tracking-widest mb-6">
              CONTENTS
            </p>
            <nav className="flex flex-col gap-3">
              {sections.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="font-label-caps text-label-caps text-on-surface-variant hover:text-primary transition-colors duration-200 tracking-wide leading-relaxed"
                >
                  {s.heading}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        {/* Sections content */}
        <div className="flex-1 min-w-0 p-8 lg:p-16 flex flex-col gap-14">
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-8">
              <h2 className="font-headline-sm text-headline-sm text-on-background mb-4 pb-3 border-b border-outline-variant">
                {s.heading}
              </h2>
              <div className="flex flex-col gap-4">
                {s.paragraphs.map((p, i) => (
                  <p key={i} className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      {/* Footer rule */}
      <div className="p-8 lg:p-16 grid-line-top bg-surface">
        <p className="font-label-caps text-label-caps text-on-surface-variant tracking-widest">
          BANDHUU — EST. 2024
        </p>
      </div>
    </>
  );
}
