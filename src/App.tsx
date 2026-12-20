import React, { Suspense, lazy, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { AlertCircle, ArrowRight, FlaskConical } from 'lucide-react';
import { ActiveTab } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { MolecularBackground } from './components/MolecularBackground';
import { TestSearchModal } from './components/TestSearchModal';
import { BiochemLabAtmosphere } from './components/BiochemLabAtmosphere';

import { LAB_REFERENCE_CATALOG } from './data/labReferenceData';
import {
  applyDocumentSeo,
  buildTabUrl,
  resolveRouteFromLocation,
} from './utils/seo';

// Core fast initial & common views
import { TabHomePage } from './components/tabs/TabHomePage';
import { TabTestGuide } from './components/tabs/TabTestGuide';
import { TabPreparationGuide } from './components/tabs/TabPreparationGuide';
import { TabOrganBasedTests } from './components/tabs/TabOrganBasedTests';
import { TabPanelLogic } from './components/tabs/TabPanelLogic';
import { TabTumorMarkers } from './components/tabs/TabTumorMarkers';
import { TabAboutDoctor } from './components/tabs/TabAboutDoctor';

// Lazy-loaded heavy modules (3D scene + 7 professional interactive studios)
const TabWhatIsClinicalBiochem = lazy(() =>
  import('./components/tabs/TabWhatIsClinicalBiochem').then((m) => ({
    default: m.TabWhatIsClinicalBiochem,
  }))
);
const TabWhyResultsChanged = lazy(() =>
  import('./components/tabs/TabWhyResultsChanged').then((m) => ({
    default: m.TabWhyResultsChanged,
  }))
);
const TabBehindTheScenesLab = lazy(() =>
  import('./components/tabs/TabBehindTheScenesLab').then((m) => ({
    default: m.TabBehindTheScenesLab,
  }))
);
const TabInterferenceAtlas = lazy(() =>
  import('./components/tabs/TabInterferenceAtlas').then((m) => ({
    default: m.TabInterferenceAtlas,
  }))
);
const TabClinicalCalculators = lazy(() =>
  import('./components/tabs/TabClinicalCalculators').then((m) => ({
    default: m.TabClinicalCalculators,
  }))
);
const TabTherapeuticDrugMonitoring = lazy(() =>
  import('./components/tabs/TabTherapeuticDrugMonitoring').then((m) => ({
    default: m.TabTherapeuticDrugMonitoring,
  }))
);
const TabTestSelectionGuide = lazy(() =>
  import('./components/tabs/TabTestSelectionGuide').then((m) => ({
    default: m.TabTestSelectionGuide,
  }))
);
const TabReferenceIntervalLab = lazy(() =>
  import('./components/tabs/TabReferenceIntervalLab').then((m) => ({
    default: m.TabReferenceIntervalLab,
  }))
);
const TabSpecialistHub = lazy(() =>
  import('./components/tabs/TabSpecialistHub').then((m) => ({
    default: m.TabSpecialistHub,
  }))
);

const VALID_TEST_IDS = new Set(LAB_REFERENCE_CATALOG.map((t) => t.id));

function getCurrentRoute() {
  if (typeof window === 'undefined') {
    return {
      tab: 'ana-sayfa' as ActiveTab,
      testId: 'alt',
      searchQuery: '',
      isUnknownRoute: false,
      routeMode: 'clean' as const,
    };
  }
  return resolveRouteFromLocation(window.location.pathname, window.location.search, VALID_TEST_IDS);
}

const ModuleLoadingFallback: React.FC = () => (
  <div className="bg-white rounded-3xl border border-slate-200 p-10 text-center space-y-2 shadow-xs">
    <FlaskConical className="w-8 h-8 text-cyan-600 mx-auto animate-pulse" />
    <p className="text-xs font-semibold text-slate-600">Klinik biyokimya modülü yükleniyor...</p>
  </div>
);

export default function App() {
  const initialRoute = getCurrentRoute();
  const [activeTab, setActiveTab] = useState<ActiveTab>(initialRoute.tab);
  const [selectedTestId, setSelectedTestId] = useState<string>(initialRoute.testId);
  const [initialSearchQuery, setInitialSearchQuery] = useState<string>(initialRoute.searchQuery);
  const [isUnknownRoute, setIsUnknownRoute] = useState<boolean>(initialRoute.isUnknownRoute);
  const [routeMode, setRouteMode] = useState<'clean' | 'legacy'>(initialRoute.routeMode);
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

  // Sync browser Back/Forward navigation with clean & legacy routes
  useEffect(() => {
    const handlePopState = () => {
      const route = getCurrentRoute();
      setActiveTab(route.tab);
      setSelectedTestId(route.testId);
      setInitialSearchQuery(route.searchQuery);
      setIsUnknownRoute(route.isUnknownRoute);
      setRouteMode(route.routeMode);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update SEO metadata & canonical without conflicting with static HTML or clobbering legacy query URLs
  useEffect(() => {
    const currentTest =
      activeTab === 'tahlil-rehberi'
        ? LAB_REFERENCE_CATALOG.find((t) => t.id === selectedTestId) || null
        : null;

    applyDocumentSeo(activeTab, currentTest, {
      isUnknownRoute,
      preserveLegacyCanonical: routeMode === 'legacy',
      currentSearch: typeof window !== 'undefined' ? window.location.search : '',
    });
  }, [activeTab, selectedTestId, isUnknownRoute, routeMode]);

  const navigateToTab = (tab: ActiveTab) => {
    setIsUnknownRoute(false);
    setRouteMode('clean');
    setActiveTab(tab);
    const nextUrl = buildTabUrl(tab, tab === 'tahlil-rehberi' ? selectedTestId : undefined);
    if (window.location.pathname !== nextUrl || window.location.search) {
      window.history.pushState(null, '', nextUrl);
    }
  };

  const handleOpenTestInGuide = (testId: string) => {
    setIsUnknownRoute(false);
    setRouteMode('clean');
    setSelectedTestId(testId);
    setInitialSearchQuery('');
    setActiveTab('tahlil-rehberi');
    const nextUrl = buildTabUrl('tahlil-rehberi', testId);
    if (window.location.pathname !== nextUrl || window.location.search) {
      window.history.pushState(null, '', nextUrl);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-slate-50 relative selection:bg-cyan-500 selection:text-white bg-lab-grid">
        <MolecularBackground />

        <Navbar
          activeTab={activeTab}
          onTabChange={navigateToTab}
          onOpenSearch={() => setIsSearchOpen(true)}
        />

        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-7 relative z-10 space-y-5">
          <BiochemLabAtmosphere />

          {isUnknownRoute ? (
            <section className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 text-center space-y-5 shadow-md">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
                <AlertCircle className="w-6 h-6" />
              </div>
              <div className="space-y-2 max-w-xl mx-auto">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Aradığınız Sayfa Bulunamadı (404)
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Girdiğiniz adres veya test kodu geçersiz ya da taşınmış olabilir. Ana sayfaya dönebilir
                  veya 86 testlik Tahlil Rehberinden arama yapabilirsiniz.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => navigateToTab('ana-sayfa')}
                  className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800"
                >
                  Ana Sayfaya Dön
                </button>
                <button
                  type="button"
                  onClick={() => navigateToTab('tahlil-rehberi')}
                  className="px-5 py-2.5 rounded-xl bg-cyan-600 text-white text-xs font-bold hover:bg-cyan-500 inline-flex items-center gap-1.5"
                >
                  <span>Tahlil Rehberi ({LAB_REFERENCE_CATALOG.length} Test)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </section>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
              >
                <Suspense fallback={<ModuleLoadingFallback />}>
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
                        setIsUnknownRoute(false);
                        setRouteMode('clean');
                        setSelectedTestId(id);
                        const nextUrl = buildTabUrl('tahlil-rehberi', id);
                        if (window.location.pathname !== nextUrl || window.location.search) {
                          window.history.pushState(null, '', nextUrl);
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
                  {activeTab === 'interferans-atlasi' && (
                    <TabInterferenceAtlas onOpenTest={handleOpenTestInGuide} />
                  )}
                  {activeTab === 'hesaplayicilar' && <TabClinicalCalculators />}
                  {activeTab === 'ilac-duzeyi' && <TabTherapeuticDrugMonitoring />}
                  {activeTab === 'test-secimi' && (
                    <TabTestSelectionGuide
                      onOpenTest={handleOpenTestInGuide}
                      onNavigate={(tab) => {
                        navigateToTab(tab);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                    />
                  )}
                  {activeTab === 'referans-lab' && (
                    <TabReferenceIntervalLab onOpenTest={handleOpenTestInGuide} />
                  )}
                  {activeTab === 'uzman-hub' && (
                    <TabSpecialistHub
                      onNavigate={(tab) => {
                        navigateToTab(tab);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      onOpenTest={handleOpenTestInGuide}
                    />
                  )}
                  {activeTab === 'hakkimizda' && (
                    <TabAboutDoctor
                      onNavigate={(tab) => {
                        navigateToTab(tab);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                    />
                  )}
                </Suspense>
              </motion.div>
            </AnimatePresence>
          )}
        </main>

        <Footer onTabChange={navigateToTab} />

        <TestSearchModal
          isOpen={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
          onOpenInGuide={handleOpenTestInGuide}
        />
      </div>
    </MotionConfig>
  );
}
