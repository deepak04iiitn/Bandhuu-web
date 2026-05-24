import PageHeader from "@/components/ui/PageHeader";
import StartBondForm from "@/components/sections/StartBondForm";
import Footer from "@/components/sections/Footer";

export const metadata = {
  title: "Start Your Bond | BANDHUU",
  description: "Join the BANDHUU network. Tell us where you're from, where you are, and who you're looking for.",
};

const benefits = [
  {
    icon: "explore",
    heading: "Discover your diaspora",
    body: "Find people from your hometown who are living in your current city — curated, not algorithmic.",
  },
  {
    icon: "event",
    heading: "Priority event access",
    body: "Get first invitations to local gatherings, cultural evenings, and community dinners.",
  },
  {
    icon: "auto_stories",
    heading: "Share your story",
    body: "Contribute to our editorial section and document your migration for others who follow.",
  },
  {
    icon: "hub",
    heading: "Build the network",
    body: "Help grow a community that lasts — beyond professional networking, into genuine kinship.",
  },
];

export default function StartYourBondPage() {
  return (
    <>
      <PageHeader
        eyebrow="JOIN THE NETWORK"
        title="Start your bond."
        subtitle="Tell us where you're from, where you are, and what connects you. We'll do the rest."
      />

      <section className="grid grid-cols-1 lg:grid-cols-12 grid-line-bottom bg-surface min-h-[60vh]">
        {/* Form */}
        <div className="lg:col-span-7 p-8 lg:p-16 lg:border-r border-outline-variant border-b lg:border-b-0">
          <p className="font-label-caps text-label-caps text-primary tracking-widest mb-8">
            CREATE YOUR PROFILE
          </p>
          <StartBondForm />
        </div>

        {/* Benefits */}
        <div className="lg:col-span-5 p-8 lg:p-16 bg-surface-container-low flex flex-col justify-between gap-10">
          <div>
            <p className="font-label-caps text-label-caps text-primary tracking-widest mb-8">
              WHAT YOU GET
            </p>
            <div className="flex flex-col gap-8">
              {benefits.map((b) => (
                <div key={b.heading} className="flex gap-4">
                  <span className="material-symbols-outlined text-[24px] text-primary shrink-0 mt-0.5">
                    {b.icon}
                  </span>
                  <div>
                    <p className="font-label-caps text-label-caps text-on-background tracking-widest mb-1">
                      {b.heading}
                    </p>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      {b.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Community pulse */}
          <div className="p-6 bg-surface rounded border border-outline-variant">
            <p className="font-label-caps text-[10px] text-primary tracking-widest mb-2">
              COMMUNITY PULSE
            </p>
            <p className="font-display-lg-mobile text-[28px] text-on-background tracking-tight mb-1">
              1,247
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant">
              People have already started their bond.
            </p>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="p-8 lg:px-16 lg:py-10 grid-line-bottom bg-surface-bright flex flex-col sm:flex-row gap-6 sm:gap-12 items-start sm:items-center">
        {[
          { icon: "lock", text: "Your data is never sold or shared with third parties." },
          { icon: "person_off", text: "No spam. We only reach out when access opens near you." },
          { icon: "visibility_off", text: "Your profile is invisible until you choose to be found." },
        ].map(({ icon, text }) => (
          <div key={text} className="flex items-start gap-3">
            <span className="material-symbols-outlined text-[18px] text-primary shrink-0 mt-0.5">{icon}</span>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">{text}</p>
          </div>
        ))}
      </section>

      <Footer />
    </>
  );
}
