"use client";

import { useEffect, useState } from "react";

import { ContactSection } from "@/components/portfolio/contact-section";
import { Footer } from "@/components/portfolio/footer";
import { Hero } from "@/components/portfolio/hero";
import { Navbar } from "@/components/portfolio/navbar";
import { ProjectsSection } from "@/components/portfolio/projects-section";
import { ServicesSection } from "@/components/portfolio/services-section";
import { SkillsSection } from "@/components/portfolio/skills-section";

const observedSections = ["home", "skills", "projects", "contact"] as const;

export function PortfolioPage() {
  const [activeSection, setActiveSection] =
    useState<(typeof observedSections)[number]>("home");

  useEffect(() => {
    const sectionElements = observedSections
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleSections[0]) {
          setActiveSection(visibleSections[0].target.id as (typeof observedSections)[number]);
        }
      },
      {
        threshold: [0.2, 0.35, 0.55],
        rootMargin: "-25% 0px -45% 0px",
      },
    );

    sectionElements.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative overflow-x-clip">
      <Navbar activeSection={activeSection} />
      <main>
        <Hero />
        <SkillsSection />
        <ProjectsSection />
        <ServicesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
