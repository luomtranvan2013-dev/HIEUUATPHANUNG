import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Factory,
  Flag,
  Gamepad2,
  Puzzle,
  RotateCw,
  Trophy,
  XCircle,
} from 'lucide-react';
import {
  CHEMIST_QUIZ_15,
  FACTORY_LEVELS,
  FORMULA_CHALLENGES,
  RACE_QUESTIONS,
  WHEEL_SEGMENTS,
} from '../data/gameData';
import { EXERCISE_TYPES } from '../data/exerciseTypes';
import type { StudentProgress } from '../types';
import { formatVN, isApproxEqual, parseFlexibleNumber } from '../utils/math';
import {
  playClickSound,
  playCorrectSound,
  playFanfareSound,
  playWrongSound,
} from '../utils/sound';

type GameId = 'chemistQuiz' | 'rescueFactory' | 'spinWheel' | 'formulaMatch' | 'chemRace';

interface GamesViewProps {
  highScores: StudentProgress['gameHighScores'];
  onGameScore: (game: GameId, score: number) => void;
  soundEnabled: boolean;
}

const GAME_TABS: { id: GameId; title: string; subtitle: string; Icon: typeof Trophy }[] = [
  { id: 'chemistQuiz', title: 'Nhà hóa học thông thái', subtitle: '15 câu · đếm ngược', Icon: Trophy },
  { id: 'rescueFactory', title: 'Giải cứu nhà máy', subtitle: '5 cấp độ kỹ sư', Icon: Factory },
  { id: 'spinWheel', title: 'Vòng quay hiệu suất', subtitle: 'Quay ngẫu nhiên', Icon: RotateCw },
  { id: 'formulaMatch', title: 'Ghép công thức', subtitle: 'Kéo thả đại lượng', Icon: Puzzle },
  { id: 'chemRace', title: 'Đường đua hóa học', subtitle: 'Vượt 10 chặng', Icon: Flag },
];

