import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { CybersecuritySection } from "@/features/cybersecurity/cybersecurity-section";
import { FinalCta } from "@/features/final-cta/final-cta";
import { HeroSection } from "@/features/hero/hero-section";
import { ShowcaseSection } from "@/features/showcase/showcase-section";
import { ServicesSection } from "@/features/services/services-section";
import { StorySection } from "@/features/story/story-section";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <StorySection />
        <ShowcaseSection />
        <CybersecuritySection />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
