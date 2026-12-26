import { useState } from 'react';
import {
  CheckCircle2,
  Factory,
  FlaskConical,
  Leaf,
  Recycle,
  Pill,
  Zap,
  Wheat,
  Flame,
  XCircle,
  ArrowLeft,
} from 'lucide-react';
import { PageBanner } from './PageBanner';
import { MathFormula } from './MathFormula';
import { REAL_WORLD_TOPICS } from '../data/realWorldTopics';
import type { RealWorldTopic } from '../types';
import { formatVN, isApproxEqual, parseFlexibleNumber } from '../utils/math';
import { playCorrectSound, playWrongSound } from '../utils/sound';

interface RealWorldViewProps {
  exploredIds: string[];
  onExploreTopic: (topicId: string) => void;
  soundEnabled: boolean;
}

function TopicIllustration({ kind }: { kind: RealWorldTopic['svgKind'] }) {
  const map = {
    lime: { bg: 'from-amber-100 to-orange-50 dark:from-amber-950/60 dark:to-slate-900', Icon: Flame, color: 'text-amber-600 dark:text-amber-400' },
    ferment: { bg: 'from-teal-100 to-cyan-50 dark:from-teal-950/60 dark:to-slate-900', Icon: FlaskConical, color: 'text-teal-600 dark:text-teal-400' },
    ethanol: { bg: 'from-emerald-100 to-teal-50 dark:from-emerald-950/60 dark:to-slate-900', Icon: Leaf, color: 'text-emerald-600 dark:text-emerald-400' },
    fertilizer: { bg: 'from-sky-100 to-blue-50 dark:from-sky-950/60 dark:to-slate-900', Icon: Wheat, color: 'text-sky-600 dark:text-sky-400' },
    metal: { bg: 'from-slate-200 to-sky-50 dark:from-slate-800 dark:to-slate-900', Icon: Recycle, color: 'text-blue-600 dark:text-blue-400' },
    pharma: { bg: 'from-cyan-100 to-teal-50 dark:from-cyan-950/60 dark:to-slate-900', Icon: Pill, color: 'text-teal-600 dark:text-teal-400' },
    energy: { bg: 'from-amber-100 to-yellow-50 dark:from-amber-950/50 dark:to-slate-900', Icon: Zap, color: 'text-amber-600 dark:text-amber-400' },
    green: { bg: 'from-emerald-100 to-green-50 dark:from-emerald-950/60 dark:to-slate-900', Icon: Factory, color: 'text-emerald-700 dark:text-emerald-400' },
  };
  const cfg = map[kind];
  const Icon = cfg.Icon;
  return (
    <div className={`h-28 w-full rounded-xl bg-gradient-to-br ${cfg.bg} border border-slate-200/70 dark:border-slate-700/60 flex items-center justify-center relative overflow-hidden`}>
      <svg viewBox="0 0 240 100" className="absolute inset-0 w-full h-full opacity-25 pointer-events-none">
        <circle cx="30" cy="20" r="26" fill="currentColor" className={cfg.color} />
        <circle cx="210" cy="85" r="34" fill="currentColor" className={cfg.color} />
        <path d="M0 78 Q70 50 140 76 T240 60" fill="none" stroke="currentColor" strokeWidth="2" className={cfg.color} />
      </svg>
      <Icon className={`w-10 h-10 relative z-10 ${cfg.color}`} />
    </div>
  );
}

