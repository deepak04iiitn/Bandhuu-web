export default function NarrativeSection() {
  return (
    <section className="flex flex-col w-full relative">
      {/* ── 01: Find your people ── */}
      <article className="grid grid-cols-1 lg:grid-cols-12 grid-line-bottom relative bg-surface">
        {/* Text block */}
        <div className="lg:col-span-5 p-8 lg:p-16 grid-line-right lg:border-b-0 grid-line-bottom flex flex-col justify-between min-h-[480px] relative z-10 lg:-mr-12 bg-surface">
          <span
            className="font-display-lg text-display-lg text-outline opacity-30 leading-none absolute top-12 left-12"
            aria-hidden="true"
          >
            01
          </span>
          <div className="mt-24">
            <h3 className="font-headline-md text-headline-md mb-6 text-on-background">
              Find your people
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              Discover a community that shares your roots and understands your journey. It&apos;s
              more than networking; it&apos;s cultural alignment.
            </p>
          </div>
        </div>

        {/* Pull-quote block */}
        <div className="lg:col-span-7 min-h-[400px] lg:h-auto p-12 lg:p-20 flex items-center justify-center bg-surface-container relative z-0 border-l border-outline-variant/30">
          <p className="font-display-lg text-[40px] lg:text-[56px] leading-[1.1] text-on-background tracking-tighter text-center max-w-xl">
            Connect with people from{" "}
            <br className="hidden lg:block" />
            <span className="italic text-primary font-semibold">your hometown</span>,{" "}
            <br className="hidden lg:block" />
            currently living in{" "}
            <br className="hidden lg:block" />
            <span className="italic text-primary font-semibold">your new city.</span>
          </p>
        </div>
      </article>

      {/* ── 02: Move with ease ── */}
      <article className="grid grid-cols-1 lg:grid-cols-12 grid-line-bottom relative bg-surface-bright">
        {/* Pull-quote block */}
        <div className="lg:col-span-8 h-[400px] lg:h-[560px] bg-surface-container order-2 lg:order-1 relative z-0 flex flex-col justify-center p-12 lg:p-24 grid-line-right border-outline-variant/30">
          <p className="font-display-lg text-[40px] lg:text-[56px] leading-[1.1] text-on-background tracking-tighter">
            Shared knowledge. <br />
            Trusted recommendations. <br />
            A support system that{" "}
            <br className="hidden lg:block" />
            <span className="italic text-primary font-semibold">travels with you.</span>
          </p>
        </div>

        {/* Text block */}
        <div className="lg:col-span-4 p-8 lg:p-16 order-1 lg:order-2 flex flex-col justify-between bg-surface relative z-10 lg:-ml-12">
          <span
            className="font-display-lg text-display-lg text-outline opacity-30 leading-none absolute top-12 right-12 text-right"
            aria-hidden="true"
          >
            02
          </span>
          <div className="mt-24 lg:mt-auto">
            <h3 className="font-headline-md text-headline-md mb-6 text-on-background">
              Move with ease
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              Relocating doesn&apos;t mean starting from scratch. Tap into shared knowledge,
              trusted recommendations, and a support system that travels with you.
            </p>
          </div>
        </div>
      </article>
    </section>
  );
}
