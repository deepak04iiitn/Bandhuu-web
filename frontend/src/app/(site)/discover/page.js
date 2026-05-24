import PageHeader from "@/components/ui/PageHeader";
import WaitlistCTA from "@/components/sections/WaitlistCTA";
import Footer from "@/components/sections/Footer";

export const metadata = {
  title: "Discover | BANDHUU",
  description: "Find the people who carry a piece of your hometown in their new city.",
};

const cities = [
  { name: "New Delhi",  state: "Delhi" },
  { name: "Mumbai",     state: "Maharashtra" },
  { name: "Bangalore",  state: "Karnataka" },
  { name: "Chennai",    state: "Tamil Nadu" },
  { name: "Kolkata",    state: "West Bengal" },
  { name: "Hyderabad",  state: "Telangana" },
  { name: "Pune",       state: "Maharashtra" },
  { name: "Lucknow",    state: "Uttar Pradesh" },
  { name: "Ahmedabad",  state: "Gujarat" },
  { name: "Jaipur",     state: "Rajasthan" },
  { name: "Kochi",      state: "Kerala" },
  { name: "Chandigarh", state: "Punjab / Haryana" },
];

const interests = [
  "Food & Cuisine", "Art & Culture", "Literature", "Cinema & Theatre",
  "Music", "Sports & Fitness", "Technology", "Spirituality",
  "Fashion", "Entrepreneurship", "Education", "Travel",
];

const bonds = [
  {
    initials: "AS",
    name: "Arjun Sharma",
    bond: "Lucknow → Bangalore",
    duration: "3 years",
    role: "Software Engineer",
    bio: "Misses the tehzeeb of Lucknow and organises monthly biryani gatherings in HSR Layout.",
  },
  {
    initials: "PC",
    name: "Priya Chatterjee",
    bond: "Kolkata → Mumbai",
    duration: "5 years",
    role: "Journalist & Writer",
    bio: "Documenting the Bengali diaspora one story at a time. Finds Kolkata in every fishmonger's call.",
  },
  {
    initials: "RK",
    name: "Rahul Kumar",
    bond: "Chennai → Delhi",
    duration: "2 years",
    role: "Product Designer",
    bio: "Rebuilding Tamil cultural networks in Delhi. Weekend rasam enthusiast at Saket's Tamil kitchens.",
  },
];

export default function DiscoverPage() {
  return (
    <>
      <PageHeader
        eyebrow="EXPLORE THE NETWORK"
        title="Discover your circle."
        subtitle="Every city holds a piece of home. Find the people who carry yours."
      />

      {/* Cities section */}
      <section className="p-8 lg:p-16 grid-line-bottom bg-surface">
        <p className="font-label-caps text-label-caps text-primary tracking-widest mb-8">
          FILTER BY CITY
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {cities.map((city) => (
            <button
              key={city.name}
              className="group p-5 border border-outline-variant rounded hover:border-primary hover:bg-surface-container-low transition-all duration-200 text-left card-glow"
            >
              <p className="font-headline-sm text-headline-sm text-on-background group-hover:text-primary transition-colors duration-200 leading-tight">
                {city.name}
              </p>
              <p className="font-label-caps text-label-caps text-on-surface-variant tracking-widest mt-1">
                {city.state}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Interests section */}
      <section className="p-8 lg:p-16 grid-line-bottom bg-surface-bright">
        <p className="font-label-caps text-label-caps text-primary tracking-widest mb-8">
          FILTER BY INTEREST
        </p>
        <div className="flex flex-wrap gap-3">
          {interests.map((interest) => (
            <button
              key={interest}
              className="px-5 py-2.5 border border-outline-variant rounded font-label-caps text-label-caps text-on-surface-variant hover:border-primary hover:text-primary hover:bg-surface-container-low transition-all duration-200 tracking-widest"
            >
              {interest}
            </button>
          ))}
        </div>
      </section>

      {/* Featured bonds */}
      <section className="p-8 lg:p-16 grid-line-bottom bg-surface">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-10 gap-4">
          <div>
            <p className="font-label-caps text-label-caps text-primary tracking-widest mb-2">
              FEATURED BONDS
            </p>
            <h2 className="font-headline-md text-headline-md text-on-background">
              People who moved, like you.
            </h2>
          </div>
          <p className="font-label-caps text-label-caps text-on-surface-variant tracking-widest">
            FULL ACCESS ON LAUNCH
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {bonds.map((person) => (
            <div
              key={person.name}
              className="p-8 bg-surface-container-low border border-outline-variant rounded-lg card-glow flex flex-col gap-5"
            >
              {/* Avatar initials */}
              <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                <span className="font-display-lg-mobile text-primary text-[18px] font-semibold">
                  {person.initials}
                </span>
              </div>

              <div>
                <p className="font-headline-sm text-headline-sm text-on-background leading-tight">
                  {person.name}
                </p>
                <p className="font-label-caps text-label-caps text-primary tracking-widest mt-1">
                  {person.bond}
                </p>
              </div>

              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed flex-1">
                {person.bio}
              </p>

              <div className="flex items-center justify-between border-t border-outline-variant pt-4">
                <span className="font-label-caps text-label-caps text-on-surface-variant tracking-widest">
                  {person.role}
                </span>
                <span className="font-label-caps text-label-caps text-on-surface-variant tracking-widest">
                  {person.duration}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How bonds work */}
      <section className="grid grid-cols-1 lg:grid-cols-3 grid-line-bottom bg-surface-bright">
        {[
          {
            num: "01", heading: "Define your path",
            body: "Tell us where you're from and where you've landed. Your bond is the bridge between the two.",
          },
          {
            num: "02", heading: "Find your people",
            body: "We surface connections from your hometown who are living in your current city — people who carry the same cultural memory.",
          },
          {
            num: "03", heading: "Build together",
            body: "Organise gatherings, share recommendations, and weave the social fabric of your new home with familiar threads.",
          },
        ].map(({ num, heading, body }, idx) => (
          <div
            key={num}
            className={`p-8 lg:p-12 relative ${idx < 2 ? "lg:border-r border-outline-variant border-b lg:border-b-0" : ""}`}
          >
            <span className="font-display-lg text-display-lg text-outline opacity-20 leading-none absolute top-8 right-8">
              {num}
            </span>
            <div className="mt-8">
              <h3 className="font-headline-sm text-headline-sm text-on-background mb-4">{heading}</h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">{body}</p>
            </div>
          </div>
        ))}
      </section>

      <WaitlistCTA />
      <Footer />
    </>
  );
}
