import React, { useMemo, useState } from 'react';
import {
  ANALYTE_CATEGORIES,
  LAB_REFERENCE_CATALOG,
} from '../../data/labReferenceData';
import { LabTestInfo } from '../../types';
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  ArrowUpDown,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Copy,
  Droplet,
  ExternalLink,
  Eye,
  Filter,
  Flame,
  FlaskConical,
  Grid,
  Heart,
  HelpCircle,
  Info,
  Layers,
  List,
  Pill,
  RotateCcw,
  Search,
  Shield,
  Stethoscope,
  TestTube,
  User,
  Zap,
} from 'lucide-react';

export const TabLaboratoryReferenceGuide: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAnalyte, setSelectedAnalyte] = useState<string>('all');
  const [fastingFilter, setFastingFilter] = useState<'all' | 'fasting' | 'non-fasting'>('all');
  const [sortField, setSortField] = useState<'name' | 'analyte' | 'sample'>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');
  const [expandedTestId, setExpandedTestId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Filter and sort catalog
  const filteredTests = useMemo(() => {
    return LAB_REFERENCE_CATALOG.filter((test) => {
      // Search term matching
      const matchesSearch =
        searchTerm === '' ||
        test.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        test.shortName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        test.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (test.analyteType && test.analyteType.toLowerCase().includes(searchTerm.toLowerCase()));

      // Analyte type matching
      const matchesAnalyte =
        selectedAnalyte === 'all' || test.categoryId === selectedAnalyte;

      // Fasting filter matching
      const matchesFasting =
        fastingFilter === 'all' ||
        (fastingFilter === 'fasting' && test.fastingRequired === true) ||
        (fastingFilter === 'non-fasting' && test.fastingRequired === false);

      return matchesSearch && matchesAnalyte && matchesFasting;
    }).sort((a, b) => {
      let comp = 0;
      if (sortField === 'name') {
        comp = a.name.localeCompare(b.name, 'tr');
      } else if (sortField === 'analyte') {
        comp = (a.analyteType || '').localeCompare(b.analyteType || '', 'tr');
      } else if (sortField === 'sample') {
        comp = a.sampleType.localeCompare(b.sampleType, 'tr');
      }
      return sortOrder === 'asc' ? comp : -comp;
    });
  }, [searchTerm, selectedAnalyte, fastingFilter, sortField, sortOrder]);

  const handleCopy = (test: LabTestInfo) => {
    const textToCopy = `${test.name} (${test.shortName})\nReferans Aralığı: ${test.normalRange}\nNumune: ${test.sampleType} | Açlık: ${test.fastingRequired ? 'Gerekli (8-12 saat)' : 'Gerekmez'}\nÖnemi: ${test.clinicalSignificance}`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedId(test.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedAnalyte('all');
    setFastingFilter('all');
    setSortField('name');
    setSortOrder('asc');
  };

  return (
    <div className="space-y-8">
      {/* Header & Mission Banner */}
      <section className="bg-gradient-to-br from-white via-cyan-50/40 to-teal-50/20 rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-100 text-cyan-800 border border-cyan-200 text-xs font-semibold">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Klinik Laboratuvar El Kitabı</span>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Stethoscope className="w-4 h-4 text-cyan-600" />
            <span>Hazırlayan: <strong>Dr. Behçet Kemal Sönmez</strong></span>
          </div>
        </div>

        <div className="max-w-4xl space-y-2">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Laboratuvar Referans Kılavuzu
          </h1>
          <p className="text-slate-600 text-xs sm:text-sm sm:leading-relaxed">
            Rutin ve ileri biyokimya analizlerinin yetişkin normal referans aralıklarını, tüp ve numune gereksinimlerini, açlık kurallarını ve tıbbi yorumlanışını tek bir interaktif tabloda inceleyin. İlgilendiğiniz analit türünü filtreleyebilir veya arama yapabilirsiniz.
          </p>
        </div>

        {/* Metric Pill Badges */}
        <div className="pt-2 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-3 bg-white rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
            <span className="text-slate-500">Toplam Tahlil:</span>
            <span className="font-mono font-bold text-slate-900">{LAB_REFERENCE_CATALOG.length} Parametre</span>
          </div>
          <div className="p-3 bg-white rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
            <span className="text-slate-500">Filtrelenen:</span>
            <span className="font-mono font-bold text-cyan-700">{filteredTests.length} Test</span>
          </div>
          <div className="p-3 bg-white rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
            <span className="text-slate-500">Açlık Gerektiren:</span>
            <span className="font-mono font-bold text-amber-700">
              {LAB_REFERENCE_CATALOG.filter((t) => t.fastingRequired).length} Test
            </span>
          </div>
          <div className="p-3 bg-white rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
            <span className="text-slate-500">Standart:</span>
            <span className="font-semibold text-emerald-700">IFCC / AACC</span>
          </div>
        </div>
      </section>

      {/* Filter & Search Toolbar */}
      <section className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-5">
        {/* Search input + View Switcher */}
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Tahlil adı, kısaltması veya klinik anlamı ara... (örn: ALT, Kreatinin, Glukoz, Demir, TSH)"
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 focus:border-cyan-500 focus:bg-white text-xs sm:text-sm outline-none transition-all placeholder:text-slate-400"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs font-semibold"
              >
                Temizle
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            {/* Fasting Quick Toggle */}
            <div className="flex items-center bg-slate-100 p-1 rounded-2xl border border-slate-200 text-xs">
              <button
                onClick={() => setFastingFilter('all')}
                className={`px-3 py-1.5 rounded-xl font-medium transition-all ${
                  fastingFilter === 'all'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Tümü
              </button>
              <button
                onClick={() => setFastingFilter('fasting')}
                className={`px-3 py-1.5 rounded-xl font-medium transition-all flex items-center gap-1 ${
                  fastingFilter === 'fasting'
                    ? 'bg-white text-amber-900 font-bold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Clock className="w-3 h-3 text-amber-600" />
                <span>Açlık</span>
              </button>
              <button
                onClick={() => setFastingFilter('non-fasting')}
                className={`px-3 py-1.5 rounded-xl font-medium transition-all ${
                  fastingFilter === 'non-fasting'
                    ? 'bg-white text-teal-900 font-bold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Tokluk / Serbest
              </button>
            </div>

            {/* View Mode Switcher */}
            <div className="flex items-center bg-slate-100 p-1 rounded-2xl border border-slate-200 text-xs">
              <button
                onClick={() => setViewMode('table')}
                className={`p-1.5 rounded-xl transition-all ${
                  viewMode === 'table'
                    ? 'bg-white text-cyan-700 shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
                title="Tablo Görünümü"
              >
                <List className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('cards')}
                className={`p-1.5 rounded-xl transition-all ${
                  viewMode === 'cards'
                    ? 'bg-white text-cyan-700 shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
                title="Kart Görünümü"
              >
                <Grid className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Analyte Type Filter Chips */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-semibold flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-cyan-600" />
              <span>Analit Türüne Göre Filtrele:</span>
            </span>
            {(selectedAnalyte !== 'all' || fastingFilter !== 'all' || searchTerm !== '') && (
              <button
                onClick={handleResetFilters}
                className="text-cyan-600 hover:text-cyan-800 font-semibold flex items-center gap-1 transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Filtreleri Sıfırla</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {ANALYTE_CATEGORIES.map((cat) => {
              const isSelected = selectedAnalyte === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedAnalyte(cat.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border ${
                    isSelected
                      ? 'bg-cyan-600 text-white border-cyan-600 shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Table / Grid View */}
      {filteredTests.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-3">
          <AlertCircle className="w-10 h-10 text-slate-400 mx-auto" />
          <h3 className="text-base font-bold text-slate-800">
            Aramanıza Uygun Tahlil Bulunamadı
          </h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Farklı bir arama terimi deneyebilir veya filtreleri sıfırlayarak tüm referans listesini görüntüleyebilirsiniz.
          </p>
          <button
            onClick={handleResetFilters}
            className="mt-2 px-4 py-2 bg-cyan-50 text-cyan-700 rounded-xl text-xs font-bold border border-cyan-200 hover:bg-cyan-100 transition-colors"
          >
            Filtreleri Temizle
          </button>
        </div>
      ) : viewMode === 'table' ? (
        /* TABLE VIEW */
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-700 font-bold uppercase tracking-wider text-[11px]">
                  <th className="py-4 px-4 sm:px-6">
                    <button
                      onClick={() => {
                        if (sortField === 'name') setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
                        else {
                          setSortField('name');
                          setSortOrder('asc');
                        }
                      }}
                      className="flex items-center gap-1 hover:text-cyan-700"
                    >
                      <span>Tahlil Adı & Kısaltma</span>
                      <ArrowUpDown className="w-3 h-3 text-slate-400" />
                    </button>
                  </th>
                  <th className="py-4 px-4">
                    <button
                      onClick={() => {
                        if (sortField === 'analyte') setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
                        else {
                          setSortField('analyte');
                          setSortOrder('asc');
                        }
                      }}
                      className="flex items-center gap-1 hover:text-cyan-700"
                    >
                      <span>Analit Türü</span>
                      <ArrowUpDown className="w-3 h-3 text-slate-400" />
                    </button>
                  </th>
                  <th className="py-4 px-4 min-w-[200px]">Yetişkin Referans Aralığı</th>
                  <th className="py-4 px-4">Açlık & Numune</th>
                  <th className="py-4 px-4">Klinik Önemi</th>
                  <th className="py-4 px-4 text-right">Detay</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600">
                {filteredTests.map((test) => {
                  const isExpanded = expandedTestId === test.id;
                  const isCopied = copiedId === test.id;

                  return (
                    <React.Fragment key={test.id}>
                      <tr
                        onClick={() => setExpandedTestId(isExpanded ? null : test.id)}
                        className={`hover:bg-slate-50/80 cursor-pointer transition-colors ${
                          isExpanded ? 'bg-cyan-50/30' : ''
                        }`}
                      >
                        {/* Name & Short Name */}
                        <td className="py-4 px-4 sm:px-6">
                          <div className="flex items-start gap-2.5">
                            <div className="w-8 h-8 rounded-xl bg-cyan-50 border border-cyan-100 text-cyan-700 flex items-center justify-center font-bold text-[11px] shrink-0 mt-0.5">
                              {test.shortName.slice(0, 3)}
                            </div>
                            <div>
                              <div className="font-bold text-slate-900 text-xs sm:text-sm">
                                {test.name}
                              </div>
                              <div className="text-[11px] font-mono text-cyan-700 font-semibold">
                                {test.shortName}
                              </div>
                            </div>
                          </div>
                        </td>

                        {/* Analyte Type Pill */}
                        <td className="py-4 px-4">
                          <span className="inline-block px-2.5 py-1 rounded-xl text-[11px] font-semibold bg-slate-100 text-slate-800 border border-slate-200">
                            {test.analyteType || 'Biyokimya'}
                          </span>
                        </td>

                        {/* Reference Range */}
                        <td className="py-4 px-4">
                          <div className="space-y-1">
                            <div className="font-mono font-bold text-slate-900 text-xs">
                              {test.normalRange}
                            </div>
                            {test.femaleRange && test.maleRange && test.femaleRange !== test.maleRange && (
                              <div className="text-[10px] text-slate-500 space-y-0.5">
                                <div><span className="text-pink-600 font-semibold">K:</span> {test.femaleRange}</div>
                                <div><span className="text-blue-600 font-semibold">E:</span> {test.maleRange}</div>
                              </div>
                            )}
                          </div>
                        </td>

                        {/* Fasting & Sample */}
                        <td className="py-4 px-4 whitespace-nowrap">
                          <div className="space-y-1">
                            {test.fastingRequired ? (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200">
                                <Clock className="w-2.5 h-2.5" />
                                <span>8-12 Saat Açlık</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-50 text-teal-800 border border-teal-200">
                                <CheckCircle2 className="w-2.5 h-2.5" />
                                <span>Açlık Gerekmez</span>
                              </span>
                            )}
                            <div className="text-[11px] text-slate-500">
                              {test.sampleType}
                            </div>
                          </div>
                        </td>

                        {/* Clinical Significance preview */}
                        <td className="py-4 px-4 max-w-xs">
                          <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                            {test.clinicalSignificance}
                          </p>
                        </td>

                        {/* Actions */}
                        <td className="py-4 px-4 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleCopy(test);
                              }}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-700 hover:bg-cyan-50 transition-colors"
                              title="Bilgileri Kopyala"
                            >
                              {isCopied ? (
                                <Check className="w-4 h-4 text-emerald-600" />
                              ) : (
                                <Copy className="w-4 h-4" />
                              )}
                            </button>
                            <div className="p-1 text-slate-400">
                              {isExpanded ? (
                                <ChevronDown className="w-4 h-4 text-cyan-600" />
                              ) : (
                                <ChevronRight className="w-4 h-4" />
                              )}
                            </div>
                          </div>
                        </td>
                      </tr>

                      {/* Expandable Deep Dive Drawer */}
                      {isExpanded && (
                        <tr className="bg-slate-50/60">
                          <td colSpan={6} className="p-4 sm:p-6">
                            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4">
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                                <div>
                                  <h4 className="font-bold text-slate-900 text-base">
                                    {test.name} — Detaylı Klinik Bilgiler
                                  </h4>
                                  <p className="text-xs text-slate-500 mt-0.5">
                                    {test.description}
                                  </p>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="text-xs px-2.5 py-1 rounded-xl bg-slate-100 text-slate-700 font-mono">
                                    Tüp: {test.tubeType}
                                  </span>
                                  <button
                                    onClick={() => handleCopy(test)}
                                    className="text-xs px-3 py-1 rounded-xl bg-cyan-50 text-cyan-800 font-semibold border border-cyan-200 hover:bg-cyan-100 flex items-center gap-1 transition-colors"
                                  >
                                    {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                                    <span>{isCopied ? 'Kopyalandı' : 'Kopyala'}</span>
                                  </button>
                                </div>
                              </div>

                              <div className="grid md:grid-cols-3 gap-4 text-xs">
                                {/* Pre-analytical prep */}
                                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                                  <div className="flex items-center gap-1.5 font-bold text-slate-800">
                                    <Clock className="w-3.5 h-3.5 text-amber-600" />
                                    <span>Tahlil Öncesi Hazırlık:</span>
                                  </div>
                                  <p className="text-slate-600 leading-relaxed">
                                    {test.preparation}
                                  </p>
                                </div>

                                {/* High meaning */}
                                <div className="p-3.5 bg-rose-50/60 rounded-xl border border-rose-200 space-y-1">
                                  <div className="flex items-center gap-1.5 font-bold text-rose-900">
                                    <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                                    <span>Yüksek Çıkması Ne Anlatır?</span>
                                  </div>
                                  <p className="text-rose-800 leading-relaxed">
                                    {test.highMeaning}
                                  </p>
                                </div>

                                {/* Low meaning */}
                                <div className="p-3.5 bg-cyan-50/60 rounded-xl border border-cyan-200 space-y-1">
                                  <div className="flex items-center gap-1.5 font-bold text-cyan-900">
                                    <Info className="w-3.5 h-3.5 text-cyan-600" />
                                    <span>Düşük Çıkması Ne Anlatır?</span>
                                  </div>
                                  <p className="text-cyan-800 leading-relaxed">
                                    {test.lowMeaning}
                                  </p>
                                </div>
                              </div>

                              <div className="p-3 bg-amber-50/70 rounded-xl border border-amber-200/80 flex items-start gap-2.5 text-xs text-amber-900">
                                <Stethoscope className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                                <div className="space-y-0.5">
                                  <strong>Dr. Behçet Kemal Sönmez'in Değerlendirme Notu:</strong>
                                  <p className="text-slate-700 leading-relaxed">
                                    {test.clinicalSignificance} Tek bir değer asla kesin tanı değildir; referans aralıkları kullanılan cihaz teknolojisine göre laboratuvarlar arasında küçük oynamalar gösterebilir.
                                  </p>
                                </div>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* CARDS GRID VIEW */
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTests.map((test) => {
            const isExpanded = expandedTestId === test.id;
            const isCopied = copiedId === test.id;

            return (
              <div
                key={test.id}
                className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-xl text-[11px] font-semibold bg-slate-100 text-slate-800 border border-slate-200">
                      {test.analyteType || 'Biyokimya'}
                    </span>

                    {test.fastingRequired ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200">
                        <Clock className="w-2.5 h-2.5" />
                        <span>Açlık Şart</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-50 text-teal-800 border border-teal-200">
                        <CheckCircle2 className="w-2.5 h-2.5" />
                        <span>Serbest</span>
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900 text-base">
                      {test.name}
                    </h3>
                    <span className="text-xs font-mono text-cyan-700 font-semibold">
                      {test.shortName}
                    </span>
                  </div>

                  {/* Reference Range Box */}
                  <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
                      Normal Yetişkin Referansı
                    </span>
                    <div className="text-sm font-mono font-bold text-slate-900">
                      {test.normalRange}
                    </div>
                    {test.femaleRange && test.maleRange && test.femaleRange !== test.maleRange && (
                      <div className="text-[11px] text-slate-500 pt-1 border-t border-slate-200/60 flex justify-between">
                        <span><strong className="text-pink-600">K:</strong> {test.femaleRange}</span>
                        <span><strong className="text-blue-600">E:</strong> {test.maleRange}</span>
                      </div>
                    )}
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {test.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400">
                    Numune: {test.sampleType}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleCopy(test)}
                      className="p-1.5 rounded-xl text-slate-400 hover:text-cyan-700 hover:bg-cyan-50 transition-colors"
                      title="Kopyala"
                    >
                      {isCopied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                    </button>
                    <button
                      onClick={() => setExpandedTestId(isExpanded ? null : test.id)}
                      className="text-xs px-2.5 py-1 rounded-xl bg-cyan-50 text-cyan-800 font-semibold border border-cyan-200 hover:bg-cyan-100 transition-colors"
                    >
                      {isExpanded ? 'Kapat' : 'Klinik Bilgi'}
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="pt-3 border-t border-slate-200 space-y-2 text-xs">
                    <div className="p-2.5 bg-rose-50 rounded-xl text-rose-900">
                      <strong>Yüksek:</strong> {test.highMeaning}
                    </div>
                    <div className="p-2.5 bg-cyan-50 rounded-xl text-cyan-900">
                      <strong>Düşük:</strong> {test.lowMeaning}
                    </div>
                    <div className="text-[11px] text-slate-500 italic">
                      Tüp: {test.tubeType}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Doctor's Guidance Box on Reference Ranges */}
      <section className="bg-gradient-to-r from-slate-900 via-slate-800 to-cyan-950 text-white rounded-3xl p-6 sm:p-10 space-y-4">
        <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-wider">
          <Stethoscope className="w-4 h-4" />
          <span>Klinik Biyokimya Uzman Notu</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold">
          Referans Aralıkları Nasıl Belirlenir? Neden Laboratuvarlar Arasında Fark Eder?
        </h3>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-4xl">
          Bir laboratuvar referans aralığı; sağlıklı, bilinen hiçbir hastalığı ve ilaç kullanımı olmayan en az 120 kişilik referans popülasyondan kan alınarak oluşturulur. Elde edilen değerlerin istatistiksel <strong>Gaussian dağılımının %95’lik orta dilimi</strong> (ortalama ± 2 standart sapma) "normal aralık" olarak tanımlanır. Bu istatistiksel tanım gereği, tamamen sağlıklı bireylerin bile %5'inde herhangi bir test referans sınırının biraz altında veya üstünde çıkabilir. Daima hekiminizin klinik muayenesi esastır.
        </p>
      </section>
    </div>
  );
};
