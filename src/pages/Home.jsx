import { Navbar } from "../components/Navbar";
import { StarBackground } from "@/components/StarBackground";
import { CursorGlow } from "../components/CursorGlow";
import { HeroSection } from "../components/HeroSection";
import { AboutSection } from "../components/AboutSection";
import { SkillsSection } from "../components/SkillsSection";
import { CertificationsSection } from "../components/CertificationsSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { ResumeSection } from "../components/ResumeSection";
import { ContactSection } from "../components/ContactSection";
import { Footer } from "../components/Footer";
import { RevealOnScroll } from "../components/RevealOnScroll";

export const Home = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">

      {/* Background Effects */}
      <StarBackground />
      <CursorGlow />
      {/* Navbar */}
      <Navbar />
      {/* Main Content */}
      <main>
        <HeroSection />

        <RevealOnScroll>
          <AboutSection />
        </RevealOnScroll>

        <RevealOnScroll>
          <SkillsSection />
        </RevealOnScroll>

        <RevealOnScroll>
          <CertificationsSection />
        </RevealOnScroll>

        <RevealOnScroll>
          <ProjectsSection />
        </RevealOnScroll>

        <RevealOnScroll>
          <ResumeSection />
        </RevealOnScroll>

        <RevealOnScroll>
          <ContactSection />
        </RevealOnScroll>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};