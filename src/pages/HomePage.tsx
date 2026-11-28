import React from 'react';
import { ProjectFAQ, MobileProjectBar } from '../components/home/ProjectFAQ';
import { Hero } from '../components/home/Hero';
import { AboutIntroduction } from '../components/home/AboutIntroduction';
import { SelectedWork } from '../components/home/SelectedWork';
import { BeforeAfterSection } from '../components/home/BeforeAfterSection';
import { ServicesSection } from '../components/home/ServicesSection';
import { PackagesSection } from '../components/home/PackagesSection';
import { ProcessSection } from '../components/home/ProcessSection';
import { ResultsSection } from '../components/home/ResultsSection';
import { TestimonialsSection } from '../components/home/TestimonialsSection';
import { ContactCTA } from '../components/home/ContactCTA';

export const HomePage: React.FC = () => {
  return (
    <div className="relative">
      <Hero />
      <AboutIntroduction />
      <SelectedWork />
      <BeforeAfterSection />
      <ServicesSection />
      <PackagesSection />
      <ProcessSection />
      <ResultsSection />
      <TestimonialsSection />
      <ProjectFAQ />
      <ContactCTA />
      <MobileProjectBar />
    </div>
  );
};
