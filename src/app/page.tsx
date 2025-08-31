"use client";

import dynamic from "next/dynamic";
import { Navigation } from "../components/navigation";
import { HeroSection } from "../components/hero-section";
import { ServicesSection } from "../components/services-section";
import { PortfolioSection } from "../components/portfolio-section";
import { CreativeCollage } from "../components/creative-collage";
import { AboutSection } from "../components/about-section";
import { ContactSection } from "../components/contact-section";
import Footer from "../components/footer";

// Dynamic import
const AnimatedBackground = dynamic(
  () => import("../components/animated-background").then(mod => mod.AnimatedBackground),
  { ssr: false }
);

export default function HomePage() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-slate-900 overflow-x-hidden">
      <AnimatedBackground />
      <Navigation onSectionClick={scrollToSection} />
      <HeroSection onSectionClick={scrollToSection} />
      <ServicesSection onSectionClick={scrollToSection} />
      <PortfolioSection />
      <CreativeCollage />
      <AboutSection />
      <ContactSection />
      <Footer />
    </div>
  );
} 