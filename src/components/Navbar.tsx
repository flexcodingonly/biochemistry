import React, { useEffect, useRef, useState } from 'react';
import { ActiveTab } from '../types';
import { LAB_REFERENCE_CATALOG } from '../data/labReferenceData';
import { buildTabUrl } from '../utils/seo';
import {
  Atom,
  Award,
  Beaker,
  Brain,
  Calculator,
  ChevronDown,
  ClipboardCheck,
  Clock,
  Cpu,
  Droplets,
  Eye,
  FlaskConical,
  Home,
  Menu,
  Pill,
  Search,
  Sliders,
  Sparkles,
  Stethoscope,
  Target,
  X,
} from 'lucide-react';

interface Props {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  onOpenSearch: () => void;
}

interface NavGroupItem {
  id: ActiveTab;
  label: string;
  subtitle: string;
  icon: React.ReactNode;
  badge?: string;
}

interface NavGroup {
  key: 'patients' | 'clinical' | 'lab';
  label: string;
  items: NavGroupItem[];
}

export const Navbar: React.FC<Props> = ({ activeTab, onTabChange, onOpenSearch }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<NavGroup['key'] | null>(null);
  const [expandedMobileGroup, setExpandedMobileGroup] = useState<NavGroup['key'] | null>('patients');
  const navContainerRef = useRef<HTMLDivElement>(null);

  const navGroups: NavGroup[] = [
    {
      key: 'patients',
      label: 'Hastalar İçin',
      items: [
        {
          id: 'tahlil-rehberi',
          label: `Tahlil Rehberi (${LAB_REFERENCE_CATALOG.length} Test)`,
          subtitle: 'Tüm kan & idrar testleri',
          icon: <Sparkles className="w-4 h-4 text-amber-500" />,
          badge: 'Popüler',
        },
        {
          id: 'hazirlik-rehberi',
          label: 'Tahlile Nasıl Hazırlanırım?',
          subtitle: 'Açlık, su, kahve, spor, biyotin',
          icon: <Clock className="w-4 h-4 text-cyan-600" />,
        },
        {
          id: 'organ-tahlilleri',
          label: 'Organlara Göre Tahliller',
          subtitle: 'Karaciğer, böbrek, tiroid, kalp',
          icon: <Eye className="w-4 h-4 text-sky-600" />,
        },
        {
          id: 'neden-degisti',
          label: 'Sonucum Neden Değişti? (RCV)',
          subtitle: 'Seri karşılaştırma & biyolojik varyasyon',
          icon: <Sliders className="w-4 h-4 text-emerald-600" />,
        },
        {
          id: 'tumor-belirtecleri',
          label: 'Tümör Belirteçleri',
          subtitle: 'PSA, CEA, CA-125, CA 19-9, AFP',
          icon: <Target className="w-4 h-4 text-rose-600" />,
        },
      ],
    },
    {
      key: 'clinical',
      label: 'Klinik Lab',
      items: [
        {
          id: 'panel-mantigi',
          label: 'Biyokimya Panel Mantığı',
          subtitle: 'Testler neden birlikte yorumlanır?',
          icon: <Brain className="w-4 h-4 text-cyan-700" />,
        },
        {
          id: 'test-secimi',
          label: 'Klinik Test Seçim Rehberi',
          subtitle: '10 senaryoda tarama & doğrulama',
          icon: <ClipboardCheck className="w-4 h-4 text-emerald-700" />,
        },
        {
          id: 'hesaplayicilar',
          label: 'Klinik Hesaplayıcılar (8 Araç)',
          subtitle: 'eGFR 2021, Düz. Ca, Anyon Açığı, TSAT',
          icon: <Calculator className="w-4 h-4 text-sky-700" />,
        },
        {
          id: 'ilac-duzeyi',
          label: 'Terapötik İlaç Düzeyi (TDM)',
          subtitle: 'Lityum, Valproat, Digoksin, Takrolimus',
          icon: <Pill className="w-4 h-4 text-indigo-600" />,
        },
        {
          id: 'referans-lab',
          label: 'Referans Aralığı Labı',
          subtitle: 'Yaş/cinsiyet, yöntem & karar limiti',
          icon: <Beaker className="w-4 h-4 text-cyan-700" />,
        },
      ],
    },
    {
      key: 'lab',
      label: 'Lab Bilimi',
      items: [
        {
          id: 'uzman-hub',
          label: 'Klinik Biyokimya Uzman Hub’ı',
          subtitle: 'Pre-analitik, QC, Sigma, RCV ve onay masası',
          icon: <Award className="w-4 h-4 text-amber-600" />,
          badge: 'Uzman',
        },
        {
          id: 'interferans-atlasi',
          label: 'İnterferans & Numune Kalitesi',
          subtitle: 'Hemoliz, ikter, lipemi, biyotin, EDTA',
          icon: <Droplets className="w-4 h-4 text-rose-600" />,
        },
        {
          id: 'perde-arkasi',
          label: 'QC Stüdyosu & Perde Arkası',
          subtitle: 'Levey-Jennings, Westgard, Sigma, MU',
          icon: <Cpu className="w-4 h-4 text-cyan-700" />,
        },
        {
          id: 'ne-yapar',
          label: 'Klinik Biyokimya Nedir?',
          subtitle: '3B molekül sahnesi & temel bilim',
          icon: <Atom className="w-4 h-4 text-emerald-600" />,
        },
      ],
    },
  ];

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (navContainerRef.current && !navContainerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleSelectTab = (tab: ActiveTab) => {
    onTabChange(tab);
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      ref={navContainerRef}
      className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-xs"
    >
      {/* Top Row: Brand + Desktop Grouped Nav + Quick Search */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3">
          {/* Logo & Brand */}
          <button
            type="button"
            onClick={() => handleSelectTab('ana-sayfa')}
            className="flex items-center gap-3 text-left group shrink-0"
            id="navbar-brand"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-[#0b182e] via-[#0e7490] to-cyan-500 flex items-center justify-center text-white shadow-md shadow-cyan-950/15 group-hover:scale-105 transition-transform ring-1 ring-cyan-400/30">
              <FlaskConical className="w-5 h-5" />
            </div>

            <div>
              <div className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight font-heading whitespace-nowrap">
                Sonmez<span className="text-sky-700">Biyokimya</span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium whitespace-nowrap hidden xl:block">
                Uzm. Dr. Behçet Kemal Sönmez · Klinik Biyokimya Rehberi
              </p>
            </div>
          </button>

          {/* Desktop Compact Grouped Navigation */}
          <nav aria-label="Ana Navigasyon" className="hidden lg:flex items-center gap-1 xl:gap-1.5">
            <a
              href={buildTabUrl('ana-sayfa')}
              onClick={(e) => {
                e.preventDefault();
                handleSelectTab('ana-sayfa');
              }}
              aria-current={activeTab === 'ana-sayfa' ? 'page' : undefined}
              className={`px-2.5 xl:px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all whitespace-nowrap ${
                activeTab === 'ana-sayfa'
                  ? 'bg-sky-50 text-sky-900 border border-sky-200 font-bold'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Home className="w-3.5 h-3.5 text-sky-700" />
              <span>Ana Sayfa</span>
            </a>

            <a
              href={buildTabUrl('hakkimizda')}
              onClick={(e) => {
                e.preventDefault();
                handleSelectTab('hakkimizda');
              }}
              aria-current={activeTab === 'hakkimizda' ? 'page' : undefined}
              className={`px-2.5 xl:px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all whitespace-nowrap ${
                activeTab === 'hakkimizda'
                  ? 'bg-gradient-to-r from-[#060c1a] to-[#0b2b3c] text-white shadow-sm'
                  : 'bg-slate-100 text-slate-800 hover:bg-slate-200/80'
              }`}
            >
              <Stethoscope className="w-3.5 h-3.5" />
              <span>Dr. Kemal Sönmez</span>
            </a>

            {navGroups.map((group) => {
              const hasActiveChild = group.items.some((i) => i.id === activeTab);
              const isOpen = openDropdown === group.key;
              return (
                <div key={group.key} className="relative">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="menu"
                    onClick={() => setOpenDropdown(isOpen ? null : group.key)}
                    className={`px-2.5 xl:px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1 transition-all whitespace-nowrap ${
                      hasActiveChild
                        ? 'bg-cyan-50 text-cyan-900 border border-cyan-300 font-bold'
                        : isOpen
                        ? 'bg-slate-100 text-slate-900'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>

                  {isOpen && (
                    <div
                      role="menu"
                      className="absolute left-0 top-full mt-2 w-80 bg-white rounded-2xl border border-slate-200 shadow-2xl p-2 space-y-1 z-50"
                    >
                      {group.items.map((item) => {
                        const isItemActive = activeTab === item.id;
                        return (
                          <a
                            key={item.id}
                            role="menuitem"
                            href={buildTabUrl(item.id)}
                            onClick={(e) => {
                              e.preventDefault();
                              handleSelectTab(item.id);
                            }}
                            aria-current={isItemActive ? 'page' : undefined}
                            className={`flex items-start gap-3 p-2.5 rounded-xl transition-colors ${
                              isItemActive
                                ? 'bg-cyan-50 border border-cyan-200 text-cyan-950'
                                : 'hover:bg-slate-50 text-slate-800'
                            }`}
                          >
                            <span className="mt-0.5 shrink-0">{item.icon}</span>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-bold block truncate">{item.label}</span>
                                {item.badge && (
                                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-800">
                                    {item.badge}
                                  </span>
                                )}
                              </div>
                              <span className="text-[11px] text-slate-500 block">{item.subtitle}</span>
                            </div>
                          </a>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            <a
              href={buildTabUrl('uzman-hub')}
              onClick={(e) => {
                e.preventDefault();
                handleSelectTab('uzman-hub');
              }}
              aria-current={activeTab === 'uzman-hub' ? 'page' : undefined}
              className={`px-2.5 xl:px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all whitespace-nowrap border ${
                activeTab === 'uzman-hub'
                  ? 'bg-[#081224] text-[#f3dfb0] border-[#d4af6a]/60 shadow-md'
                  : 'bg-[#0b172c] text-[#ecd5a2] border-[#d4af6a]/30 hover:border-[#d4af6a]/70 hover:brightness-110'
              }`}
            >
              <Award className="w-3.5 h-3.5 text-[#d4af6a]" />
              <span>Uzman Hub</span>
            </a>

            <a
              href={buildTabUrl('tahlil-rehberi')}
              onClick={(e) => {
                e.preventDefault();
                handleSelectTab('tahlil-rehberi');
              }}
              aria-current={activeTab === 'tahlil-rehberi' ? 'page' : undefined}
              className={`px-2.5 xl:px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all whitespace-nowrap ${
                activeTab === 'tahlil-rehberi'
                  ? 'cool-cta-gradient text-white shadow-sm'
                  : 'bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100/80'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>86 Test</span>
            </a>
          </nav>

          {/* Search & Mobile Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100/90 hover:bg-sky-50 hover:border-sky-300 text-slate-700 text-xs font-semibold transition-all border border-slate-200 whitespace-nowrap"
              title="Hızlı Tahlil Ara (Ctrl+K)"
            >
              <Search className="w-3.5 h-3.5 text-sky-700 shrink-0" />
              <span className="hidden sm:inline">Tahlil Ara</span>
              <span className="sm:hidden">Ara</span>
              <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] bg-white rounded border border-slate-300 text-slate-500 font-mono">
                Ctrl+K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 border border-slate-200"
              aria-label="Menüyü Aç/Kapat"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Collapsible Grouped Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white p-4 space-y-3 shadow-xl max-h-[80vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-2">
            <a
              href={buildTabUrl('ana-sayfa')}
              onClick={(e) => {
                e.preventDefault();
                handleSelectTab('ana-sayfa');
              }}
              className={`p-3 rounded-xl text-xs font-bold flex items-center gap-2 border ${
                activeTab === 'ana-sayfa'
                  ? 'bg-sky-50 text-sky-900 border-sky-300'
                  : 'bg-slate-50 text-slate-800 border-slate-200'
              }`}
            >
              <Home className="w-4 h-4 text-sky-700" />
              <span>Ana Sayfa</span>
            </a>

            <a
              href={buildTabUrl('hakkimizda')}
              onClick={(e) => {
                e.preventDefault();
                handleSelectTab('hakkimizda');
              }}
              className={`p-3 rounded-xl text-xs font-bold flex items-center gap-2 border ${
                activeTab === 'hakkimizda'
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-slate-50 text-slate-800 border-slate-200'
              }`}
            >
              <Stethoscope className="w-4 h-4" />
              <span>Dr. Kemal Sönmez</span>
            </a>

            <a
              href={buildTabUrl('uzman-hub')}
              onClick={(e) => {
                e.preventDefault();
                handleSelectTab('uzman-hub');
              }}
              className={`col-span-2 p-3 rounded-xl text-xs font-bold flex items-center justify-between border ${
                activeTab === 'uzman-hub'
                  ? 'bg-[#081224] text-[#f3dfb0] border-[#d4af6a]/70'
                  : 'bg-[#0b172c] text-[#ecd5a2] border-[#d4af6a]/30'
              }`}
            >
              <span className="flex items-center gap-2">
                <Award className="w-4 h-4 text-[#d4af6a]" />
                <span>Klinik Biyokimya Uzman Hub’ı</span>
              </span>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#d4af6a]">
                QC · HIL · RCV
              </span>
            </a>
          </div>

          {navGroups.map((group) => {
            const isExpanded = expandedMobileGroup === group.key;
            return (
              <div key={group.key} className="rounded-2xl border border-slate-200 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setExpandedMobileGroup(isExpanded ? null : group.key)}
                  aria-expanded={isExpanded}
                  className="w-full p-3 bg-slate-50 flex items-center justify-between text-xs font-extrabold text-slate-900"
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 transition-transform ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isExpanded && (
                  <div className="p-2 space-y-1 bg-white">
                    {group.items.map((item) => {
                      const isActive = activeTab === item.id;
                      return (
                        <a
                          key={item.id}
                          href={buildTabUrl(item.id)}
                          onClick={(e) => {
                            e.preventDefault();
                            handleSelectTab(item.id);
                          }}
                          className={`flex items-center gap-2.5 p-2.5 rounded-xl text-xs font-semibold ${
                            isActive
                              ? 'bg-cyan-50 text-cyan-900 border border-cyan-200 font-bold'
                              : 'text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          {item.icon}
                          <div className="min-w-0">
                            <span className="block truncate">{item.label}</span>
                            <span className="text-[10px] text-slate-500 block">{item.subtitle}</span>
                          </div>
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </header>
  );
};
