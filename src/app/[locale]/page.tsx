import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { BestSellerSection } from "@/components/sections/BestSellerSection";
import { FeedbackSection } from "@/components/sections/FeedbackSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <WhyChooseUsSection />
        <BestSellerSection />
        <FeedbackSection />
      </main>
      <Footer />
    </>
  );
}
