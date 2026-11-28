import { useState } from 'react';
import { BoutiqueSection } from './components/BoutiqueSection';
import { CollectionsSection } from './components/CollectionsSection';
import { Footer } from './components/Footer';
import { GoldenShootingStars } from './components/GoldenShootingStars';
import { Header } from './components/Header';
import { HeritageSection } from './components/HeritageSection';
import { Hero } from './components/Hero';
import { PieceDetailModal } from './components/PieceDetailModal';
import { CollectionCategory, MaisonPiece } from './data/maisonData';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CollectionCategory>('all');
  const [selectedPiece, setSelectedPiece] = useState<MaisonPiece | null>(null);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleVisitBoutiqueFromModal = () => {
    setSelectedPiece(null);
    scrollToSection('boutique');
  };

  return (
    <div className="relative min-h-screen bg-[#09090B] text-[#F4F1EA]">
      <GoldenShootingStars />

      <div className="relative z-10">
        <Header onVisitBoutique={() => scrollToSection('boutique')} />

        <main>
          <Hero
            onExploreCollections={() => scrollToSection('collections')}
            onVisitBoutique={() => scrollToSection('boutique')}
          />

          <CollectionsSection
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            onSelectPiece={setSelectedPiece}
            onVisitBoutique={() => scrollToSection('boutique')}
          />

          <HeritageSection />

          <BoutiqueSection />
        </main>

        <Footer />
      </div>

      <PieceDetailModal
        piece={selectedPiece}
        onClose={() => setSelectedPiece(null)}
        onVisitBoutique={handleVisitBoutiqueFromModal}
      />
    </div>
  );
}
