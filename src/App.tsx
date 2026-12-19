import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CredentialsStrip } from './components/CredentialsStrip';
import { ServicesSection } from './components/ServicesSection';
import { ReviewsSection } from './components/ReviewsSection';
import { QuoteSection } from './components/QuoteSection';
import { AreasAndFooter } from './components/AreasAndFooter';
import type { ProjectType } from './data/siteData';

export default function App() {
  const [selectedProjectType, setSelectedProjectType] =
    useState<ProjectType | null>(null);
  const [selectedAreaNote, setSelectedAreaNote] = useState<string | null>(null);

  const scrollToQuote = () => {
    const quoteElement = document.getElementById('quote');
    if (quoteElement) {
      quoteElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectService = (projectType: ProjectType) => {
    setSelectedProjectType(projectType);
    scrollToQuote();
  };

  const handleSelectArea = (areaName: string) => {
    setSelectedAreaNote(areaName);
    scrollToQuote();
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar onQuoteClick={scrollToQuote} />
      <main>
        <Hero onQuoteClick={scrollToQuote} />
        <CredentialsStrip />
        <ServicesSection onSelectService={handleSelectService} />
        <ReviewsSection />
        <QuoteSection
          preselectedProjectType={selectedProjectType}
          preselectedAreaNote={selectedAreaNote}
        />
      </main>
      <AreasAndFooter onSelectArea={handleSelectArea} />
    </div>
  );
}
