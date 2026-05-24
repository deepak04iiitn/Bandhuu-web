import PageHeader from "@/components/ui/PageHeader";
import Footer from "@/components/sections/Footer";

export const metadata = {
  title: "Stories | BANDHUU",
  description: "Real accounts of migration, culture, and the warmth of familiarity in unfamiliar places.",
};

const featured = {
  category: "MIGRATION",
  title: "Finding your people in a city of millions.",
  excerpt:
    "When Meera moved from Jaipur to Bangalore at 24, she expected the loneliness. What she didn't expect was finding it again — and then, slowly, finding a way out through a WhatsApp group called 'Rajasthanis of Koramangala'.",
  author: "Meera Agarwal",
  bond: "Jaipur → Bangalore",
  readTime: "8 min read",
  date: "May 2024",
};

const stories = [
  {
    category: "FOOD & CULTURE",
    title: "The smell of home.",
    excerpt:
      "How a bowl of mishti doi transported a Kolkatan back to North Calcutta from a café in Indiranagar.",
    author: "Priya Sen",
    bond: "Kolkata → Bangalore",
    readTime: "5 min read",
    date: "Apr 2024",
  },
  {
    category: "COMMUNITY",
    title: "Gully cricket in a new city.",
    excerpt:
      "Mumbai expats recreating childhood rituals in Bangalore's apartment complexes — and what it means to belong.",
    author: "Rohan Patil",
    bond: "Mumbai → Bangalore",
    readTime: "6 min read",
    date: "Apr 2024",
  },
  {
    category: "FOOD & CULTURE",
    title: "Chaat and conversations.",
    excerpt:
      "The Lucknow diaspora in Delhi has built something remarkable: a living archive of taste memory.",
    author: "Ananya Mishra",
    bond: "Lucknow → Delhi",
    readTime: "4 min read",
    date: "Mar 2024",
  },
  {
    category: "IDENTITY",
    title: "The Madrasi in Mumbai.",
    excerpt:
      "On being called by a slur, owning it, and then teaching an entire colony the correct name for your state.",
    author: "Karthik Sundaram",
    bond: "Chennai → Mumbai",
    readTime: "7 min read",
    date: "Mar 2024",
  },
  {
    category: "LETTERS",
    title: "Letters to Lucknow.",
    excerpt:
      "A long-distance love letter written to a city that raised you, from a city that is slowly becoming home.",
    author: "Saba Khan",
    bond: "Lucknow → Hyderabad",
    readTime: "5 min read",
    date: "Feb 2024",
  },
  {
    category: "COMMUNITY",
    title: "Rebuilding the village.",
    excerpt:
      "How three engineers from Bihar built a 400-person community network in Bengaluru's tech corridors.",
    author: "Amit Kumar",
    bond: "Patna → Bangalore",
    readTime: "9 min read",
    date: "Jan 2024",
  },
];

const categories = ["ALL", "MIGRATION", "FOOD & CULTURE", "COMMUNITY", "IDENTITY", "LETTERS"];

export default function StoriesPage() {
  return (
    <>
      <PageHeader
        eyebrow="FROM THE EDITORS"
        title="Stories from the road."
        subtitle="Real accounts of migration, culture, and the warmth of familiarity in unfamiliar places."
      />

      {/* Category filter */}
      <div className="px-8 lg:px-16 py-5 grid-line-bottom bg-surface flex gap-4 overflow-x-auto scrollbar-hide">
        {categories.map((cat, i) => (
          <button
            key={cat}
            className={`font-label-caps text-label-caps tracking-widest whitespace-nowrap px-4 py-2 rounded transition-colors duration-200 ${
              i === 0
                ? "bg-primary text-on-primary"
                : "text-on-surface-variant hover:text-primary"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Featured story */}
      <section className="grid grid-cols-1 lg:grid-cols-12 grid-line-bottom bg-surface-bright">
        <div className="lg:col-span-7 p-8 lg:p-16 flex flex-col justify-between min-h-[400px] lg:border-r border-outline-variant border-b lg:border-b-0">
          <div>
            <p className="font-label-caps text-label-caps text-primary tracking-widest mb-6">
              {featured.category} — FEATURED
            </p>
            <h2 className="font-display-lg text-display-lg-mobile lg:text-[42px] lg:leading-[1.1] tracking-tighter text-on-background mb-6">
              {featured.title}
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed max-w-lg">
              {featured.excerpt}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-8 pt-6 border-t border-outline-variant">
            <div>
              <p className="font-label-caps text-label-caps text-on-background tracking-widest">
                {featured.author}
              </p>
              <p className="font-label-caps text-label-caps text-primary tracking-widest mt-1">
                {featured.bond}
              </p>
            </div>
            <div className="flex items-center gap-6">
              <span className="font-label-caps text-label-caps text-on-surface-variant tracking-widest">
                {featured.readTime}
              </span>
              <button className="font-label-caps text-label-caps text-on-background border-b-2 border-primary pb-0.5 hover:text-primary transition-colors duration-200 tracking-widest">
                READ STORY
              </button>
            </div>
          </div>
        </div>

        {/* Pull-quote panel */}
        <div className="lg:col-span-5 p-8 lg:p-16 flex items-center justify-center bg-surface-container">
          <blockquote className="font-display-lg text-[28px] lg:text-[36px] leading-[1.2] text-on-background tracking-tighter italic text-center">
            &ldquo;She didn&apos;t expect to find home again. But home found her first.&rdquo;
          </blockquote>
        </div>
      </section>

      {/* Story grid */}
      <section className="p-8 lg:p-16 grid-line-bottom bg-surface">
        <p className="font-label-caps text-label-caps text-primary tracking-widest mb-10">
          RECENT STORIES
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {stories.map((story) => (
            <article
              key={story.title}
              className="flex flex-col gap-4 pb-8 border-b border-outline-variant group cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <span className="font-label-caps text-label-caps text-primary tracking-widest">
                  {story.category}
                </span>
                <span className="font-label-caps text-label-caps text-on-surface-variant tracking-widest">
                  {story.date}
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-background group-hover:text-primary transition-colors duration-200 leading-tight">
                {story.title}
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed flex-1">
                {story.excerpt}
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-outline-variant/50">
                <span className="font-label-caps text-label-caps text-on-surface-variant tracking-widest">
                  {story.author}
                </span>
                <span className="font-label-caps text-label-caps text-on-surface-variant tracking-widest">
                  {story.readTime}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Editorial note */}
      <section className="p-8 lg:p-16 bg-surface-container-low grid-line-bottom flex flex-col lg:flex-row gap-8 lg:gap-16 items-start">
        <div className="shrink-0">
          <p className="font-label-caps text-label-caps text-primary tracking-widest mb-2">FROM THE DESK</p>
          <p className="font-display-lg-mobile text-display-lg-mobile text-on-background tracking-tight">
            Editorial
          </p>
        </div>
        <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed max-w-2xl border-l-2 border-primary/30 pl-6">
          We believe that migration is not a rupture — it is a continuation. Every story we publish
          is a thread in the larger tapestry of what it means to carry a city inside you. We welcome
          submissions from anyone who has moved, and found or is finding their way.
        </p>
      </section>

      <Footer />
    </>
  );
}
