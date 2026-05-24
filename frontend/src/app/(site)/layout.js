import MobileNav from "@/components/layout/MobileNav";
import Sidebar from "@/components/layout/Sidebar";

export default function SiteLayout({ children }) {
  return (
    <>
      <div className="bg-noise" aria-hidden="true" />
      <MobileNav />
      <div className="flex flex-col lg:flex-row min-h-screen relative w-full">
        <Sidebar />
        <main className="flex-1 flex flex-col relative min-w-0 bg-background">
          {children}
        </main>
      </div>
    </>
  );
}
