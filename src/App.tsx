import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProblemSection } from './components/ProblemSection';
import { ComparisonPoster } from './components/ComparisonPoster';
import { CapabilitiesAndTech } from './components/CapabilitiesAndTech';
import { ValidationAndMilestones } from './components/ValidationAndMilestones';
import { RoadmapAndMarket } from './components/RoadmapAndMarket';
import { CollaborationAndContact } from './components/CollaborationAndContact';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedTopic, setSelectedTopic] = useState<string>('Industry Testing Support');
  const [focusSignal, setFocusSignal] = useState<number>(0);

  const handlePartnerClick = () => {
    setSelectedTopic('Industry Testing Support');
    setFocusSignal((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header onPartnerClick={handlePartnerClick} />

      <main className="flex-1">
        <HeroSection onPartnerClick={handlePartnerClick} />
        <ProblemSection />
        <ComparisonPoster />
        <CapabilitiesAndTech />
        <ValidationAndMilestones />
        <RoadmapAndMarket />
        <CollaborationAndContact
          selectedTopic={selectedTopic}
          onSelectTopic={setSelectedTopic}
          focusSignal={focusSignal}
        />
      </main>

      <Footer />
    </div>
  );
}
