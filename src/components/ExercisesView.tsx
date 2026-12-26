import { useState } from 'react';
import {
  BookOpen,
  Calculator,
  CheckCircle2,
  Eye,
  Lightbulb,
  XCircle,
} from 'lucide-react';
import { EXERCISE_TYPES } from '../data/exerciseTypes';
import type { DifficultyLevel, ExerciseItem } from '../types';
import { MathFormula } from './MathFormula';
import { SmartCalculator } from './SmartCalculator';
import { formatVN, isApproxEqual, parseFlexibleNumber } from '../utils/math';
import { playCorrectSound, playWrongSound } from '../utils/sound';

interface ExercisesViewProps {
  initialTab?: string;
  completedExercises: string[];
  onSolveExercise: (exerciseId: string, typeId: number, correct: boolean) => void;
  soundEnabled: boolean;
}

const LEVEL_LABELS: Record<DifficultyLevel, string> = {
  basic: 'Cơ bản',
  intermediate: 'Vận dụng',
  advanced: 'Vận dụng cao',
};

const LEVEL_STYLES: Record<DifficultyLevel, string> = {
  basic: 'text-emerald-700 dark:text-emerald-400',
  intermediate: 'text-sky-700 dark:text-sky-400',
  advanced: 'text-amber-700 dark:text-amber-400',
};

