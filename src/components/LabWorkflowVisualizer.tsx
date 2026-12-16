import React, { useState } from 'react';
import { LAB_WORKFLOW_STEPS, TUBE_GUIDE } from '../data/biochemistryData';
import {
  CheckCircle,
  Clock,
  Cpu,
  FileCheck2,
  HelpCircle,
  Microscope,
  Pipette,
  ShieldAlert,
  TestTube,
} from 'lucide-react';

export const LabWorkflowVisualizer: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(1);
  const [selectedTubeIndex, setSelectedTubeIndex] = useState<number>(0);

  const currentStep = LAB_WORKFLOW_STEPS.find((s) => s.step === activeStep) || LAB_WORKFLOW_STEPS[0];

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden space-y-6 p-6 sm:p-8">
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <span className="px-3 py-1 text-xs font-semibold rounded-full bg-cyan-50 text-cyan-700 border border-cyan-200">
            Klinik Laboratuvarın Perde Arkası
          </span>
          <h3 className="text-2xl font-bold text-slate-900 mt-2">
            Bir Damla Kanın Rapor Olma Yolculuğu
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl">
            Modern tıpta klinik kararların %70’i biyokimya laboratuvarı verilerine dayanır. Bir sonucun güvenilir çıkması için geçen titiz aşamalar:
          </p>
        </div>

        {/* Step Indicator Badges */}
        <div className="flex items-center gap-2">
          {LAB_WORKFLOW_STEPS.map((s) => (
            <button
              key={s.step}
              onClick={() => setActiveStep(s.step)}
              className={`w-9 h-9 rounded-2xl flex items-center justify-center font-bold text-xs transition-all ${
                activeStep === s.step
                  ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/30 scale-110'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              0{s.step}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Step Timeline Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {LAB_WORKFLOW_STEPS.map((step) => {
          const isSelected = activeStep === step.step;
          return (
            <div
              key={step.step}
              onClick={() => setActiveStep(step.step)}
              className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                isSelected
                  ? 'bg-cyan-50/70 border-cyan-400 shadow-md ring-2 ring-cyan-200'
                  : 'bg-slate-50 border-slate-200 hover:bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-1">
                <span>Adım 0{step.step}</span>
                {isSelected && (
                  <span className="w-2 h-2 rounded-full bg-cyan-600 animate-ping" />
                )}
              </div>
              <h4 className="font-bold text-slate-900 text-sm">{step.title}</h4>
              <p className="text-[11px] text-cyan-700 font-medium mt-1 truncate">
                {step.phase}
              </p>
            </div>
          );
        })}
      </div>

      {/* Selected Step Detailed Inspection */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-cyan-950 text-white p-6 sm:p-8 rounded-3xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 text-xs font-semibold">
            {activeStep === 1 && <TestTube className="w-3.5 h-3.5" />}
            {activeStep === 2 && <Clock className="w-3.5 h-3.5" />}
            {activeStep === 3 && <Cpu className="w-3.5 h-3.5" />}
            {activeStep === 4 && <FileCheck2 className="w-3.5 h-3.5" />}
            <span>{currentStep.phase}</span>
          </div>

          <h4 className="text-2xl font-bold">{currentStep.title}</h4>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            {currentStep.description}
          </p>

          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 flex items-start gap-3 text-xs sm:text-sm text-cyan-100">
            <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-white block font-semibold mb-0.5">
                Neden Bu Kadar Kritik?
              </strong>
              <span>{currentStep.importance}</span>
            </div>
          </div>
        </div>

        {/* Decorative background circle */}
        <div className="absolute right-0 bottom-0 w-80 h-80 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />
      </div>

      {/* Interactive Blood Collection Tube Guide */}
      <div className="pt-4 border-t border-slate-100">
        <div className="mb-4">
          <h4 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Pipette className="w-5 h-5 text-cyan-600" />
            <span>Kan Tüpleri Renk Kodları & İçerikleri Rehberi</span>
          </h4>
          <p className="text-xs text-slate-500">
            Hastanede kan verirken hemşirenin neden farklı renkli tüpler kullandığını hiç merak ettiniz mi?
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-3">
          {TUBE_GUIDE.map((tube, i) => (
            <div
              key={tube.color}
              onClick={() => setSelectedTubeIndex(i)}
              className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                selectedTubeIndex === i
                  ? 'bg-cyan-50/80 border-cyan-400 shadow-md'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <span
                  className={`w-4 h-4 rounded-full border shadow-sm ${
                    tube.color.includes('Sarı')
                      ? 'bg-amber-400 border-amber-500'
                      : tube.color.includes('Mor')
                      ? 'bg-purple-600 border-purple-700'
                      : tube.color.includes('Mavi')
                      ? 'bg-sky-400 border-sky-500'
                      : tube.color.includes('Yeşil')
                      ? 'bg-emerald-500 border-emerald-600'
                      : 'bg-slate-400 border-slate-500'
                  }`}
                />
                <h5 className="font-bold text-slate-900 text-xs sm:text-sm truncate">
                  {tube.color}
                </h5>
              </div>
              <p className="text-[11px] text-slate-500 font-medium mb-1">
                Katkı: <span className="text-slate-800">{tube.additive}</span>
              </p>
              <p className="text-[11px] text-slate-600 line-clamp-2">
                {tube.tests}
              </p>
            </div>
          ))}
        </div>

        {/* Selected Tube Insight */}
        <div className="mt-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700 flex items-start gap-3">
          <TestTube className="w-5 h-5 text-cyan-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-slate-900">
              {TUBE_GUIDE[selectedTubeIndex].color} Tüp Mekanizması:{' '}
            </span>
            <span>{TUBE_GUIDE[selectedTubeIndex].process} </span>
            <span className="text-cyan-700 font-medium">
              (Çalışılan Testler: {TUBE_GUIDE[selectedTubeIndex].tests})
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
