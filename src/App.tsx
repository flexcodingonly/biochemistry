import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ActiveTab } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { MolecularBackground } from './components/MolecularBackground';
import { TestSearchModal } from './components/TestSearchModal';
import { BiochemLabAtmosphere } from './components/BiochemLabAtmosphere';

// All 9 Clinical & Interactive Tabs
import { TabWhatIsClinicalBiochem } from './components/tabs/TabWhatIsClinicalBiochem';
import { TabTestGuide } from './components/tabs/TabTestGuide';
import { TabPreparationGuide } from './components/tabs/TabPreparationGuide';
import { TabOrganBasedTests } from './components/tabs/TabOrganBasedTests';
import { TabPanelLogic } from './components/tabs/TabPanelLogic';
import { TabTumorMarkers } from './components/tabs/TabTumorMarkers';
import { TabWhyResultsChanged } from './components/tabs/TabWhyResultsChanged';
import { TabBehindTheScenesLab } from './components/tabs/TabBehindTheScenesLab';
import { TabAboutDoctor } from './components/tabs/TabAboutDoctor';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('ne-yapar');
  const [selectedTestId, setSelectedTestId] = useState<string>('alt');
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);

  // Global Ctrl+K / Cmd+K quick test search shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleOpenTestInGuide = (testId: string) => {
    setSelectedTestId(testId);
    setActiveTab('tahlil-rehberi');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 relative selection:bg-cyan-500 selection:text-white bg-lab-grid">
      {/* 3D molecular background with floating atoms and chemical formulas */}
      <MolecularBackground />

      {/* Main Top Navigation */}
      <Navbar
        activeTab={activeTab}
        onTabChange={(tab) => setActiveTab(tab)}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      {/* Main Page Body Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-7 relative z-10 space-y-5">
        {/* Compact Laboratory Environment & Instrument Strip */}
        <BiochemLabAtmosphere />

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            {activeTab === 'ne-yapar' && (
              <TabWhatIsClinicalBiochem
                onNavigate={(tab) => {
                  setActiveTab(tab);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onOpenTest={handleOpenTestInGuide}
              />
            )}
            {activeTab === 'tahlil-rehberi' && (
              <TabTestGuide
                initialTestId={selectedTestId}
                onSelectTestExternal={(id) => setSelectedTestId(id)}
              />
            )}
            {activeTab === 'hazirlik-rehberi' && <TabPreparationGuide />}
            {activeTab === 'organ-tahlilleri' && <TabOrganBasedTests />}
            {activeTab === 'panel-mantigi' && <TabPanelLogic />}
            {activeTab === 'tumor-belirtecleri' && <TabTumorMarkers />}
            {activeTab === 'neden-degisti' && <TabWhyResultsChanged />}
            {activeTab === 'perde-arkasi' && <TabBehindTheScenesLab />}
            {activeTab === 'hakkimizda' && <TabAboutDoctor />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Simplified, elegant medical footer with mandated disclaimer */}
      <Footer onTabChange={(tab) => setActiveTab(tab)} />

      {/* Quick Search Modal */}
      <TestSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onOpenInGuide={handleOpenTestInGuide}
      />
    </div>
  );
}
