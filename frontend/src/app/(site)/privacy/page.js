import LegalPage from "@/components/ui/LegalPage";

export const metadata = {
  title: "Privacy Policy | BANDHUU",
  description: "How BANDHUU collects, uses, and protects your personal information.",
};

const sections = [
  {
    id: "information-we-collect",
    heading: "Information We Collect",
    paragraphs: [
      "We collect information you provide directly to us when you register for an account, create or update your profile, submit forms, or otherwise interact with BANDHUU. This includes your name, email address, city of origin, current city of residence, and any interests or preferences you choose to share.",
      "We also collect information automatically when you use BANDHUU, including log data such as your IP address, browser type, pages visited, and the dates and times of your visits. We use cookies and similar tracking technologies to collect this information.",
      "If you choose to connect with other members or attend community events, we may collect information about those interactions, including the nature of your connections and your participation history.",
    ],
  },
  {
    id: "how-we-use-information",
    heading: "How We Use Your Information",
    paragraphs: [
      "We use the information we collect to provide, maintain, and improve our services — including facilitating connections between community members, personalising your experience based on your bond (origin city and current city), and organising community events.",
      "We may use your email address to send you information about new features, community updates, event invitations, and editorial stories. You may opt out of these communications at any time by clicking the unsubscribe link in any email.",
      "We use aggregated, anonymised data for research and to understand how our community is growing — never in a way that identifies individual members without their consent.",
    ],
  },
  {
    id: "information-sharing",
    heading: "Information Sharing",
    paragraphs: [
      "BANDHUU does not sell, rent, or share your personal information with third parties for their direct marketing purposes. Full stop.",
      "We may share your information with service providers who assist us in operating our platform — such as email delivery services, analytics providers, and hosting infrastructure. These providers are contractually obligated to use your data solely for the purpose of providing services to us.",
      "We may disclose your information if required to do so by law, or if we believe in good faith that such disclosure is necessary to protect the rights, property, or safety of BANDHUU, our members, or the public.",
    ],
  },
  {
    id: "data-retention",
    heading: "Data Retention",
    paragraphs: [
      "We retain your personal information for as long as your account is active or as needed to provide you with our services. If you request deletion of your account, we will delete or anonymise your personal data within 30 days, except where we are required to retain it for legal or regulatory purposes.",
      "Aggregated, anonymised data — from which you cannot be identified — may be retained indefinitely for research and platform improvement purposes.",
    ],
  },
  {
    id: "your-rights",
    heading: "Your Rights",
    paragraphs: [
      "You have the right to access, correct, update, or request deletion of your personal information. You can exercise these rights by logging into your account settings or contacting us directly at privacy@bandhuu.in.",
      "You have the right to object to or restrict the processing of your personal information in certain circumstances. You also have the right to data portability — to receive your personal data in a structured, machine-readable format.",
      "If you are located in the European Economic Area or United Kingdom, you have additional rights under applicable data protection law. Please contact us for more information.",
    ],
  },
  {
    id: "security",
    heading: "Security",
    paragraphs: [
      "We take the security of your personal information seriously. We implement appropriate technical and organisational measures to protect your data against unauthorised access, alteration, disclosure, or destruction.",
      "However, no method of transmission over the internet or method of electronic storage is 100% secure. While we strive to protect your personal information, we cannot guarantee its absolute security.",
    ],
  },
  {
    id: "cookies",
    heading: "Cookies",
    paragraphs: [
      "We use cookies and similar tracking technologies to collect information about your use of BANDHUU and to remember your preferences. Cookies are small data files stored on your device that help us improve your experience.",
      "You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of BANDHUU.",
      "We use both session cookies (which expire once you close your browser) and persistent cookies (which remain until you delete them or they expire) for various purposes including authentication, preferences, and analytics.",
    ],
  },
  {
    id: "changes",
    heading: "Changes to This Policy",
    paragraphs: [
      "We may update this Privacy Policy from time to time. When we do, we will revise the 'last updated' date at the top of this page and, where the changes are significant, provide a more prominent notice — including, for registered members, an email notification.",
      "We encourage you to review this Privacy Policy periodically to stay informed about how we are protecting your information.",
    ],
  },
  {
    id: "contact",
    heading: "Contact Us",
    paragraphs: [
      "If you have any questions about this Privacy Policy, or if you wish to exercise any of your rights in relation to your personal data, please contact us:",
      "Email: privacy@bandhuu.in | Post: BANDHUU, Lucknow, Uttar Pradesh, India",
      "We aim to respond to all legitimate requests within 30 days. If the request is particularly complex or you have made a number of requests, it may take us longer — in which case we will keep you informed.",
    ],
  },
];

export default function PrivacyPage() {
  return <LegalPage eyebrow="LEGAL" title="Privacy Policy." lastUpdated="May 2024" sections={sections} />;
}
