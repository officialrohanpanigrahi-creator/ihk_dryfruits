import Navbar from "@/components/Navbar";
import ContactHeader from "@/components/ContactHeader";
import ContactForm from "@/components/ContactForm";
import FooterSection from "@/components/FooterSection";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1C140D]">
      <Navbar variant="solid" />
      <main id="ihk-main-content" className="-mt-[1px]">
        <ContactHeader />
        <ContactForm />
      </main>
      <FooterSection />
    </div>
  );
}
