import BeforeAfterSection from "@/components/BeforeAfterSection";
import ContactQuestionSection from "@/components/ContactQuestionSection";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";
import GoogleReviewsSection from "@/components/GoogleReviewsSection";
import HeroSection from "@/components/HeroSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import LocationSection from "@/components/LocationSection";
import LogoIntroOverlay from "@/components/LogoIntroOverlay";
import Navbar from "@/components/Navbar";
import ServicesTrack from "@/components/ServicesTrack";
import SpecialistsSection from "@/components/SpecialistsSection";
import TopMarquee from "@/components/TopMarquee";
import WhatsAppFab from "@/components/WhatsAppFab";

export default function Home() {
  return (
    <>
      <LogoIntroOverlay />
      <TopMarquee />
      <Navbar />
      <main>
        <HeroSection />
        <ServicesTrack />
        <SpecialistsSection />
        <BeforeAfterSection />
        <LocationSection />
        <GoogleReviewsSection />
        <HowItWorksSection />
        <FaqSection />
        <ContactQuestionSection />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
