import { AboutSection } from "@/components/homepage/AboutSection";
import { AudienceSection } from "@/components/homepage/AudienceSection";
import { ContactSection } from "@/components/homepage/ContactSection";
import { HeroSection } from "@/components/homepage/HeroSection";
import { ProcessSection } from "@/components/homepage/ProcessSection";
import { ProjectSection } from "@/components/homepage/ProjectSection";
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
        <ProcessSection />
        <ServicesSection />
        <ProjectSection />
        <AboutSection />
        <StudioSection />
        <AudienceSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
