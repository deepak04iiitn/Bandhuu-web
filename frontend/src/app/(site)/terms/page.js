import LegalPage from "@/components/ui/LegalPage";

export const metadata = {
  title: "Terms of Service | BANDHUU",
  description: "The terms and conditions governing your use of the BANDHUU platform.",
};

const sections = [
  {
    id: "acceptance",
    heading: "Acceptance of Terms",
    paragraphs: [
      "By accessing or using BANDHUU — including our website, mobile applications, and all related services — you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our platform.",
      "We reserve the right to modify these Terms at any time. We will notify registered members of significant changes via email. Your continued use of BANDHUU after changes are posted constitutes your acceptance of the revised terms.",
      "These terms apply to all visitors, users, and others who access or use BANDHUU ('Members'). By using BANDHUU, you represent that you are at least 18 years of age.",
    ],
  },
  {
    id: "description-of-service",
    heading: "Description of Service",
    paragraphs: [
      "BANDHUU is a curated social network designed to connect people who have relocated from one Indian city to another — facilitating community, cultural connection, and mutual support among India's internal migrant population.",
      "Our services include member profiles, community matching, event discovery and coordination, and an editorial platform for stories about migration and culture. Access to certain features may be subject to availability and geographic rollout schedules.",
      "BANDHUU is currently in a waitlist and beta phase. Features, availability, and terms of access are subject to change as we grow.",
    ],
  },
  {
    id: "user-accounts",
    heading: "User Accounts",
    paragraphs: [
      "To access most features of BANDHUU, you must create an account. You agree to provide accurate, complete, and current information during the registration process and to keep this information updated.",
      "You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to notify us immediately of any unauthorised use of your account.",
      "We reserve the right to suspend or terminate your account at our discretion if we believe you have violated these Terms, engaged in harmful behaviour toward other members, or if your account has been inactive for an extended period.",
    ],
  },
  {
    id: "user-conduct",
    heading: "User Conduct",
    paragraphs: [
      "BANDHUU is a community platform built on the principles of warmth, authenticity, and mutual support. Members are expected to interact with each other in good faith and with cultural respect.",
      "You agree not to use BANDHUU to harass, intimidate, or harm other members; spread misinformation; engage in commercial solicitation without prior approval; impersonate other individuals or entities; or violate any applicable law or regulation.",
      "We reserve the right to remove content and suspend accounts that violate these conduct standards. Egregious violations may result in permanent bans and, where legally appropriate, reporting to relevant authorities.",
    ],
  },
  {
    id: "content",
    heading: "Content",
    paragraphs: [
      "Members may submit content including profile information, community posts, event listings, and editorial contributions ('Member Content'). You retain ownership of your Member Content, but by submitting it, you grant BANDHUU a non-exclusive, royalty-free, worldwide licence to use, display, and distribute it in connection with our services.",
      "You are solely responsible for your Member Content and the consequences of posting it. BANDHUU does not endorse Member Content and expressly disclaims any liability arising from it.",
      "We may remove any Member Content at our discretion if we believe it violates these Terms, our community standards, or applicable law — without prior notice.",
    ],
  },
  {
    id: "privacy",
    heading: "Privacy",
    paragraphs: [
      "Your use of BANDHUU is also governed by our Privacy Policy, which is incorporated into these Terms by reference. By using BANDHUU, you consent to the collection and use of your information as described in the Privacy Policy.",
      "We treat member data with respect and never sell personal information to third parties. For full details, please review our Privacy Policy.",
    ],
  },
  {
    id: "termination",
    heading: "Termination",
    paragraphs: [
      "You may delete your BANDHUU account at any time through account settings. Upon deletion, your personal data will be removed within 30 days, subject to our data retention obligations.",
      "BANDHUU may suspend or terminate your access to the platform for violations of these Terms, or for any other reason, with or without notice. We will endeavour to provide notice where reasonable.",
    ],
  },
  {
    id: "disclaimer",
    heading: "Disclaimer",
    paragraphs: [
      "BANDHUU is provided 'as is' and 'as available' without any warranties of any kind, either express or implied. We do not warrant that the platform will be uninterrupted, error-free, or completely secure.",
      "BANDHUU does not warrant the accuracy, completeness, or usefulness of any content submitted by members. Any reliance you place on Member Content is strictly at your own risk.",
    ],
  },
  {
    id: "limitation-of-liability",
    heading: "Limitation of Liability",
    paragraphs: [
      "To the maximum extent permitted by applicable law, BANDHUU shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or in connection with your use of — or inability to use — our platform.",
      "Our total liability to you for any claims arising from your use of BANDHUU shall not exceed the amount you paid to BANDHUU in the twelve months preceding the claim (which, during our free beta phase, shall be zero).",
    ],
  },
  {
    id: "governing-law",
    heading: "Governing Law",
    paragraphs: [
      "These Terms shall be governed by and construed in accordance with the laws of India, without regard to its conflict of law provisions. Any disputes arising from these Terms or your use of BANDHUU shall be subject to the exclusive jurisdiction of the courts in Lucknow, Uttar Pradesh, India.",
      "For questions about these Terms, please contact us at legal@bandhuu.in.",
    ],
  },
];

export default function TermsPage() {
  return <LegalPage eyebrow="LEGAL" title="Terms of Service." lastUpdated="May 2024" sections={sections} />;
}
