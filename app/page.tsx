import { AboutSection } from "@/components/homepage/AboutSection";
import { ContactSection } from "@/components/homepage/ContactSection";
import { HeroSection } from "@/components/homepage/HeroSection";
import { ProcessSection } from "@/components/homepage/ProcessSection";
import { ProjectSection } from "@/components/homepage/ProjectSection";
import { StudioSection } from "@/components/homepage/StudioSection";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ProjectSection />
        <StudioSection />
        <AboutSection />
        <ProcessSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
