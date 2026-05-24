import Image from "next/image";

const HERO_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAjjfvvYN4jyQsueVaQSkuV_SM9Oli4nbz8Q2RSzJzT-J2Zxve7jx7MNs6bxigazmE45Nx1qzNCMO4R4fDhxFo25lP5oM9nrvb87JLXxeYVVxJUSx63rXDM2cUFnCcoNmgXFIlntg1FMsGRDBxRjNOolayzX_5xPIAEayBZgWuQMI0rDf_QXGr0x07TVgfmyg00l3ChbyFj_LwigItcPbe-oG0vq1q01er58o7-b4oVwsPvEsRm5vQVXBARKLJ6JJzC7KH0K-bdK3dG";

export default function HeroSection() {
  return (
    <section className="relative min-h-[85vh] flex flex-col justify-center p-6 lg:p-12 grid-line-bottom overflow-hidden bg-surface-bright">
      {/* Dot-grid pattern */}
      <div className="absolute inset-0 z-0 opacity-40" aria-hidden="true">
        <div className="absolute inset-0 bg-pattern" />
      </div>

      {/* Warm gradient overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-tr from-surface via-surface/80 to-transparent z-10"
        aria-hidden="true"
      />

      {/* Main content */}
      <div className="relative z-20 max-w-5xl">
        <div className="flex gap-4 mb-16">
          <span className="px-5 py-2 border border-outline-variant font-label-caps text-label-caps bg-surface-container-lowest/80 backdrop-blur tracking-widest rounded text-on-surface-variant">
            FROM LUCKNOW
          </span>
          <span className="px-5 py-2 border border-outline-variant font-label-caps text-label-caps bg-surface-container-lowest/80 backdrop-blur tracking-widest rounded text-on-surface-variant">
            TO BANGALORE
          </span>
        </div>

        <h2 className="font-display-lg text-display-lg-mobile lg:text-[120px] lg:leading-[0.9] tracking-tighter text-on-background">
          <span className="block">Your city.</span>
          <span className="block text-primary italic font-display-lg lg:text-[100px] ml-8 lg:ml-24">
            Your people.
          </span>
          <span className="block">Your bond.</span>
        </h2>

        <div className="mt-16 flex flex-col lg:flex-row items-end gap-12">
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md leading-relaxed border-l-2 border-primary/30 pl-6">
            A curated network for those who move. Reconnect with the cultural nuances of home,
            wherever you are.
          </p>
          <div className="hidden lg:block h-[1px] flex-1 bg-outline-variant mb-4" aria-hidden="true" />
        </div>
      </div>

      {/* Faded hero image (right half) */}
      <div
        className="absolute top-0 right-0 w-1/2 h-full z-0 opacity-20"
        aria-hidden="true"
        style={{ maskImage: "linear-gradient(to left, black, transparent)" }}
      >
        <Image
          src={HERO_IMAGE}
          alt="The bond of hands"
          fill
          className="object-cover"
          priority
        />
      </div>
    </section>
  );
}
