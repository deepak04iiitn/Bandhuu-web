import PageHeader from "@/components/ui/PageHeader";
import Footer from "@/components/sections/Footer";

export const metadata = {
  title: "Archive | BANDHUU",
  description: "A chronological record of BANDHUU's community milestones, stories, and gatherings.",
};

const archive = {
  "2024": [
    {
      month: "MAY 2024",
      entries: [
        { date: "25 May", category: "ANNOUNCEMENT", title: "BANDHUU opens its waitlist to all cities across India.", highlight: true },
        { date: "18 May", category: "EDITORIAL",    title: "\"Finding your people in a city of millions\" — our most-read story this month." },
        { date: "10 May", category: "EVENT",        title: "Lucknow Collective: First community dinner in Indiranagar, Bangalore (24 attendees)." },
      ],
    },
    {
      month: "APRIL 2024",
      entries: [
        { date: "29 Apr", category: "EDITORIAL",    title: "Stories section launches with six founding narratives from across India." },
        { date: "14 Apr", category: "EVENT",        title: "Kolkata Adda: Inaugural gathering for the Kolkata diaspora in Bandra, Mumbai." },
        { date: "03 Apr", category: "MILESTONE",   title: "500 beta members. 11 cities represented. The bond is growing." },
      ],
    },
    {
      month: "MARCH 2024",
      entries: [
        { date: "21 Mar", category: "ANNOUNCEMENT", title: "Beta access expands to Hyderabad, Pune, and Ahmedabad." },
        { date: "08 Mar", category: "EDITORIAL",    title: "Editorial policy published. We commit to community-first storytelling." },
        { date: "01 Mar", category: "EVENT",        title: "Chennai Vibes: First Tamil diaspora evening in Koramangala, Bangalore." },
      ],
    },
    {
      month: "FEBRUARY 2024",
      entries: [
        { date: "15 Feb", category: "MILESTONE",   title: "Beta testing completes with 500 founding members across 8 cities." },
        { date: "02 Feb", category: "ANNOUNCEMENT", title: "BANDHUU beta opens to Lucknow, Kolkata, and Chennai diaspora in Bangalore." },
      ],
    },
    {
      month: "JANUARY 2024",
      entries: [
        { date: "26 Jan", category: "FOUNDING",    title: "BANDHUU is incorporated. Founded in Lucknow with a belief in the architecture of belonging.", highlight: true },
        { date: "10 Jan", category: "MILESTONE",   title: "First 100 founding members join the waitlist within 48 hours of announcement." },
      ],
    },
  ],
  "2023": [
    {
      month: "DECEMBER 2023",
      entries: [
        { date: "31 Dec", category: "CONCEPT",     title: "The BANDHUU concept is finalised after eight months of research and 200+ interviews." },
        { date: "15 Dec", category: "RESEARCH",    title: "Field research concludes: 78% of surveyed migrants feel culturally isolated in their new city." },
      ],
    },
    {
      month: "NOVEMBER 2023",
      entries: [
        { date: "20 Nov", category: "RESEARCH",    title: "Research phase begins. We interview 200 migrants across Delhi, Bangalore, and Mumbai." },
        { date: "01 Nov", category: "CONCEPT",     title: "The idea that would become BANDHUU is born in a tea stall conversation in Lucknow." },
      ],
    },
  ],
};

const categoryColors = {
  ANNOUNCEMENT: "text-primary bg-primary/10",
  EDITORIAL:    "text-tertiary bg-tertiary/10",
  EVENT:        "text-secondary bg-secondary/10",
  MILESTONE:    "text-on-background bg-surface-container-high",
  FOUNDING:     "text-primary bg-primary text-on-primary",
  CONCEPT:      "text-on-surface-variant bg-surface-container",
  RESEARCH:     "text-on-surface-variant bg-surface-container",
};

export default function ArchivePage() {
  return (
    <>
      <PageHeader
        eyebrow="HISTORICAL RECORD"
        title="Archive."
        subtitle="A chronological record of our community's milestones, stories, and gatherings."
      />

      {/* Year tabs */}
      <div className="px-8 lg:px-16 py-5 grid-line-bottom bg-surface flex gap-8 border-b border-outline-variant">
        {["ALL", "2024", "2023"].map((year, i) => (
          <button
            key={year}
            className={`font-label-caps text-label-caps tracking-widest pb-1 transition-colors duration-200 ${
              i === 0
                ? "text-primary border-b-2 border-primary"
                : "text-on-surface-variant hover:text-on-surface"
            }`}
          >
            {year}
          </button>
        ))}
      </div>

      {/* Archive entries */}
      <div className="w-full bg-surface">
        {Object.entries(archive).map(([year, months]) => (
          <div key={year}>
            {/* Year divider */}
            <div className="px-8 lg:px-16 py-4 bg-surface-container-low border-b border-outline-variant flex items-center gap-4">
              <span className="font-display-lg text-[48px] text-outline opacity-20 leading-none tracking-tighter">
                {year}
              </span>
            </div>

            {months.map((monthGroup) => (
              <div key={monthGroup.month}>
                {/* Month label */}
                <div className="px-8 lg:px-16 py-4 border-b border-outline-variant/40 bg-surface-container-low/50">
                  <p className="font-label-caps text-label-caps text-on-surface-variant tracking-widest">
                    {monthGroup.month}
                  </p>
                </div>

                {/* Entries */}
                {monthGroup.entries.map((entry, i) => (
                  <div
                    key={i}
                    className={`grid grid-cols-1 sm:grid-cols-12 gap-4 px-8 lg:px-16 py-6 border-b border-outline-variant/40 hover:bg-surface-container-low/60 transition-colors duration-200 ${
                      entry.highlight ? "bg-primary/5" : ""
                    }`}
                  >
                    <div className="sm:col-span-2">
                      <p className="font-label-caps text-label-caps text-on-surface-variant tracking-widest">
                        {entry.date}
                      </p>
                    </div>
                    <div className="sm:col-span-2">
                      <span
                        className={`inline-block px-3 py-1 rounded font-label-caps text-label-caps tracking-widest ${
                          categoryColors[entry.category] ?? "text-on-surface-variant bg-surface-container"
                        }`}
                      >
                        {entry.category}
                      </span>
                    </div>
                    <div className="sm:col-span-8">
                      <p
                        className={`font-body-md text-body-md leading-relaxed ${
                          entry.highlight ? "text-on-background font-medium" : "text-on-surface-variant"
                        }`}
                      >
                        {entry.title}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* End of archive */}
      <div className="p-8 lg:p-16 grid-line-top bg-surface-container-low flex items-center gap-4">
        <div className="h-[1px] flex-1 bg-outline-variant" />
        <p className="font-label-caps text-label-caps text-on-surface-variant tracking-widest">
          END OF ARCHIVE — BANDHUU EST. 2024
        </p>
        <div className="h-[1px] flex-1 bg-outline-variant" />
      </div>

      <Footer />
    </>
  );
}
