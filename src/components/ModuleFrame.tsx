import React from 'react';
import { BookOpen, CalendarCheck, ExternalLink, Info, ShieldAlert } from 'lucide-react';
import { getReferencesByIds } from '../data/scientificReferences';

export interface ModuleGovernanceProps {
  scientificBasis: string;
  assumptions: string[];
  limitations: string[];
  referenceIds: string[];
  reviewedAt?: string;
}

export const ModuleGovernancePanel: React.FC<ModuleGovernanceProps> = ({
  scientificBasis,
  assumptions,
  limitations,
  referenceIds,
  reviewedAt = '2026-12-15',
}) => {
  const references = getReferencesByIds(referenceIds);

  return (
    <section
      aria-label="Bilimsel Yönetişim, Varsayımlar ve Kaynaklar"
      className="cv-auto bg-slate-50/90 rounded-3xl p-6 sm:p-8 border border-slate-200/90 space-y-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-cyan-700" />
          <h2 className="text-sm sm:text-base font-extrabold text-slate-900">
            Bilimsel Şeffaflık, Varsayımlar ve İzlenebilir Kaynaklar
          </h2>
        </div>
        <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-600 bg-white px-3 py-1 rounded-full border border-slate-200">
          <CalendarCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>Son Gözden Geçirme: {reviewedAt}</span>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4 text-xs">
        {/* Bilimsel Temel */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-1.5">
          <span className="font-bold text-cyan-800 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5" />
            Bilimsel Temel
          </span>
          <p className="text-slate-600 leading-relaxed">{scientificBasis}</p>
        </div>

        {/* Varsayımlar */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-1.5">
          <span className="font-bold text-slate-800 uppercase tracking-wider text-[11px] block">
            Varsayımlar
          </span>
          <ul className="list-disc pl-4 space-y-1 text-slate-600 leading-relaxed">
            {assumptions.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Sınırlamalar */}
        <div className="bg-white p-4 rounded-2xl border border-rose-200/70 space-y-1.5">
          <span className="font-bold text-rose-800 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5" />
            Sınırlamalar ve Klinik Uyarı
          </span>
          <ul className="list-disc pl-4 space-y-1 text-slate-600 leading-relaxed">
            {limitations.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Kaynaklar */}
      {references.length > 0 && (
        <div className="space-y-2.5 pt-2 border-t border-slate-200/80">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
            Kaynaklar ({references.length})
          </h3>
          <div className="grid sm:grid-cols-2 gap-2.5 text-[11px]">
            {references.map((ref) => (
              <div
                key={ref.id}
                className="bg-white p-3 rounded-xl border border-slate-200 flex items-start justify-between gap-2"
              >
                <div className="space-y-0.5 min-w-0">
                  <div className="font-bold text-slate-900">
                    {ref.organization} ({ref.year}){ref.version ? ` · ${ref.version}` : ''}
                  </div>
                  <div className="text-slate-600 leading-snug">{ref.title}</div>
                  <div className="text-[10px] text-slate-500">
                    Kapsam: {ref.applicableScope}
                  </div>
                  {ref.doi && (
                    <div className="font-mono text-[10px] text-cyan-800">DOI: {ref.doi}</div>
                  )}
                </div>
                <a
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${ref.organization} kaynağını yeni sekmede aç`}
                  className="shrink-0 p-1.5 rounded-lg text-cyan-700 hover:bg-cyan-50 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
