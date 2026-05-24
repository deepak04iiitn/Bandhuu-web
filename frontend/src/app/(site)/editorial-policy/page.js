import LegalPage from "@/components/ui/LegalPage";

export const metadata = {
  title: "Editorial Policy | BANDHUU",
  description: "Our commitment to authentic, community-first storytelling about migration and cultural belonging.",
};

const sections = [
  {
    id: "our-mission",
    heading: "Our Mission",
    paragraphs: [
      "BANDHUU's editorial mission is to document, celebrate, and deepen the lived experience of India's internal migrants — the 40 million-plus people who live outside their birth state. We believe that migration is not a rupture but a continuation; not a loss but an expansion.",
      "We publish stories, essays, and dispatches that take migration seriously as a cultural, emotional, and social phenomenon. Our editorial content exists to tell the truth about what it means to carry a city inside you — and to find, or rebuild, the warmth of belonging in an unfamiliar one.",
      "We are not a news organisation. We are a community voice. Our editorial work is in service of our members and the broader diaspora, not clicks, controversy, or commercial interest.",
    ],
  },
  {
    id: "editorial-independence",
    heading: "Editorial Independence",
    paragraphs: [
      "BANDHUU's editorial team operates independently of our commercial and operations functions. Advertisers, partners, and investors have no influence over our editorial content. Community events and commercial arrangements are clearly labelled as such and are handled by separate teams.",
      "Our editors make decisions based solely on editorial merit — the quality of writing, the truth of the experience described, and the value of the story to our community.",
      "We do not accept payment for editorial coverage. If a story has a commercial angle — for example, a community business or partner — it will be clearly labelled and held to the same editorial standards.",
    ],
  },
  {
    id: "content-standards",
    heading: "Content Standards",
    paragraphs: [
      "All editorial content published by BANDHUU must meet the following standards: it must be true to the best of the author's knowledge; it must be original work not published elsewhere; it must treat the subjects — including cities, communities, and cultures — with respect and nuance.",
      "We do not publish content that stereotypes communities, demeans any regional group, or reinforces prejudice. India's internal diversity is something we celebrate, not flatten.",
      "We believe in specificity. The best stories are not about 'migrants in general' — they are about a specific person, a specific taste, a specific street corner on a specific evening. We encourage our contributors to write close to the ground.",
    ],
  },
  {
    id: "verification",
    heading: "Verification Process",
    paragraphs: [
      "First-person essays and personal narratives are published on the trust of the author's account of their own experience. We do not independently verify the details of personal stories, but we do verify author identity — all contributors are verified BANDHUU members.",
      "Any factual claims beyond personal experience — statistics, historical assertions, third-party accounts — are reviewed by our editorial team and must be supported by credible sources. We will not publish unverified factual claims.",
      "If a published piece contains a factual error, we correct it as soon as we become aware of it. See our Corrections Policy below.",
    ],
  },
  {
    id: "corrections",
    heading: "Corrections Policy",
    paragraphs: [
      "We are committed to accuracy. When we get something wrong, we say so — clearly, promptly, and without burying the correction.",
      "Corrections appear at the top of the corrected article, with a brief explanation of what was changed and why. We do not silently edit content after publication.",
      "To report a factual error in a published piece, please contact editorial@bandhuu.in with the article link and a description of the error. We will acknowledge your message within 48 hours.",
    ],
  },
  {
    id: "conflicts-of-interest",
    heading: "Conflicts of Interest",
    paragraphs: [
      "Contributors are required to disclose any conflicts of interest — financial, personal, or professional — that may affect their coverage of a subject. This includes writing about organisations they are affiliated with, businesses they have an interest in, or communities in which they hold a formal role.",
      "BANDHUU editorial staff follow the same disclosure requirements. Any staff member with a conflict of interest in a story will recuse themselves from editorial decisions relating to that story.",
      "Disclosures, when relevant, are published at the end of the article.",
    ],
  },
  {
    id: "community-contributions",
    heading: "Community Contributions",
    paragraphs: [
      "We welcome submissions from BANDHUU members. If you have a story to tell about your migration, your city, your bond — we want to hear it. We are particularly interested in stories from under-represented cities and communities.",
      "Submissions should be sent to editorial@bandhuu.in with the subject line 'Submission: [Title]'. Please include a brief author bio and your BANDHUU city bond (origin → current city).",
      "We read every submission. Due to volume, we may not be able to respond to every submission we do not take forward. If you have not heard from us within four weeks, you are welcome to submit elsewhere.",
      "We may edit submissions for clarity, length, and style. We will not change the substance of your story without your approval.",
    ],
  },
  {
    id: "contact-editorial",
    heading: "Contact the Editorial Team",
    paragraphs: [
      "For general editorial enquiries: editorial@bandhuu.in",
      "For corrections and complaints: editorial@bandhuu.in with subject line 'Correction' or 'Complaint'",
      "For press and media enquiries: press@bandhuu.in",
      "We aim to respond to all editorial correspondence within five working days.",
    ],
  },
];

export default function EditorialPolicyPage() {
  return (
    <LegalPage
      eyebrow="EDITORIAL"
      title="Editorial Policy."
      lastUpdated="May 2024"
      sections={sections}
    />
  );
}
