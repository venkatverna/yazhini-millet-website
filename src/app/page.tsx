import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { WhyMillets } from "../components/WhyMillets";
import { ProductSection } from "../components/ProductSection";
import { ComboSection } from "../components/ComboSection";
import { TrustSection } from "../components/TrustSection";
import { StorySection } from "../components/StorySection";
import { CTASection } from "../components/CTASection";
import { WhatsAppFloat } from "../components/WhatsAppFloat";
import { Footer } from "../components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <WhyMillets />
      <ProductSection />
      <ComboSection />
      <TrustSection />
      <StorySection />
      <CTASection />
      <WhatsAppFloat />
      <Footer />
    </main>
  );
}