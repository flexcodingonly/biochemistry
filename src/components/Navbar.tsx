import React, { useState } from 'react';
import { ActiveTab } from '../types';
import { LAB_REFERENCE_CATALOG } from '../data/labReferenceData';
import { buildTabUrl } from '../utils/seo';
import {
  Atom,
  Brain,
  Clock,
  Cpu,
  Eye,
  FlaskConical,
  Home,
  Menu,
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

export const Navbar: React.FC<Props> = ({ activeTab, onTabChange, onOpenSearch }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: Array<{
    id: ActiveTab;
    label: string;
    shortLabel: string;
    icon: React.ReactNode;
    isStar?: boolean;
    isDoctor?: boolean;
  }> = [
    {
      id: 'ana-sayfa',
      label: 'Ana Sayfa',
      shortLabel: 'Ana Sayfa',
      icon: <Home className="w-3.5 h-3.5" />,
    },
    {
      id: 'hakkimizda',
      label: 'Dr. Behçet Kemal Sönmez',
      shortLabel: 'Dr. Kemal Sönmez',
      icon: <Stethoscope className="w-3.5 h-3.5" />,
      isDoctor: true,
    },
    {
      id: 'tahlil-rehberi',
      label: `Tahlil Rehberi (${LAB_REFERENCE_CATALOG.length})`,
      shortLabel: `Tahlil Rehberi (${LAB_REFERENCE_CATALOG.length})`,
      icon: <Sparkles className="w-3.5 h-3.5" />,
      isStar: true,
    },
    {
      id: 'hazirlik-rehberi',
      label: 'Tahlile Nasıl Hazırlanırım?',
      shortLabel: 'Hazırlık',
      icon: <Clock className="w-3.5 h-3.5" />,
    },
    {
      id: 'organ-tahlilleri',
      label: 'Organlara Göre Tahliller',
      shortLabel: 'Organlar',
      icon: <Eye className="w-3.5 h-3.5" />,
    },
    {
      id: 'panel-mantigi',
      label: 'Panel Mantığı',
      shortLabel: 'Paneller',
      icon: <Brain className="w-3.5 h-3.5" />,
    },
    {
      id: 'tumor-belirtecleri',
      label: 'Tümör Belirteçleri',
      shortLabel: 'Tümör Belirteçleri',
      icon: <Target className="w-3.5 h-3.5" />,
    },
    {
      id: 'neden-degisti',
      label: 'Sonucum Neden Değişti?',
      shortLabel: 'Neden Değişti?',
      icon: <Sliders className="w-3.5 h-3.5" />,
    },
    {
      id: 'perde-arkasi',
      label: 'Laboratuvarın Perde Arkası',
      shortLabel: 'Perde Arkası',
      icon: <Cpu className="w-3.5 h-3.5" />,
    },
    {
      id: 'ne-yapar',
      label: 'Klinik Biyokimya Nedir?',
      shortLabel: 'Biyokimya Nedir?',
      icon: <Atom className="w-3.5 h-3.5" />,
    },
  ];

  const handleSelectTab = (tab: ActiveTab) => {
    onTabChange(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-xs">
      {/* Main Brand Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16 gap-4">
          {/* Logo & Brand */}
          <button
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
              <p className="text-[11px] text-slate-500 font-medium whitespace-nowrap hidden sm:block">
                Uzm. Dr. Behçet Kemal Sönmez · Klinik Biyokimya Rehberi
              </p>
            </div>
          </button>

          {/* Quick Search & Mobile Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={onOpenSearch}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100/90 hover:bg-sky-50 hover:border-sky-300 text-slate-700 text-xs font-semibold transition-all border border-slate-200 whitespace-nowrap"
              title="Hızlı Tahlil Ara (Ctrl+K)"
            >
              <Search className="w-3.5 h-3.5 text-sky-700 shrink-0" />
              <span className="hidden sm:inline">Tahlil Ara ({LAB_REFERENCE_CATALOG.length} Test)</span>
              <span className="sm:hidden">Ara</span>
              <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] bg-white rounded border border-slate-300 text-slate-500 font-mono">
                Ctrl+K
              </kbd>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 border border-slate-200"
              aria-label="Menüyü Aç/Kapat"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Tab Strip */}
      <div className="border-t border-slate-200/70 bg-slate-50/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Ana Sekmeler" className="flex items-center gap-1.5 py-2 overflow-x-auto scrollbar-none">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <a
                  key={item.id}
                  href={buildTabUrl(item.id)}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelectTab(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0 ${
                    isActive
                      ? item.isDoctor
                        ? 'bg-gradient-to-r from-[#060c1a] to-[#0b2b3c] text-white shadow-sm ring-1 ring-cyan-400/25'
                        : item.isStar
                        ? 'bg-gradient-to-r from-sky-700 to-cyan-600 text-white shadow-sm'
                        : 'bg-sky-50 text-sky-900 border border-sky-200 font-bold'
                      : item.isStar
                      ? 'bg-amber-50/90 text-amber-900 border border-amber-200 hover:bg-amber-100/80'
                      : item.isDoctor
                      ? 'bg-slate-200/80 text-slate-900 hover:bg-slate-300/80'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <span className={isActive && !item.isDoctor && !item.isStar ? 'text-sky-700' : ''}>
                    {item.icon}
                  </span>
                  <span>{item.shortLabel}</span>
                </a>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white p-4 space-y-1 shadow-xl max-h-[75vh] overflow-y-auto">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <a
                key={item.id}
                href={buildTabUrl(item.id)}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelectTab(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full p-3 rounded-xl text-left text-xs font-semibold flex items-center justify-between transition-all ${
                  isActive
                    ? 'bg-cyan-50 text-cyan-800 border border-cyan-200 font-bold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className={isActive ? 'text-cyan-600' : 'text-slate-400'}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </div>
                {item.isStar && (
                  <span className="text-[11px] text-amber-700 font-bold">Öne Çıkan</span>
                )}
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
};
