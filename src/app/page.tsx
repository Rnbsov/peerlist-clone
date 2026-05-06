import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProfileSection } from "@/components/ProfileSection";
import { FeatureCards } from "@/components/FeatureCards";
import { ProductSections } from "@/components/ProductSections";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ProfileSection />
        <FeatureCards />
        <ProductSections />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
