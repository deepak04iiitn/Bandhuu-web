import PageHeader from "@/components/ui/PageHeader";
import ContactForm from "@/components/sections/ContactForm";
import Footer from "@/components/sections/Footer";

export const metadata = {
  title: "Contact | BANDHUU",
  description: "Get in touch with the BANDHUU team. We're a small, passionate team and we'd love to hear from you.",
};

const contactDetails = [
  { icon: "mail",         label: "EMAIL",    value: "hello@bandhuu.in",     href: "mailto:hello@bandhuu.in" },
  { icon: "location_on",  label: "BASED IN", value: "Lucknow, Uttar Pradesh — and growing.", href: null },
  { icon: "schedule",     label: "HOURS",    value: "Mon – Fri, 10am – 6pm IST", href: null },
];

const teamContacts = [
  { name: "Editorial", email: "editorial@bandhuu.in",  desc: "Story submissions, corrections, and press enquiries." },
  { name: "Community", email: "community@bandhuu.in",  desc: "Events, gatherings, and partnership requests." },
  { name: "Privacy",   email: "privacy@bandhuu.in",    desc: "Data requests, account deletion, and privacy concerns." },
  { name: "Legal",     email: "legal@bandhuu.in",      desc: "Legal notices and terms-related queries." },
];

const faqs = [
  {
    q: "When will BANDHUU launch in my city?",
    a: "We're rolling out city by city, starting with Bangalore. Join the waitlist and we'll reach out when we expand to your city pair.",
  },
  {
    q: "I have a story I'd like to submit. How do I do that?",
    a: "Send your submission to editorial@bandhuu.in with the subject 'Submission: [Title]' and a brief bio. We read everything.",
  },
  {
    q: "How do I delete my account?",
    a: "You can delete your account from settings once you're logged in. For assistance, email privacy@bandhuu.in and we'll handle it within 48 hours.",
  },
  {
    q: "I'd like to organise a community event. Can BANDHUU help?",
    a: "Absolutely. Reach out to community@bandhuu.in with your idea, city, and expected date. We love supporting grassroots gatherings.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="GET IN TOUCH"
        title="Contact us."
        subtitle="We're a small, passionate team. We'd love to hear from you — whether it's a story, a question, or a chai invitation."
      />

      <section className="grid grid-cols-1 lg:grid-cols-12 grid-line-bottom bg-surface">
        {/* Contact form */}
        <div className="lg:col-span-7 p-8 lg:p-16 lg:border-r border-outline-variant border-b lg:border-b-0">
          <p className="font-label-caps text-label-caps text-primary tracking-widest mb-8">
            SEND A MESSAGE
          </p>
          <ContactForm />
        </div>

        {/* Contact info */}
        <div className="lg:col-span-5 p-8 lg:p-16 bg-surface-container-low flex flex-col gap-10">
          <div>
            <p className="font-label-caps text-label-caps text-primary tracking-widest mb-8">
              REACH US DIRECTLY
            </p>
            <div className="flex flex-col gap-6">
              {contactDetails.map(({ icon, label, value, href }) => (
                <div key={label} className="flex gap-4 items-start">
                  <span className="material-symbols-outlined text-[20px] text-primary shrink-0 mt-0.5">
                    {icon}
                  </span>
                  <div>
                    <p className="font-label-caps text-label-caps text-on-surface-variant tracking-widest mb-1">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        className="font-body-md text-body-md text-on-background hover:text-primary transition-colors duration-200"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="font-body-md text-body-md text-on-surface-variant">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Team contacts */}
          <div className="border-t border-outline-variant pt-8">
            <p className="font-label-caps text-label-caps text-primary tracking-widest mb-6">
              DEPARTMENT EMAILS
            </p>
            <div className="flex flex-col gap-5">
              {teamContacts.map(({ name, email, desc }) => (
                <div key={name}>
                  <p className="font-label-caps text-label-caps text-on-background tracking-widest mb-0.5">
                    {name}
                  </p>
                  <a
                    href={`mailto:${email}`}
                    className="font-body-md text-body-md text-primary hover:underline block"
                  >
                    {email}
                  </a>
                  <p className="font-body-md text-body-md text-on-surface-variant text-[14px] leading-snug mt-1">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="p-8 lg:p-16 grid-line-bottom bg-surface-bright">
        <p className="font-label-caps text-label-caps text-primary tracking-widest mb-10">
          FREQUENTLY ASKED
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {faqs.map(({ q, a }) => (
            <div key={q} className="flex flex-col gap-3 pb-8 border-b border-outline-variant">
              <p className="font-headline-sm text-headline-sm text-on-background leading-snug">{q}</p>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Closing note */}
      <section className="p-8 lg:p-16 grid-line-bottom bg-surface-container-low flex flex-col lg:flex-row items-start lg:items-center gap-8">
        <p className="font-display-lg text-[32px] lg:text-[44px] tracking-tighter text-on-background italic leading-[1.1] max-w-md">
          &ldquo;Every email we receive is a bond in the making.&rdquo;
        </p>
        <div className="h-[1px] hidden lg:block flex-1 bg-outline-variant" />
        <p className="font-label-caps text-label-caps text-on-surface-variant tracking-widest max-w-xs">
          WE AIM TO RESPOND WITHIN 2–3 BUSINESS DAYS.
        </p>
      </section>

      <Footer />
    </>
  );
}
