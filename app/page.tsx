import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StatementSection from "@/components/StatementSection";
import FeaturedSection from "@/components/FeaturedSection";
import FooterSection from "@/components/FooterSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-[#293340]">
      <Navbar />
      <main id="wp--skip-link--target" className="site-content relative z-0">
        <Hero />
        <StatementSection />
        <FeaturedSection />
      </main>
      <FooterSection />
    </div>
  );
}
