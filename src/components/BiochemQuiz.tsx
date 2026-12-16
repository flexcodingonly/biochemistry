import React, { useState } from 'react';
import { MYTH_BUSTER_QUIZ } from '../data/biochemistryData';
import { CheckCircle2, XCircle, HelpCircle, RotateCcw, Award } from 'lucide-react';

export const BiochemQuiz: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);

  const question = MYTH_BUSTER_QUIZ[currentIdx];

  const handleSelect = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);
    if (idx === question.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < MYTH_BUSTER_QUIZ.length) {
      setCurrentIdx((c) => c + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setQuizFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setQuizFinished(false);
  };

  return (
    <div className="bg-white rounded-3xl border border-cyan-100 shadow-xl p-6 sm:p-8 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-cyan-100 text-cyan-700 flex items-center justify-center font-bold">
            <HelpCircle className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-base sm:text-lg">
              Halk Sağlığı: Doğru Bilinen Yanlışlar Testi
            </h4>
            <p className="text-xs text-slate-500">
              Laboratuvar ve tahlil bilginizi 4 pratik soruyla test edin
            </p>
          </div>
        </div>

        {!quizFinished && (
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 text-slate-600">
            Soru {currentIdx + 1} / {MYTH_BUSTER_QUIZ.length}
          </span>
        )}
      </div>

      {!quizFinished ? (
        <div className="space-y-6">
          <h5 className="text-base sm:text-lg font-semibold text-slate-900 leading-snug">
            {question.question}
          </h5>

          <div className="space-y-3">
            {question.options.map((opt, idx) => {
              const isChosen = selectedOption === idx;
              const isCorrect = idx === question.correctIndex;
              let btnClass = 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100';

              if (isAnswered) {
                if (isCorrect) {
                  btnClass = 'bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold ring-2 ring-emerald-200';
                } else if (isChosen) {
                  btnClass = 'bg-rose-50 border-rose-400 text-rose-900';
                } else {
                  btnClass = 'opacity-50 bg-slate-50 border-slate-200 text-slate-400';
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(idx)}
                  disabled={isAnswered}
                  className={`w-full text-left p-4 rounded-2xl border text-xs sm:text-sm transition-all flex items-start gap-3 ${btnClass}`}
                >
                  <span className="w-6 h-6 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-xs font-bold shrink-0">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="flex-1 leading-relaxed">{opt}</span>
                  {isAnswered && isCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  )}
                  {isAnswered && isChosen && !isCorrect && (
                    <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation reveal */}
          {isAnswered && (
            <div className="p-4 rounded-2xl bg-cyan-50 border border-cyan-200 text-xs sm:text-sm text-cyan-950 space-y-2 animate-fadeIn">
              <strong className="block font-bold text-cyan-900">
                {selectedOption === question.correctIndex ? 'Tebrikler, Doğru!' : 'Doğru Cevabın Tıbbi Açıklaması:'}
              </strong>
              <p className="leading-relaxed">{question.explanation}</p>
              <div className="pt-2 text-right">
                <button
                  onClick={handleNext}
                  className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 text-white font-semibold rounded-xl text-xs shadow-md transition-all"
                >
                  {currentIdx + 1 < MYTH_BUSTER_QUIZ.length ? 'Sonraki Soruya Geç' : 'Sonucu Gör'}
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-6 space-y-4">
          <div className="w-16 h-16 rounded-full bg-cyan-100 text-cyan-600 flex items-center justify-center mx-auto">
            <Award className="w-8 h-8" />
          </div>
          <h5 className="text-2xl font-bold text-slate-900">Testi Tamamladınız!</h5>
          <p className="text-sm text-slate-600">
            {score} / {MYTH_BUSTER_QUIZ.length} doğru yanıt verdiniz.
          </p>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Klinik biyokimya ve tahlil süreçleri hakkında bilinçli bir hasta olmak, sağlığınızı korumanın en önemli adımlarından biridir.
          </p>
          <button
            onClick={handleRestart}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-all shadow-md"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Testi Tekrar Çöz</span>
          </button>
        </div>
      )}
    </div>
  );
};
