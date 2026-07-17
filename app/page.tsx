import { ClientRangeSection } from "@/components/homepage/ClientRangeSection";
import { ContactSection } from "@/components/homepage/ContactSection";
import { ExamplesSection } from "@/components/homepage/ExamplesSection";
import { HeroSection } from "@/components/homepage/HeroSection";
import { ProcessSection } from "@/components/homepage/ProcessSection";
import { ProductionSection } from "@/components/homepage/ProductionSection";
import { ServicesSection } from "@/components/homepage/ServicesSection";
import { StudioSection } from "@/components/homepage/StudioSection";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ClientRangeSection />
        <ServicesSection />
        <StudioSection />
        <ExamplesSection />
        <ProductionSection />
        <ProcessSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
