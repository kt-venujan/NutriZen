import { OrderModalProvider } from "@/components/OrderModal";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import WhatsInsideSection from "@/components/WhatsInsideSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import WhoWeServeSection from "@/components/WhoWeServeSection";
import DeliveryProcessSection from "@/components/DeliveryProcessSection";
import FoodSafetySection from "@/components/FoodSafetySection";
import OrderCtaSection from "@/components/OrderCtaSection";
import Footer from "@/components/Footer";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import LoadingScreen from "@/components/LoadingScreen";

export default function Home() {
  return (
    <OrderModalProvider>
      <LoadingScreen />
      <div className="flex min-h-screen flex-col bg-white text-slate-800">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <HowItWorksSection />
          <WhatsInsideSection />
          <WhyChooseUsSection />
          <WhoWeServeSection />
          <DeliveryProcessSection />
          <FoodSafetySection />
          <OrderCtaSection />
        </main>
        <Footer />
        <ScrollToTopButton />
      </div>
    </OrderModalProvider>
  );
}
