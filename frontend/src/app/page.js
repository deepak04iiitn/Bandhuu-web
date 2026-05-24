import MobileNav from "@/components/layout/MobileNav";
import Sidebar from "@/components/layout/Sidebar";
import HeroSection from "@/components/sections/HeroSection";
import NarrativeSection from "@/components/sections/NarrativeSection";
import WaitlistCTA from "@/components/sections/WaitlistCTA";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      {/* Film-grain noise overlay */}
      <div className="bg-noise" aria-hidden="true" />

      {/* Mobile sticky nav */}
      <MobileNav />

      {/* Page shell: sidebar + scrollable main canvas */}
      <div className="flex flex-col lg:flex-row min-h-screen relative w-full">
        <Sidebar />

        <main className="flex-1 flex flex-col relative min-w-0 bg-background">
          <HeroSection />
          <NarrativeSection />
          <WaitlistCTA />
          <Footer />
        </main>
      </div>
    </>
  );
}
