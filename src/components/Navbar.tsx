import React, { useState } from 'react';
import { ActiveTab } from '../types';
import { LAB_REFERENCE_CATALOG } from '../data/labReferenceData';
import {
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
      id: 'ne-yapar',
      label: 'Ana Sayfa',
      shortLabel: 'Ana Sayfa',
      icon: <Home className="w-3.5 h-3.5" />,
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
      id: 'hakkimizda',
      label: 'Dr. Behçet Kemal Sönmez',
      shortLabel: 'Dr. Behçet Kemal Sönmez',
      icon: <Stethoscope className="w-3.5 h-3.5" />,
      isDoctor: true,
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
            onClick={() => handleSelectTab('ne-yapar')}
            className="flex items-center gap-3 text-left group shrink-0"
            id="navbar-brand"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-cyan-600 to-teal-500 flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform">
              <FlaskConical className="w-5 h-5" />
            </div>

            <div>
              <div className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight font-heading whitespace-nowrap">
                Sonmez<span className="text-cyan-600">Biyokimya</span>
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
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-all border border-slate-200 whitespace-nowrap"
              title="Hızlı Tahlil Ara (Ctrl+K)"
            >
              <Search className="w-3.5 h-3.5 text-cyan-600 shrink-0" />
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

      {/* Horizontal Tab Strip (Visible on Desktop, and horizontally scrollable quick bar on tablet/mobile) */}
      <div className="border-t border-slate-100 bg-slate-50/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-1.5 py-1.5 overflow-x-auto scrollbar-none">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelectTab(item.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0 ${
                    isActive
                      ? item.isDoctor
                        ? 'bg-slate-900 text-white shadow-xs'
                        : item.isStar
                        ? 'bg-gradient-to-r from-cyan-600 to-teal-600 text-white shadow-xs'
                        : 'bg-cyan-50 text-cyan-800 border border-cyan-200 font-bold'
                      : item.isStar
                      ? 'bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100'
                      : item.isDoctor
                      ? 'bg-slate-200/80 text-slate-800 hover:bg-slate-300'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <span className={isActive && !item.isDoctor && !item.isStar ? 'text-cyan-600' : ''}>
                    {item.icon}
                  </span>
                  <span>{item.shortLabel}</span>
                </button>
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
              <button
                key={item.id}
                onClick={() => handleSelectTab(item.id)}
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
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