export function GamesView({ highScores, onGameScore, soundEnabled }: GamesViewProps) {
  const [activeGame, setActiveGame] = useState<GameId>('chemistQuiz');

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
          <Gamepad2 className="w-7 h-7 text-teal-600 dark:text-teal-400" />
          Trò chơi thử thách
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          5 trò chơi tương tác giúp củng cố công thức, phản xạ tính toán và tư duy kỹ sư hóa học.
        </p>
      </div>

      {/* 5 Game Selector Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3">
        {GAME_TABS.map((g) => {
          const active = activeGame === g.id;
          const Icon = g.Icon;
          return (
            <button
              key={g.id}
              onClick={() => {
                setActiveGame(g.id);
                playClickSound(soundEnabled);
              }}
              className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                active
                  ? 'bg-teal-600 border-teal-600 text-white'
                  : 'bg-white dark:bg-[#111D2C] border-slate-200 dark:border-slate-800 hover:border-teal-500 text-slate-800 dark:text-slate-100'
              }`}
            >
              <Icon className={`w-5 h-5 mb-2 ${active ? 'text-amber-300' : 'text-teal-600 dark:text-teal-400'}`} />
              <p className="text-sm font-bold leading-snug">{g.title}</p>
              <p className={`text-xs mt-0.5 ${active ? 'text-teal-100' : 'text-slate-500 dark:text-slate-400'}`}>
                {g.subtitle} · Kỷ lục: <span className="font-mono tabular-nums">{highScores[g.id]}</span>
              </p>
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111D2C] p-6 sm:p-8">
        {activeGame === 'chemistQuiz' && (
          <ChemistQuizGame onScore={(s) => onGameScore('chemistQuiz', s)} soundEnabled={soundEnabled} />
        )}
        {activeGame === 'rescueFactory' && (
          <RescueFactoryGame onScore={(s) => onGameScore('rescueFactory', s)} soundEnabled={soundEnabled} />
        )}
        {activeGame === 'spinWheel' && (
          <SpinWheelGame onScore={(s) => onGameScore('spinWheel', s)} soundEnabled={soundEnabled} />
        )}
        {activeGame === 'formulaMatch' && (
          <FormulaMatchGame onScore={(s) => onGameScore('formulaMatch', s)} soundEnabled={soundEnabled} />
        )}
        {activeGame === 'chemRace' && (
          <ChemRaceGame onScore={(s) => onGameScore('chemRace', s)} soundEnabled={soundEnabled} />
        )}
      </div>
    </div>
  );
}

/* ---------------- Game 1: Ai là nhà hóa học thông thái? ---------------- */
function ChemistQuizGame({ onScore, soundEnabled }: { onScore: (s: number) => void; soundEnabled: boolean }) {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(25);
  const [finished, setFinished] = useState(false);

  const q = CHEMIST_QUIZ_15[idx];

  useEffect(() => {
    if (finished || selected !== null) return;
    if (timeLeft <= 0) {
      setSelected(-1);
      playWrongSound(soundEnabled);
      return;
    }
    const t = window.setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(t);
  }, [timeLeft, finished, selected, soundEnabled]);

  const handleSelect = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    if (optIdx === q.correctIndex) {
      const next = score + q.points + Math.floor(timeLeft / 5);
      setScore(next);
      playCorrectSound(soundEnabled);
    } else {
      playWrongSound(soundEnabled);
    }
  };

  const handleNext = () => {
    if (idx + 1 >= CHEMIST_QUIZ_15.length) {
      setFinished(true);
      onScore(score);
      playFanfareSound(soundEnabled);
    } else {
      setIdx(idx + 1);
      setSelected(null);
      setTimeLeft(25);
    }
  };

  const handleRestart = () => {
    setIdx(0);
    setScore(0);
    setSelected(null);
    setTimeLeft(25);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="text-center py-8 space-y-4">
        <Trophy className="w-12 h-12 text-amber-500 mx-auto" />
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">Hoàn thành 15 câu hỏi!</h2>
        <p className="text-lg text-slate-700 dark:text-slate-300">
          Tổng điểm của bạn: <strong className="font-mono text-teal-700 dark:text-teal-400 tabular-nums">{score} điểm</strong>
        </p>
        <button
          onClick={handleRestart}
          className="px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold cursor-pointer"
        >
          Chơi lại
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5 max-w-3xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
            Trò chơi 1 · Ai là nhà hóa học thông thái?
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400 tabular-nums">
            Câu {idx + 1} / {CHEMIST_QUIZ_15.length} · Điểm: <strong className="text-slate-900 dark:text-white">{score}</strong>
          </p>
        </div>
        <div
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg font-mono text-sm font-bold tabular-nums ${
            timeLeft <= 7 ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300' : 'bg-sky-100 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300'
          }`}
        >
          <Clock className="w-4 h-4" />
          {timeLeft}s
        </div>
      </div>

      <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
        <div
          className="h-full bg-teal-600 transition-all duration-300"
          style={{ width: `${((idx + 1) / CHEMIST_QUIZ_15.length) * 100}%` }}
        />
      </div>

      <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">{q.question}</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {q.options.map((opt, oIdx) => {
          const isRight = oIdx === q.correctIndex;
          const chosen = selected === oIdx;
          let cls = 'text-left p-4 rounded-xl border text-sm transition-all flex items-start gap-2.5 cursor-pointer ';
          if (selected === null) {
            cls += 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 hover:border-teal-500';
          } else if (isRight) {
            cls += 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-100';
          } else if (chosen) {
            cls += 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-100';
          } else {
            cls += 'border-slate-200 dark:border-slate-800 opacity-55';
          }
          return (
            <button key={oIdx} onClick={() => handleSelect(oIdx)} className={cls}>
              <span className="font-mono text-xs font-bold shrink-0 mt-0.5">{String.fromCharCode(65 + oIdx)}.</span>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-4">
          <div className="text-sm text-slate-700 dark:text-slate-300 flex-1">
            <strong className={selected === q.correctIndex ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}>
              {selected === q.correctIndex ? 'Chính xác!' : selected === -1 ? 'Hết giờ!' : 'Chưa chính xác!'}
            </strong>{' '}
            {q.explanation}
          </div>
          <button
            onClick={handleNext}
            className="px-5 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold cursor-pointer whitespace-nowrap"
          >
            {idx + 1 >= CHEMIST_QUIZ_15.length ? 'Xem tổng kết' : 'Câu tiếp theo'}
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------------- Game 2: Giải cứu nhà máy hóa chất ---------------- */
function RescueFactoryGame({ onScore, soundEnabled }: { onScore: (s: number) => void; soundEnabled: boolean }) {
  const [lvlIdx, setLvlIdx] = useState(0);
  const [input, setInput] = useState('');
  const [status, setStatus] = useState<'idle' | 'ok' | 'wrong'>('idle');
  const [showHint, setShowHint] = useState(false);
  const [totalSavedKg, setTotalSavedKg] = useState(0);
  const [totalSavedVND, setTotalSavedVND] = useState(0);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const lvl = FACTORY_LEVELS[lvlIdx];

  const handleSubmit = () => {
    const val = parseFlexibleNumber(input);
    if (val === null) return;
    if (isApproxEqual(val, lvl.answer)) {
      setStatus('ok');
      setTotalSavedKg((x) => x + lvl.wasteSavedKg);
      setTotalSavedVND((x) => x + lvl.costSavedMillionVND);
      const nextScore = score + lvl.level * 25;
      setScore(nextScore);
      onScore(nextScore);
      playCorrectSound(soundEnabled);
    } else {
      setStatus('wrong');
      playWrongSound(soundEnabled);
    }
  };

  const handleNext = () => {
    if (lvlIdx + 1 >= FACTORY_LEVELS.length) {
      setDone(true);
      playFanfareSound(soundEnabled);
    } else {
      setLvlIdx(lvlIdx + 1);
      setInput('');
      setStatus('idle');
      setShowHint(false);
    }
  };

  if (done) {
    return (
      <div className="text-center py-8 space-y-4">
        <Factory className="w-12 h-12 text-teal-600 mx-auto" />
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">Nhà máy đã được giải cứu!</h2>
        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300">
          Bạn đã giúp giảm <strong>{formatVN(totalSavedKg, 1)} kg</strong> lãng phí nguyên liệu và tiết kiệm{' '}
          <strong>{formatVN(totalSavedVND, 1)} triệu đồng</strong> chi phí sản xuất.
        </p>
        <p className="font-mono font-bold text-teal-700 dark:text-teal-400">Tổng điểm: {score}</p>
        <button
          onClick={() => {
            setLvlIdx(0); setInput(''); setStatus('idle'); setShowHint(false);
            setTotalSavedKg(0); setTotalSavedVND(0); setScore(0); setDone(false);
          }}
          className="px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold cursor-pointer"
        >
          Chơi lại từ cấp 1
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-teal-700 dark:text-teal-400">
          Trò chơi 2 · Giải cứu nhà máy hóa chất ({lvlIdx + 1}/5)
        </span>
        <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
          Tiết kiệm: {formatVN(totalSavedKg, 1)} kg · {formatVN(totalSavedVND, 1)} tr.đ
        </span>
      </div>

      <h3 className="text-xl font-bold text-slate-900 dark:text-white">{lvl.title}</h3>
      <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">{lvl.scenario}</p>
      <div className="p-4 rounded-xl bg-sky-50 dark:bg-sky-950/35 border border-sky-200 dark:border-sky-800/70 font-semibold text-slate-900 dark:text-white text-sm sm:text-base">
        Nhiệm vụ: {lvl.question}
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <input
          type="text"
          inputMode="decimal"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
          placeholder="Nhập số..."
          className="w-40 px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-sm tabular-nums"
        />
        <span className="text-sm font-mono text-slate-500">{lvl.unit}</span>
        <button
          onClick={handleSubmit}
          className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold cursor-pointer"
        >
          Áp dụng giải pháp
        </button>
        <button
          onClick={() => setShowHint((h) => !h)}
          className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
        >
          Gợi ý
        </button>
      </div>

      {showHint && (
        <p className="text-xs sm:text-sm text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/30 p-3 rounded-lg border border-amber-200 dark:border-amber-800">
          Gợi ý kỹ thuật: {lvl.hint}
        </p>
      )}
      {status === 'ok' && (
        <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-semibold text-emerald-800 dark:text-emerald-200 flex items-center gap-1.5">
            <CheckCircle2 className="w-5 h-5" />
            Xuất sắc! Đáp án {formatVN(lvl.answer, 2)} {lvl.unit}. Giảm {formatVN(lvl.wasteSavedKg, 1)} kg hao hụt!
          </p>
          <button onClick={handleNext} className="px-4 py-2 rounded-lg bg-emerald-600 text-white text-xs font-semibold cursor-pointer">
            {lvlIdx + 1 >= FACTORY_LEVELS.length ? 'Hoàn thành nhiệm vụ' : 'Lên cấp tiếp theo'}
          </button>
        </div>
      )}
      {status === 'wrong' && (
        <p className="text-sm font-semibold text-rose-700 dark:text-rose-400 flex items-center gap-1.5">
          <XCircle className="w-4 h-4" />
          Số liệu chưa khớp — hãy kiểm tra lại phép tính hoặc bật gợi ý!
        </p>
      )}
    </div>
  );
}

/* ---------------- Game 3: Vòng quay hiệu suất ---------------- */
function SpinWheelGame({ onScore, soundEnabled }: { onScore: (s: number) => void; soundEnabled: boolean }) {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [activeSegment, setActiveSegment] = useState<number | null>(null);
  const [currentProblem, setCurrentProblem] = useState<{ question: string; answer: number; unit: string; hint: string } | null>(null);
  const [ans, setAns] = useState('');
  const [feedback, setFeedback] = useState<'ok' | 'wrong' | null>(null);
  const [score, setScore] = useState(0);

  const handleSpin = () => {
    if (spinning) return;
    setSpinning(true);
    setFeedback(null);
    setAns('');
    const segIdx = Math.floor(Math.random() * WHEEL_SEGMENTS.length);
    const segAngle = 360 / WHEEL_SEGMENTS.length;
    const extraTurns = 5 * 360;
    const targetRot = rotation + extraTurns + (360 - (segIdx * segAngle + segAngle / 2) - (rotation % 360));
    setRotation(targetRot);
    playClickSound(soundEnabled);

    window.setTimeout(() => {
      setSpinning(false);
      setActiveSegment(segIdx);
      const t = EXERCISE_TYPES.find((x) => x.id === WHEEL_SEGMENTS[segIdx].typeId) || EXERCISE_TYPES[0];
      const randomEx = t.practices[Math.floor(Math.random() * 6)];
      setCurrentProblem({
        question: randomEx.question,
        answer: randomEx.answer,
        unit: randomEx.unit,
        hint: randomEx.hint,
      });
    }, 2400);
  };

  const handleCheck = () => {
    if (!currentProblem) return;
    const val = parseFlexibleNumber(ans);
    if (val === null) return;
    if (isApproxEqual(val, currentProblem.answer)) {
      setFeedback('ok');
      const next = score + 20;
      setScore(next);
      onScore(next);
      playFanfareSound(soundEnabled);
    } else {
      setFeedback('wrong');
      playWrongSound(soundEnabled);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      <div className="lg:col-span-5 flex flex-col items-center gap-4">
        <div className="relative w-64 h-64 sm:w-72 sm:h-72">
          {/* Pointer */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 w-0 h-0 border-l-[10px] border-r-[10px] border-t-[18px] border-l-transparent border-r-transparent border-t-amber-500" />
          <svg
            viewBox="0 0 200 200"
            className="w-full h-full drop-shadow-md"
            style={{
              transform: `rotate(${rotation}deg)`,
              transition: spinning ? 'transform 2.4s cubic-bezier(0.15, 0.85, 0.25, 1)' : 'none',
            }}
          >
            {WHEEL_SEGMENTS.map((seg, i) => {
              const startAngle = (i * 360) / WHEEL_SEGMENTS.length;
              const endAngle = ((i + 1) * 360) / WHEEL_SEGMENTS.length;
              const rad = (a: number) => ((a - 90) * Math.PI) / 180;
              const x1 = 100 + 95 * Math.cos(rad(startAngle));
              const y1 = 100 + 95 * Math.sin(rad(startAngle));
              const x2 = 100 + 95 * Math.cos(rad(endAngle));
              const y2 = 100 + 95 * Math.sin(rad(endAngle));
              const mid = (startAngle + endAngle) / 2;
              const tx = 100 + 62 * Math.cos(rad(mid));
              const ty = 100 + 62 * Math.sin(rad(mid));
              return (
                <g key={seg.typeId}>
                  <path
                    d={`M100 100 L${x1} ${y1} A95 95 0 0 1 ${x2} ${y2} Z`}
                    fill={seg.color}
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                  <text
                    x={tx}
                    y={ty}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill="#ffffff"
                    fontSize="11"
                    fontWeight="700"
                    transform={`rotate(${mid}, ${tx}, ${ty})`}
                  >
                    {seg.label}
                  </text>
                </g>
              );
            })}
            <circle cx="100" cy="100" r="18" fill="#ffffff" />
            <circle cx="100" cy="100" r="8" fill="#0D9488" />
          </svg>
        </div>

        <button
          onClick={handleSpin}
          disabled={spinning}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 disabled:opacity-60 text-white text-sm font-bold cursor-pointer"
        >
          <RotateCw className={`w-4 h-4 ${spinning ? 'animate-spin' : ''}`} />
          {spinning ? 'Đang quay...' : 'Quay ngay'}
        </button>
        <p className="text-sm font-mono font-bold text-teal-700 dark:text-teal-400">Điểm thưởng: {score}</p>
      </div>

      <div className="lg:col-span-7 space-y-4">
        <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
          Trò chơi 3 · Vòng quay hiệu suất
        </p>
        {!currentProblem ? (
          <div className="p-6 rounded-xl bg-slate-50 dark:bg-slate-800/45 border border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
            Bấm <strong>“Quay ngay”</strong> để hệ thống chọn ngẫu nhiên một dạng bài tập từ Dạng 1 đến Dạng 8. Trả lời đúng nhận ngay <strong>+20 điểm thưởng</strong>!
          </div>
        ) : (
          <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/45 border border-slate-200 dark:border-slate-700 space-y-4">
            <p className="text-xs font-semibold text-sky-700 dark:text-sky-400">
              Ô trúng thưởng: {activeSegment !== null ? WHEEL_SEGMENTS[activeSegment].label : ''}
            </p>
            <p className="text-base font-semibold text-slate-900 dark:text-white leading-relaxed">
              {currentProblem.question}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Gợi ý: {currentProblem.hint}</p>
            <div className="flex flex-wrap items-center gap-2.5">
              <input
                type="text"
                inputMode="decimal"
                value={ans}
                onChange={(e) => setAns(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleCheck()}
                placeholder="Nhập đáp án..."
                className="w-40 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 font-mono text-sm"
              />
              <span className="text-sm font-mono text-slate-500">{currentProblem.unit}</span>
              <button
                onClick={handleCheck}
                className="px-5 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold cursor-pointer"
              >
                Nhận điểm thưởng
              </button>
            </div>
            {feedback === 'ok' && (
              <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400 animate-pop">
                Tuyệt vời! Bạn nhận +20 điểm. Hãy quay lượt tiếp theo!
              </p>
            )}
            {feedback === 'wrong' && (
              <p className="text-sm font-semibold text-rose-700 dark:text-rose-400">
                Chưa đúng. Đáp án là {formatVN(currentProblem.answer, 2)} {currentProblem.unit}.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------- Game 4: Ghép công thức (kéo thả + chạm) ---------------- */
function FormulaMatchGame({ onScore, soundEnabled }: { onScore: (s: number) => void; soundEnabled: boolean }) {
  const [cIdx, setCIdx] = useState(0);
  const [pool, setPool] = useState<string[]>(() => [...FORMULA_CHALLENGES[0].tokens].sort(() => Math.random() - 0.5));
  const [placed, setPlaced] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<'ok' | 'wrong' | null>(null);
  const [score, setScore] = useState(0);
  const [dragToken, setDragToken] = useState<string | null>(null);

  const ch = FORMULA_CHALLENGES[cIdx];

  const loadChallenge = (nextIdx: number) => {
    setCIdx(nextIdx);
    const shuffled = [...FORMULA_CHALLENGES[nextIdx].tokens].sort(() => Math.random() - 0.5);
    setPool(shuffled);
    setPlaced([]);
    setFeedback(null);
  };

  const addToken = (tok: string, fromIndex?: number) => {
    setPlaced((p) => [...p, tok]);
    if (fromIndex !== undefined) {
      setPool((p) => p.filter((_, i) => i !== fromIndex));
    } else {
      const i = pool.indexOf(tok);
      if (i >= 0) setPool((p) => p.filter((_, idx) => idx !== i));
    }
    setFeedback(null);
    playClickSound(soundEnabled);
  };

  const removePlaced = (pIdx: number) => {
    const tok = placed[pIdx];
    setPlaced((p) => p.filter((_, i) => i !== pIdx));
    setPool((p) => [...p, tok]);
    setFeedback(null);
  };

  const checkFormula = () => {
    const isOk =
      placed.length === ch.correctOrder.length &&
      placed.every((tok, i) => tok === ch.correctOrder[i]);
    if (isOk) {
      setFeedback('ok');
      const nextScore = score + 25;
      setScore(nextScore);
      onScore(nextScore);
      playCorrectSound(soundEnabled);
    } else {
      setFeedback('wrong');
      playWrongSound(soundEnabled);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="flex items-center justify-between text-xs font-semibold">
        <span className="text-teal-700 dark:text-teal-400">
          Trò chơi 4 · Ghép công thức ({cIdx + 1}/{FORMULA_CHALLENGES.length})
        </span>
        <span className="font-mono text-slate-500">Điểm: {score}</span>
      </div>

      <h3 className="text-xl font-bold text-slate-900 dark:text-white">{ch.title}</h3>
      <p className="text-sm text-slate-600 dark:text-slate-400">
        Kéo thả hoặc bấm vào từng mảnh ghép để sắp xếp đúng thứ tự công thức hóa học.
      </p>

      {/* Drop target */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={() => {
          if (dragToken !== null) {
            addToken(dragToken);
            setDragToken(null);
          }
        }}
        className="min-h-[76px] p-4 rounded-xl border-2 border-dashed border-teal-400 dark:border-teal-600 bg-teal-50/40 dark:bg-teal-950/25 flex flex-wrap items-center gap-2.5"
      >
        <span className="font-mono font-bold text-slate-900 dark:text-white mr-1">{ch.targetLabel}</span>
        {placed.map((tok, i) => (
          <button
            key={`${tok}-${i}`}
            onClick={() => removePlaced(i)}
            className="px-3.5 py-2 rounded-lg bg-teal-600 text-white font-mono text-sm font-bold cursor-pointer hover:bg-teal-700"
            title="Bấm để gỡ mảnh"
          >
            {tok}
          </button>
        ))}
        {placed.length === 0 && (
          <span className="text-xs text-slate-400">Thả các đại lượng vào đây...</span>
        )}
      </div>

      {/* Token pool */}
      <div className="flex flex-wrap gap-2.5">
        {pool.map((tok, i) => (
          <button
            key={`${tok}-${i}`}
            draggable
            onDragStart={() => setDragToken(tok)}
            onClick={() => addToken(tok, i)}
            className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 font-mono text-sm font-bold text-slate-800 dark:text-slate-100 hover:border-teal-500 cursor-grab active:cursor-grabbing"
          >
            {tok}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2.5">
        <button
          onClick={checkFormula}
          disabled={placed.length !== ch.correctOrder.length}
          className="px-5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white text-sm font-semibold cursor-pointer"
        >
          Kiểm tra công thức
        </button>
        <button
          onClick={() => loadChallenge(cIdx)}
          className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-sm text-slate-700 dark:text-slate-200 cursor-pointer"
        >
          Xếp lại
        </button>
        {feedback === 'ok' && (
          <button
            onClick={() => loadChallenge((cIdx + 1) % FORMULA_CHALLENGES.length)}
            className="px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold cursor-pointer"
          >
            Thử công thức khác
          </button>
        )}
      </div>

      {feedback === 'ok' && (
        <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
          Chính xác! {ch.explanation}
        </p>
      )}
      {feedback === 'wrong' && (
        <p className="text-sm font-semibold text-rose-700 dark:text-rose-400">
          Thứ tự chưa đúng — bấm vào mảnh đã ghép để gỡ ra và thử lại nhé!
        </p>
      )}
    </div>
  );
}

/* ---------------- Game 5: Đường đua hóa học ---------------- */
function ChemRaceGame({ onScore, soundEnabled }: { onScore: (s: number) => void; soundEnabled: boolean }) {
  const [pos, setPos] = useState(0); // 0..10
  const [qIdx, setQIdx] = useState(0);
  const [feedback, setFeedback] = useState<'ok' | 'wrong' | null>(null);
  const [score, setScore] = useState(0);

  const finished = pos >= RACE_QUESTIONS.length;
  const q = RACE_QUESTIONS[Math.min(qIdx, RACE_QUESTIONS.length - 1)];

  const handleAnswer = (optIdx: number) => {
    if (feedback !== null || finished) return;
    if (optIdx === q.correctIndex) {
      setFeedback('ok');
      const nextPos = pos + 1;
      const nextScore = score + 15;
      setPos(nextPos);
      setScore(nextScore);
      onScore(nextScore);
      if (nextPos >= RACE_QUESTIONS.length) playFanfareSound(soundEnabled);
      else playCorrectSound(soundEnabled);
    } else {
      setFeedback('wrong');
      playWrongSound(soundEnabled);
    }
  };

  const handleNext = () => {
    setQIdx((i) => (i + 1) % RACE_QUESTIONS.length);
    setFeedback(null);
  };

  const handleReset = () => {
    setPos(0);
    setQIdx(0);
    setFeedback(null);
    setScore(0);
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
        <span className="text-teal-700 dark:text-teal-400">Trò chơi 5 · Đường đua hóa học</span>
        <span className="font-mono text-slate-600 dark:text-slate-300 tabular-nums">
          Vị trí: {pos} / {RACE_QUESTIONS.length} · Điểm: {score}
        </span>
      </div>

      {/* Race Track */}
      <div className="relative h-16 rounded-xl bg-gradient-to-r from-sky-100 via-teal-100 to-emerald-100 dark:from-sky-950/60 dark:via-teal-950/60 dark:to-emerald-950/60 border border-slate-200 dark:border-slate-700 px-6 flex items-center">
        <div className="absolute left-6 right-10 h-1 bg-slate-300 dark:bg-slate-600 rounded-full" />
        <div
          className="relative z-10 w-10 h-10 rounded-full bg-teal-600 text-white flex items-center justify-center font-bold shadow-md transition-all duration-500"
          style={{ marginLeft: `calc(${(pos / RACE_QUESTIONS.length) * 90}%)` }}
          aria-label="Vị trí nhà hóa học"
        >
          {finished ? '★' : 'H'}
        </div>
        <Flag className="absolute right-4 w-6 h-6 text-amber-500" />
      </div>

      {finished ? (
        <div className="text-center py-6 space-y-3">
          <h3 className="text-2xl font-extrabold text-emerald-700 dark:text-emerald-400">Cán đích thành công!</h3>
          <p className="text-sm text-slate-700 dark:text-slate-300">Tổng điểm chặng đua: <strong>{score} điểm</strong></p>
          <button onClick={handleReset} className="px-6 py-2.5 rounded-xl bg-teal-600 text-white text-sm font-semibold cursor-pointer">
            Đua lại
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">{q.question}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {q.options.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(idx)}
                className={`text-left p-3.5 rounded-xl border text-sm transition-colors cursor-pointer ${
                  feedback === null
                    ? 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 hover:border-teal-500'
                    : idx === q.correctIndex
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40'
                    : 'border-slate-200 dark:border-slate-800 opacity-60'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
          {feedback !== null && (
            <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
              <p className="text-sm text-slate-700 dark:text-slate-300">
                <strong className={feedback === 'ok' ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}>
                  {feedback === 'ok' ? 'Tiến thêm 1 bước!' : 'Đứng yên!'}
                </strong>{' '}
                {q.explanation}
              </p>
              <button onClick={handleNext} className="px-4 py-2 rounded-lg bg-teal-600 text-white text-xs font-semibold cursor-pointer">
                Câu tiếp
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
