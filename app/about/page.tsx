import Navbar from "@/components/Navbar";
import AboutTimeline from "@/components/AboutTimeline";
import AboutCarousel from "@/components/AboutCarousel";
import AboutNarrative from "@/components/AboutNarrative";
import FooterSection from "@/components/FooterSection";
import {
  IHK_ABOUT_NARRATIVES,
  IHK_QUALITY_STAGES,
  IHK_STORE_CAROUSEL_SLIDES,
} from "@/lib/ihk-data";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1C140D]">
      <Navbar variant="solid" />
      <main id="ihk-main-content" className="-mt-[1px]">
        {/* Deep Roasted Espresso Page Topper + Boutique Storefront Showcase */}
        <section
          data-testid="ihk-about-topper"
          className="relative mb-[110px] w-full px-[16px] min-[600px]:px-[var(--wh-root-padding)] pt-[44px] pb-[44px] min-[600px]:pt-[56px] min-[600px]:pb-[48px] min-[1080px]:pt-[64px] min-[1080px]:pb-[48px] text-[#FAF7F2]"
          style={{
            backgroundColor: "#1C140D",
            backgroundImage: "linear-gradient(0deg, #1C140D 24.28%, #2B1F14 100%)",
          }}
        >
          <div className="mx-auto w-full max-w-[1080px] text-center">
            <p className="font-nord m-0 mb-[10px] text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C88A2E]">
              International Hare Krishna Dryfruit · Bhubaneswar
            </p>
            <h1 className="font-instrument-serif m-0 text-center text-[45.1875px] min-[600px]:text-[62.512px] min-[1200px]:text-[82.04px] font-normal leading-[1.08] tracking-[1.2px] text-[#FAF7F2]">
              IHK Dryfruits
            </h1>
            <div className="relative z-[4] mt-[36px] -mb-[92px]">
              <figure className="m-0 text-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/store-interior.jpg"
                  alt="Interior of International Hare Krishna Dryfruit boutique in Chandrasekharpur, Bhubaneswar"
                  width={1920}
                  height={1080}
                  className="mx-auto block aspect-[16/9] h-auto w-full max-w-[1080px] border border-[#E4D9C8] object-cover shadow-md"
                />
              </figure>
            </div>
          </div>
        </section>

        {/* Interactive 7-Step Quality Process Timeline */}
        <AboutTimeline
          heading="Our 7-Step Quality & Sourcing Process"
          items={IHK_QUALITY_STAGES}
          testId="ihk-about-timeline-stages"
          minCardHeight={520}
        />

        {/* Store & Orchard Gallery 3D Carousel */}
        <AboutCarousel
          heading="Explore Our Chandrasekharpur Flagship & Vaults"
          slides={IHK_STORE_CAROUSEL_SLIDES}
        />

        {/* Vision, Purity Promise & Store Highlights */}
        <AboutNarrative sections={IHK_ABOUT_NARRATIVES} />
      </main>
      <FooterSection />
    </div>
  );
}
