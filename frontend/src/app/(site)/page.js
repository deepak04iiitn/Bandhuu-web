import HeroSection from "@/components/sections/HeroSection";
import NarrativeSection from "@/components/sections/NarrativeSection";
import WaitlistCTA from "@/components/sections/WaitlistCTA";
import Footer from "@/components/sections/Footer";

export const metadata = {
  title: "BANDHUU — Your city. Your people. Your bond.",
  description:
    "A curated network for those who move. Reconnect with the cultural nuances of home, wherever you are.",
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <NarrativeSection />
      <WaitlistCTA />
      <Footer />
    </>
  );
}