export function ExercisesView({
  initialTab,
  completedExercises,
  onSolveExercise,
  soundEnabled,
}: ExercisesViewProps) {
  const [subTab, setSubTab] = useState<'practice' | 'calculator'>(
    initialTab === 'calculator' ? 'calculator' : 'practice'
  );
  const [selectedTypeId, setSelectedTypeId] = useState(1);
  const [levelFilter, setLevelFilter] = useState<'all' | DifficultyLevel>('all');
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<Record<string, 'correct' | 'wrong' | 'invalid'>>({});
  const [showHint, setShowHint] = useState<Record<string, boolean>>({});
  const [showSolution, setShowSolution] = useState<Record<string, boolean>>({});

  const currentType = EXERCISE_TYPES.find((t) => t.id === selectedTypeId) || EXERCISE_TYPES[0];
  const filteredPractices =
    levelFilter === 'all'
      ? currentType.practices
      : currentType.practices.filter((p) => p.level === levelFilter);

  const handleCheck = (item: ExerciseItem) => {
    const val = parseFlexibleNumber(inputs[item.id] || '');
    if (val === null) {
      setFeedback((prev) => ({ ...prev, [item.id]: 'invalid' }));
      return;
    }
    const ok = isApproxEqual(val, item.answer, item.tolerance);
    setFeedback((prev) => ({ ...prev, [item.id]: ok ? 'correct' : 'wrong' }));
    onSolveExercise(item.id, item.typeId, ok);
    if (ok) {
      playCorrectSound(soundEnabled);
    } else {
      playWrongSound(soundEnabled);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Các dạng bài tập & Máy tính thông minh
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            10 dạng toán trọng tâm · 20 ví dụ giải chi tiết · 100 bài tập luyện tập có gợi ý và chấm tự động.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800">
          <button
            onClick={() => setSubTab('practice')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'practice'
                ? 'bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            10 dạng bài tập
          </button>
          <button
            onClick={() => setSubTab('calculator')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'calculator'
                ? 'bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Calculator className="w-4 h-4" />
            Máy tính thông minh
          </button>
        </div>
      </div>

      {subTab === 'calculator' ? (
        <SmartCalculator />
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Type selector rail */}
          <aside className="xl:col-span-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111D2C] p-3 space-y-1">
            {EXERCISE_TYPES.map((t) => {
              const solvedCount = t.practices.filter((p) => completedExercises.includes(p.id)).length;
              const active = t.id === selectedTypeId;
              return (
                <button
                  key={t.id}
                  onClick={() => setSelectedTypeId(t.id)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                    active
                      ? 'bg-teal-600 text-white font-semibold'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                  }`}
                >
                  <span className="truncate">{t.shortTitle}</span>
                  <span
                    className={`font-mono text-xs tabular-nums shrink-0 ${
                      active ? 'text-teal-100' : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {solvedCount}/10
                  </span>
                </button>
              );
            })}
          </aside>

          {/* Main type content */}
          <div className="xl:col-span-9 space-y-6">
            {/* Method + Formulas */}
            <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111D2C] p-6 sm:p-7">
              <p className="text-xs font-semibold text-teal-700 dark:text-teal-400 mb-1">
                Dạng {currentType.id} / 10
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                {currentType.title}
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {currentType.summary}
              </p>

              <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-7 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/45 border border-slate-200 dark:border-slate-700">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                    Phương pháp giải
                  </p>
                  <ol className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-decimal list-inside">
                    {currentType.methodSteps.map((st, idx) => (
                      <li key={idx} className="leading-relaxed">{st}</li>
                    ))}
                  </ol>
                </div>
                <div className="lg:col-span-5 p-4 rounded-xl bg-teal-50/70 dark:bg-teal-950/35 border border-teal-200 dark:border-teal-800/70 flex flex-col justify-center gap-2">
                  <p className="text-xs font-semibold text-teal-800 dark:text-teal-300">Công thức áp dụng</p>
                  {currentType.formulaLatex.map((f, idx) => (
                    <MathFormula key={idx} display latex={f} className="text-sm sm:text-base" />
                  ))}
                </div>
              </div>

              {/* 2 Worked Examples */}
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentType.examples.map((ex, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/40 dark:bg-slate-900/35"
                  >
                    <p className="text-xs font-semibold text-sky-700 dark:text-sky-400 mb-1">
                      {ex.title} (giải chi tiết)
                    </p>
                    <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">{ex.statement}</p>
                    {ex.equationLatex && (
                      <div className="my-2">
                        <MathFormula display latex={ex.equationLatex} className="text-xs sm:text-sm" />
                      </div>
                    )}
                    <div className="mt-2 pt-2 border-t border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-600 dark:text-slate-300 space-y-1">
                      {ex.steps.map((s, sIdx) => (
                        <p key={sIdx}>• {s}</p>
                      ))}
                      <p className="font-semibold text-teal-700 dark:text-teal-400 pt-1">
                        Đáp án: {ex.resultText}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 10 Practice Problems */}
            <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111D2C] p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Bài tập luyện tập ({filteredPractices.length}/10)
                </h3>
                <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
                  {(['all', 'basic', 'intermediate', 'advanced'] as const).map((lvl) => (
                    <button
                      key={lvl}
                      onClick={() => setLevelFilter(lvl)}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        levelFilter === lvl
                          ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {lvl === 'all' ? 'Tất cả' : LEVEL_LABELS[lvl]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                {filteredPractices.map((item, idx) => {
                  const status = feedback[item.id];
                  const solved = completedExercises.includes(item.id);
                  return (
                    <div
                      key={item.id}
                      className={`p-4 sm:p-5 rounded-xl border transition-colors ${
                        status === 'correct' || (solved && !status)
                          ? 'border-emerald-300 dark:border-emerald-800/80 bg-emerald-50/40 dark:bg-emerald-950/20'
                          : status === 'wrong'
                          ? 'border-rose-300 dark:border-rose-800/80 bg-rose-50/40 dark:bg-rose-950/20 animate-shake'
                          : 'border-slate-200 dark:border-slate-700 bg-slate-50/40 dark:bg-slate-800/25'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-2">
                        <span className="font-mono text-slate-500 dark:text-slate-400">
                          Bài {idx + 1} · <span className={LEVEL_STYLES[item.level]}>{LEVEL_LABELS[item.level]}</span>
                          {item.conditionsNote ? ` · ${item.conditionsNote}` : ''}
                        </span>
                        {solved && (
                          <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Đã hoàn thành
                          </span>
                        )}
                      </div>

                      <p className="text-sm sm:text-[15px] text-slate-800 dark:text-slate-100 leading-relaxed">
                        {item.question}
                      </p>
                      {item.equationLatex && (
                        <div className="my-2">
                          <MathFormula display latex={item.equationLatex} className="text-sm" />
                        </div>
                      )}

                      <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            inputMode="decimal"
                            value={inputs[item.id] || ''}
                            onChange={(e) => setInputs((p) => ({ ...p, [item.id]: e.target.value }))}
                            onKeyDown={(e) => e.key === 'Enter' && handleCheck(item)}
                            placeholder="Nhập đáp án số..."
                            className="w-40 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-sm font-mono tabular-nums text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                          />
                          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">{item.unit}</span>
                        </div>

                        <button
                          onClick={() => handleCheck(item)}
                          className="px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Kiểm tra đáp án
                        </button>
                        <button
                          onClick={() => setShowHint((p) => ({ ...p, [item.id]: !p[item.id] }))}
                          className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                          Gợi ý
                        </button>
                        <button
                          onClick={() => setShowSolution((p) => ({ ...p, [item.id]: !p[item.id] }))}
                          className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5 text-sky-500" />
                          Xem lời giải
                        </button>
                      </div>

                      {status === 'correct' && (
                        <p className="mt-2.5 text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5 animate-pop">
                          <CheckCircle2 className="w-4 h-4" />
                          Chính xác! Đáp án là {formatVN(item.answer, 2)} {item.unit}.
                        </p>
                      )}
                      {status === 'wrong' && (
                        <p className="mt-2.5 text-xs sm:text-sm font-semibold text-rose-700 dark:text-rose-400 flex items-center gap-1.5">
                          <XCircle className="w-4 h-4" />
                          Chưa đúng, bạn hãy xem gợi ý và tính lại nhé (hỗ trợ cả dấu phẩy và dấu chấm).
                        </p>
                      )}
                      {status === 'invalid' && (
                        <p className="mt-2.5 text-xs sm:text-sm text-amber-700 dark:text-amber-400">
                          Vui lòng nhập một số hợp lệ trước khi kiểm tra.
                        </p>
                      )}

                      {showHint[item.id] && (
                        <div className="mt-3 p-3 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 text-xs sm:text-sm text-amber-900 dark:text-amber-200">
                          <strong>Gợi ý:</strong> {item.hint}
                        </div>
                      )}
                      {showSolution[item.id] && (
                        <div className="mt-3 p-3 rounded-lg bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800/70 text-xs sm:text-sm text-sky-900 dark:text-sky-100 space-y-1">
                          <p className="font-semibold">Lời giải chi tiết:</p>
                          {item.solution.map((s, si) => (
                            <p key={si}>• {s}</p>
                          ))}
                          <p className="font-semibold text-teal-700 dark:text-teal-300">
                            Đáp án: {formatVN(item.answer, 2)} {item.unit}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        </div>
      )}
    </div>
  );
}
