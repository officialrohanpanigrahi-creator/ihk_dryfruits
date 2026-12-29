import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StatementSection from "@/components/StatementSection";
import FeaturedSection from "@/components/FeaturedSection";
import FooterSection from "@/components/FooterSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1C140D]">
      <Navbar variant="transparent" />
      <main id="ihk-main-content" className="relative z-0">
        <Hero />
        <StatementSection />
        <FeaturedSection />
      </main>
      <FooterSection />
    </div>
  );
}
