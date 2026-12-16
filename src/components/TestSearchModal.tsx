import React, { useEffect, useState } from 'react';
import { LAB_TESTS } from '../data/biochemistryData';
import { LabTestInfo } from '../types';
import { getTestSearchKeywords } from '../utils/seo';
import { Search, X, ArrowRight, AlertCircle, BookOpen } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onOpenInGuide?: (testId: string) => void;
}

export const TestSearchModal: React.FC<Props> = ({ isOpen, onClose, onOpenInGuide }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDetail, setSelectedDetail] = useState<LabTestInfo | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const query = searchTerm.toLowerCase().trim();
  const filtered = LAB_TESTS.filter(
    (t) =>
      !query ||
      t.name.toLowerCase().includes(query) ||
      t.shortName.toLowerCase().includes(query) ||
      t.id.toLowerCase().includes(query) ||
      t.analyteType.toLowerCase().includes(query) ||
      t.description.toLowerCase().includes(query) ||
      getTestSearchKeywords(t).some((kw) => kw.toLowerCase().includes(query))
  );

  const handleOpenGuide = (testId: string) => {
    if (onOpenInGuide) {
      onOpenInGuide(testId);
    }
    setSelectedDetail(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[85vh]">
        {/* Search Input Bar */}
        <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center gap-3">
          <Search className="w-5 h-5 text-cyan-600 shrink-0" />
          <input
            type="text"
            placeholder={`Tüm ${LAB_TESTS.length} tahlil içinde ara (Örn: Sistatin C, ALT, TSH, HOMA-IR, Troponin)...`}
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setSelectedDetail(null);
            }}
            autoFocus
            className="w-full text-slate-800 placeholder-slate-400 text-sm sm:text-base outline-none bg-transparent"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="text-slate-500 hover:text-slate-700 text-xs px-2.5 py-1 bg-slate-100 rounded-lg font-medium shrink-0"
            >
              Temizle
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 shrink-0"
            aria-label="Kapat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 divide-y divide-slate-100">
          {selectedDetail ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <button
                  onClick={() => setSelectedDetail(null)}
                  className="text-xs font-semibold text-cyan-700 hover:underline flex items-center gap-1"
                >
                  ← Arama Sonuçlarına Geri Dön
                </button>
                {onOpenInGuide && (
                  <button
                    onClick={() => handleOpenGuide(selectedDetail.id)}
                    className="px-3 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>10 Soruluk Tam Kartı Aç</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
                <div className="text-xs font-semibold text-cyan-700">
                  {selectedDetail.analyteType} · {selectedDetail.shortName}
                </div>
                <h4 className="text-xl font-bold text-slate-900">
                  {selectedDetail.name}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {selectedDetail.description}
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-2 text-xs font-mono tabular-nums">
                  <span className="bg-white px-2.5 py-1 rounded-lg border border-cyan-200 text-cyan-900 font-semibold">
                    Referans: {selectedDetail.normalRange}
                  </span>
                  <span className="bg-white px-2.5 py-1 rounded-lg border border-slate-200 text-slate-700">
                    Örnek: {selectedDetail.sampleType}
                  </span>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 bg-rose-50/60 rounded-xl border border-rose-200 space-y-1">
                  <strong className="text-rose-900 block font-semibold">Yükseklik Durumunda:</strong>
                  <p className="text-rose-950/90 leading-relaxed">{selectedDetail.highMeaning}</p>
                </div>
                <div className="p-3.5 bg-blue-50/60 rounded-xl border border-blue-200 space-y-1">
                  <strong className="text-blue-900 block font-semibold">Düşüklük Durumunda:</strong>
                  <p className="text-blue-950/90 leading-relaxed">{selectedDetail.lowMeaning}</p>
                </div>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
                <strong className="text-slate-800 block font-semibold">Hasta Hazırlığı & Açlık:</strong>
                <p className="text-slate-600 leading-relaxed">{selectedDetail.preparation}</p>
              </div>
            </div>
          ) : filtered.length > 0 ? (
            <div className="space-y-2">
              <div className="text-xs text-slate-500 font-mono tabular-nums mb-2">
                {filtered.length} sonuç listeleniyor
              </div>
              {filtered.map((test) => (
                <div
                  key={test.id}
                  onClick={() => setSelectedDetail(test)}
                  className="p-3.5 rounded-2xl hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-all cursor-pointer flex items-center justify-between gap-3 group"
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 text-sm group-hover:text-cyan-700 transition-colors truncate">
                        {test.name}
                      </span>
                      <span className="text-xs text-slate-500 font-mono shrink-0">
                        {test.shortName}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 line-clamp-1">{test.description}</p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-xs font-mono tabular-nums text-cyan-800 hidden sm:inline-block bg-cyan-50 px-2.5 py-1 rounded-lg border border-cyan-100 max-w-[180px] truncate">
                      {test.normalRange}
                    </span>
                    <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-cyan-600 group-hover:translate-x-0.5 transition-all" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 text-slate-400 text-xs space-y-2">
              <AlertCircle className="w-8 h-8 mx-auto text-slate-300" />
              <p>"{searchTerm}" ile eşleşen tahlil bulunamadı.</p>
              <p className="text-slate-400">
                Farklı bir kelime aramayı deneyebilirsiniz (Örn: Glukoz, Troponin, Ferritin, CA-125).
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between px-5 text-xs text-slate-500">
          <span>SonmezBiyokimya Hızlı Tahlil Dizini</span>
          <span className="font-mono text-[11px] text-slate-400">ESC ile kapat</span>
        </div>
      </div>
    </div>
  );
};
