import BeforeAfterSection from "@/components/BeforeAfterSection";
import BookingSection from "@/components/BookingSection";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import Navbar from "@/components/Navbar";
import ServicesTrack from "@/components/ServicesTrack";
import SpecialistsSection from "@/components/SpecialistsSection";
import TopMarquee from "@/components/TopMarquee";
import WhatsAppFab from "@/components/WhatsAppFab";

export default function Home() {
  return (
    <>
      <TopMarquee />
      <Navbar />
      <main>
        <HeroSection />
        <ServicesTrack />
        <SpecialistsSection />
        <BeforeAfterSection />
        <HowItWorksSection />
        <FaqSection />
        <BookingSection />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
