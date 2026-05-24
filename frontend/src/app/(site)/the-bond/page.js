import PageHeader from "@/components/ui/PageHeader";
import WaitlistCTA from "@/components/sections/WaitlistCTA";
import Footer from "@/components/sections/Footer";

export const metadata = {
  title: "The Bond | BANDHUU",
  description: "On the meaning of community, culture, and connection across cities.",
};

const steps = [
  {
    num: "01",
    heading: "Create your profile.",
    body: "Tell us your story in two lines: where you are from, and where you are now. That's your bond — the invisible thread that connects your origin to your present.",
  },
  {
    num: "02",
    heading: "Define your bond.",
    body: "A bond is not just a connection; it is a specific, lived cultural experience. Lucknow → Bangalore is different from Lucknow → Delhi. We honour those distinctions.",
  },
  {
    num: "03",
    heading: "Connect with your people.",
    body: "We surface the right people at the right time — those who share your bond, your interests, and your desire to build something real in this new place.",
  },
];

const values = [
  {
    icon: "favorite",
    heading: "Cultural Pride",
    body: "We celebrate where you come from. Your accent, your festivals, your food — these are not things to assimilate away. They are your superpower.",
  },
  {
    icon: "verified",
    heading: "Authenticity",
    body: "Every connection on BANDHUU is rooted in genuine shared experience. We don't manufacture community — we reveal it.",
  },
  {
    icon: "handshake",
    heading: "Mutual Support",
    body: "The best communities are those where everyone gives as much as they receive. We build reciprocal networks, not one-sided directories.",
  },
  {
    icon: "wb_sunny",
    heading: "Warmth",
    body: "Lead with warmth. Every interaction should feel like being welcomed into someone's home — with chai, not paperwork.",
  },
];

export default function TheBondPage() {
  return (
    <>
      <PageHeader
        eyebrow="OUR PHILOSOPHY"
        title="The architecture of belonging."
        subtitle="On the meaning of community, culture, and connection across the cities of India."
      />

      {/* Philosophy: two-column */}
      <section className="grid grid-cols-1 lg:grid-cols-12 grid-line-bottom bg-surface">
        <div className="lg:col-span-5 p-8 lg:p-16 lg:border-r border-outline-variant border-b lg:border-b-0 flex flex-col justify-center">
          <h2 className="font-display-lg text-display-lg-mobile lg:text-[40px] lg:leading-[1.1] tracking-tighter text-on-background">
            What is <br />
            <span className="italic text-primary">The Bond?</span>
          </h2>
        </div>
        <div className="lg:col-span-7 p-8 lg:p-16 flex flex-col gap-6 justify-center">
          <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
            When you move from one Indian city to another, you carry invisible luggage — the way
            certain food tastes, the specific rhythm of a festival, the particular warmth of a
            neighbourhood chai stall. No map can locate this. No LinkedIn profile can express it.
          </p>
          <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
            The Bond is our attempt to name that luggage — and to find the people who are carrying
            the same kind. It is not about shared professional interests. It is about shared
            cultural memory. The smell of monsoon on a specific street. The taste of a specific
            sweet on a specific day.
          </p>
          <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
            BANDHUU is the platform for those bonds. We are building an infrastructure of
            belonging in a country where 40 million people live outside their birth state.
          </p>
        </div>
      </section>

      {/* Quote */}
      <section className="p-8 lg:p-24 grid-line-bottom bg-surface-container-low flex items-center justify-center">
        <blockquote className="max-w-3xl text-center">
          <p className="font-display-lg text-[32px] lg:text-[52px] leading-[1.1] tracking-tighter text-on-background italic">
            &ldquo;You can take the person out of the city, but you cannot take the city out of the person.
            BANDHUU makes sure that person isn&apos;t alone.&rdquo;
          </p>
          <footer className="mt-8">
            <p className="font-label-caps text-label-caps text-primary tracking-widest">
              FOUNDING PHILOSOPHY — BANDHUU, 2024
            </p>
          </footer>
        </blockquote>
      </section>

      {/* How it works */}
      <section className="p-8 lg:p-16 grid-line-bottom bg-surface">
        <p className="font-label-caps text-label-caps text-primary tracking-widest mb-12">HOW IT WORKS</p>
        <div className="flex flex-col gap-0">
          {steps.map((step, idx) => (
            <div
              key={step.num}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-0 py-10 ${idx < steps.length - 1 ? "border-b border-outline-variant" : ""}`}
            >
              <div className="lg:col-span-1">
                <span className="font-display-lg text-display-lg text-outline opacity-25 leading-none">
                  {step.num}
                </span>
              </div>
              <div className="lg:col-span-4 lg:pr-8 flex items-start">
                <h3 className="font-headline-md text-headline-md text-on-background">{step.heading}</h3>
              </div>
              <div className="lg:col-span-7 lg:pl-8 lg:border-l border-outline-variant flex items-start">
                <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">{step.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="p-8 lg:p-16 grid-line-bottom bg-surface-bright">
        <p className="font-label-caps text-label-caps text-primary tracking-widest mb-12">OUR VALUES</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((val) => (
            <div
              key={val.heading}
              className="p-8 bg-surface border border-outline-variant rounded-lg card-glow flex flex-col gap-4"
            >
              <span className="material-symbols-outlined text-[32px] text-primary">{val.icon}</span>
              <h3 className="font-headline-sm text-headline-sm text-on-background">{val.heading}</h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">{val.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats bar */}
      <section className="grid grid-cols-2 lg:grid-cols-4 grid-line-bottom bg-surface">
        {[
          { value: "40M+",    label: "Indians living outside their birth state" },
          { value: "1.2k",    label: "Bonds formed in our beta" },
          { value: "18",      label: "Cities currently represented" },
          { value: "EST. 2024", label: "Founded in Lucknow" },
        ].map(({ value, label }, idx) => (
          <div
            key={label}
            className={`p-8 lg:p-12 flex flex-col gap-2 ${idx < 3 ? "border-r border-outline-variant" : ""} ${idx < 2 ? "border-b lg:border-b-0 border-outline-variant" : ""}`}
          >
            <p className="font-display-lg text-display-lg-mobile lg:text-[40px] text-primary tracking-tighter leading-none">
              {value}
            </p>
            <p className="font-label-caps text-label-caps text-on-surface-variant tracking-widest leading-relaxed">
              {label}
            </p>
          </div>
        ))}
      </section>

      <WaitlistCTA />
      <Footer />
    </>
  );
}
