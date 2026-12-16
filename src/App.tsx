import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ActiveTab } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { MolecularBackground } from './components/MolecularBackground';
import { TestSearchModal } from './components/TestSearchModal';
import { BiochemLabAtmosphere } from './components/BiochemLabAtmosphere';

import { LAB_REFERENCE_CATALOG } from './data/labReferenceData';
import { applyDocumentSeo, buildTabUrl, TAB_SEO_MAP } from './utils/seo';

// All Clinical & Interactive Tabs
import { TabHomePage } from './components/tabs/TabHomePage';
import { TabWhatIsClinicalBiochem } from './components/tabs/TabWhatIsClinicalBiochem';
import { TabTestGuide } from './components/tabs/TabTestGuide';
import { TabPreparationGuide } from './components/tabs/TabPreparationGuide';
import { TabOrganBasedTests } from './components/tabs/TabOrganBasedTests';
import { TabPanelLogic } from './components/tabs/TabPanelLogic';
import { TabTumorMarkers } from './components/tabs/TabTumorMarkers';
import { TabWhyResultsChanged } from './components/tabs/TabWhyResultsChanged';
import { TabBehindTheScenesLab } from './components/tabs/TabBehindTheScenesLab';
import { TabAboutDoctor } from './components/tabs/TabAboutDoctor';

function isValidTab(value: string | null): value is ActiveTab {
  return Boolean(value && value in TAB_SEO_MAP);
}

function getInitialRouteState(): {
  tab: ActiveTab;
  testId: string;
  searchQuery: string;
} {
  if (typeof window === 'undefined') {
    return { tab: 'ana-sayfa', testId: 'alt', searchQuery: '' };
  }
  const params = new URLSearchParams(window.location.search);
  const sekmeParam = params.get('sekme');
  const testParam = params.get('test');
  const queryParam = params.get('q') || '';

  const matchedTest = testParam
    ? LAB_REFERENCE_CATALOG.find((t) => t.id === testParam)
    : undefined;

  let tab: ActiveTab = 'ana-sayfa';
  if (isValidTab(sekmeParam)) {
    tab = sekmeParam;
  } else if (matchedTest || queryParam) {
    tab = 'tahlil-rehberi';
  }

  return {
    tab,
    testId: matchedTest ? matchedTest.id : 'alt',
    searchQuery: queryParam,
  };
}

export default function App() {
  const initialRoute = getInitialRouteState();
  const [activeTab, setActiveTab] = useState<ActiveTab>(initialRoute.tab);
  const [selectedTestId, setSelectedTestId] = useState<string>(initialRoute.testId);
  const [initialSearchQuery, setInitialSearchQuery] = useState<string>(initialRoute.searchQuery);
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

  // Sync browser Back/Forward navigation with tab & test state
  useEffect(() => {
    const handlePopState = () => {
      const route = getInitialRouteState();
      setActiveTab(route.tab);
      setSelectedTestId(route.testId);
      setInitialSearchQuery(route.searchQuery);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update document title, meta tags, canonical URL, and Schema.org JSON-LD per tab & test
  useEffect(() => {
    const currentTest =
      activeTab === 'tahlil-rehberi'
        ? LAB_REFERENCE_CATALOG.find((t) => t.id === selectedTestId) || null
        : null;

    applyDocumentSeo(activeTab, currentTest);

    const nextQuery = buildTabUrl(activeTab, currentTest?.id);
    const currentHref = window.location.pathname + window.location.search;
    const targetHref =
      nextQuery === './' ? window.location.pathname : `${window.location.pathname}${nextQuery}`;
    if (currentHref !== targetHref && !window.location.search.includes('q=')) {
      window.history.replaceState(null, '', targetHref);
    }
  }, [activeTab, selectedTestId]);

  const navigateToTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    const nextQuery = buildTabUrl(tab, tab === 'tahlil-rehberi' ? selectedTestId : undefined);
    const targetHref =
      nextQuery === './' ? window.location.pathname : `${window.location.pathname}${nextQuery}`;
    if (window.location.pathname + window.location.search !== targetHref) {
      window.history.pushState(null, '', targetHref);
    }
  };

  const handleOpenTestInGuide = (testId: string) => {
    setSelectedTestId(testId);
    setInitialSearchQuery('');
    setActiveTab('tahlil-rehberi');
    const nextQuery = buildTabUrl('tahlil-rehberi', testId);
    const targetHref = `${window.location.pathname}${nextQuery}`;
    if (window.location.pathname + window.location.search !== targetHref) {
      window.history.pushState(null, '', targetHref);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 relative selection:bg-cyan-500 selection:text-white bg-lab-grid">
      {/* 3D molecular background with floating atoms and chemical formulas */}
      <MolecularBackground />

      {/* Main Top Navigation */}
      <Navbar
        activeTab={activeTab}
        onTabChange={navigateToTab}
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
            {activeTab === 'ana-sayfa' && (
              <TabHomePage
                onNavigate={(tab) => {
                  navigateToTab(tab);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onOpenTest={handleOpenTestInGuide}
              />
            )}
            {activeTab === 'ne-yapar' && (
              <TabWhatIsClinicalBiochem
                onNavigate={(tab) => {
                  navigateToTab(tab);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onOpenTest={handleOpenTestInGuide}
              />
            )}
            {activeTab === 'tahlil-rehberi' && (
              <TabTestGuide
                initialTestId={selectedTestId}
                initialSearchQuery={initialSearchQuery}
                onSelectTestExternal={(id) => {
                  setSelectedTestId(id);
                  const nextQuery = buildTabUrl('tahlil-rehberi', id);
                  const targetHref = `${window.location.pathname}${nextQuery}`;
                  if (window.location.pathname + window.location.search !== targetHref) {
                    window.history.pushState(null, '', targetHref);
                  }
                }}
              />
            )}
            {activeTab === 'hazirlik-rehberi' && <TabPreparationGuide />}
            {activeTab === 'organ-tahlilleri' && <TabOrganBasedTests />}
            {activeTab === 'panel-mantigi' && <TabPanelLogic />}
            {activeTab === 'tumor-belirtecleri' && <TabTumorMarkers />}
            {activeTab === 'neden-degisti' && <TabWhyResultsChanged />}
            {activeTab === 'perde-arkasi' && <TabBehindTheScenesLab />}
            {activeTab === 'hakkimizda' && (
              <TabAboutDoctor
                onNavigate={(tab) => {
                  navigateToTab(tab);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Simplified, elegant medical footer with mandated disclaimer */}
      <Footer onTabChange={navigateToTab} />

      {/* Quick Search Modal */}
      <TestSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onOpenInGuide={handleOpenTestInGuide}
      />
    </div>
  );
}