export function RealWorldView({ exploredIds, onExploreTopic, soundEnabled }: RealWorldViewProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const [calcInput, setCalcInput] = useState('');
  const [calcResult, setCalcResult] = useState<'correct' | 'wrong' | null>(null);

  const activeTopic = REAL_WORLD_TOPICS.find((t) => t.id === activeId) || null;

  const openTopic = (topic: RealWorldTopic) => {
    setActiveId(topic.id);
    setQuizAnswer(null);
    setCalcInput('');
    setCalcResult(null);
    onExploreTopic(topic.id);
  };

  const handleCheckCalc = (topic: RealWorldTopic) => {
    const val = parseFlexibleNumber(calcInput);
    if (val === null) return;
    const ok = isApproxEqual(val, topic.calculation.answer);
    setCalcResult(ok ? 'correct' : 'wrong');
    if (ok) playCorrectSound(soundEnabled);
    else playWrongSound(soundEnabled);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <PageBanner
        image="efficiency"
        kicker="Ứng dụng thực tiễn & Phát triển bền vững"
        title="Hóa học trong đời sống và sản xuất"
        subtitle="Khám phá 8 lĩnh vực nơi hiệu suất phản ứng quyết định hiệu quả kinh tế, an toàn thực phẩm và bảo vệ môi trường."
      />

      {activeTopic ? (
        <article className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111D2C] p-6 sm:p-8 space-y-6 animate-fade-in">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => setActiveId(null)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 dark:text-teal-400 hover:underline cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Quay lại 8 chủ đề
            </button>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {activeTopic.category} · Hiệu suất điển hình: {activeTopic.yieldRange}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4">
              <TopicIllustration kind={activeTopic.svgKind} />
              <div className="mt-4 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-800/70">
                <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5 mb-1">
                  <Leaf className="w-4 h-4" />
                  Thông điệp môi trường
                </p>
                <p className="text-sm text-emerald-900 dark:text-emerald-100 leading-relaxed">
                  {activeTopic.envMessage}
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-5">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">{activeTopic.title}</h2>
                <div className="mt-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/45 border border-slate-200 dark:border-slate-700">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Phương trình hóa học liên quan</p>
                  <MathFormula display latex={activeTopic.equationLatex} className="text-sm sm:text-base" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm leading-relaxed">
                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                  <h3 className="font-bold text-slate-900 dark:text-white mb-1">Vai trò của hiệu suất</h3>
                  <p className="text-slate-600 dark:text-slate-300">{activeTopic.roleOfYield}</p>
                </div>
                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                  <h3 className="font-bold text-slate-900 dark:text-white mb-1">Tình huống thực tế</h3>
                  <p className="text-slate-600 dark:text-slate-300">{activeTopic.realSituation}</p>
                </div>
              </div>

              {/* Application question */}
              <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/30">
                <p className="text-xs font-semibold text-sky-700 dark:text-sky-400 mb-1">Câu hỏi vận dụng</p>
                <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white mb-3">
                  {activeTopic.question.prompt}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeTopic.question.options.map((opt, idx) => {
                    const isRight = idx === activeTopic.question.correctIndex;
                    const chosen = quizAnswer === idx;
                    let cls = 'text-left p-3 rounded-lg border text-xs sm:text-sm transition-colors cursor-pointer ';
                    if (quizAnswer === null) {
                      cls += 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-teal-500';
                    } else if (isRight) {
                      cls += 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-100';
                    } else if (chosen) {
                      cls += 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-100';
                    } else {
                      cls += 'border-slate-200 dark:border-slate-800 opacity-60';
                    }
                    return (
                      <button
                        key={idx}
                        onClick={() => {
                          setQuizAnswer(idx);
                          if (idx === activeTopic.question.correctIndex) playCorrectSound(soundEnabled);
                          else playWrongSound(soundEnabled);
                        }}
                        className={cls}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {quizAnswer !== null && (
                  <p className="mt-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    <strong>Giải thích:</strong> {activeTopic.question.explanation}
                  </p>
                )}
              </div>

              {/* Calculation task */}
              <div className="p-5 rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/50 dark:bg-teal-950/25">
                <p className="text-xs font-semibold text-teal-800 dark:text-teal-300 mb-1">Bài tập tính toán thực tiễn</p>
                <p className="text-sm font-medium text-slate-900 dark:text-white mb-2">
                  {activeTopic.calculation.prompt}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 mb-3">
                  Gợi ý: {activeTopic.calculation.hint}
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <input
                    type="text"
                    inputMode="decimal"
                    value={calcInput}
                    onChange={(e) => setCalcInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleCheckCalc(activeTopic)}
                    placeholder="Nhập đáp án..."
                    className="w-36 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 font-mono text-sm tabular-nums"
                  />
                  <span className="text-xs font-mono text-slate-500">{activeTopic.calculation.unit}</span>
                  <button
                    onClick={() => handleCheckCalc(activeTopic)}
                    className="px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold cursor-pointer"
                  >
                    Kiểm tra
                  </button>
                </div>
                {calcResult === 'correct' && (
                  <p className="mt-2.5 text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    Đúng rồi! {activeTopic.calculation.solution}
                  </p>
                )}
                {calcResult === 'wrong' && (
                  <p className="mt-2.5 text-xs sm:text-sm font-semibold text-rose-700 dark:text-rose-400 flex items-center gap-1.5">
                    <XCircle className="w-4 h-4" />
                    Chưa chính xác. Đáp án đúng là {formatVN(activeTopic.calculation.answer, 2)} {activeTopic.calculation.unit}. ({activeTopic.calculation.solution})
                  </p>
                )}
              </div>
            </div>
          </div>
        </article>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {REAL_WORLD_TOPICS.map((topic) => {
            const explored = exploredIds.includes(topic.id);
            return (
              <button
                key={topic.id}
                onClick={() => openTopic(topic)}
                className="text-left group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111D2C] p-4 hover:border-teal-500 dark:hover:border-teal-500 transition-all cursor-pointer flex flex-col"
              >
                <TopicIllustration kind={topic.svgKind} />
                <div className="mt-3.5 flex-1 flex flex-col">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {topic.category} · {topic.yieldRange}
                  </p>
                  <h2 className="mt-1 text-base font-bold text-slate-900 dark:text-white group-hover:text-teal-700 dark:group-hover:text-teal-400 transition-colors">
                    {topic.title}
                  </h2>
                  <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed flex-1">
                    {topic.roleOfYield}
                  </p>
                  <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold">
                    <span className="text-teal-700 dark:text-teal-400">Khám phá chi tiết →</span>
                    {explored && (
                      <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Đã xem
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
