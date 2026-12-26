import { useEffect, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { CheckCircle2, Clock, FileCheck, RotateCcw, XCircle } from 'lucide-react';
import { PageBanner } from './PageBanner';
import { MathFormula } from './MathFormula';
import { EXAMS, QUESTION_BANK, getQuestionById } from '../data/questionBank';
import { EXERCISE_TYPES } from '../data/exerciseTypes';
import type { BankQuestion, ExamAttempt, ExamConfig, StudentProfile } from '../types';
import { formatDuration, formatVN, isApproxEqual, parseFlexibleNumber } from '../utils/math';
import { playFanfareSound } from '../utils/sound';

interface AssessmentViewProps {
  profile: StudentProfile;
  onSaveAttempt: (attempt: ExamAttempt) => void;
  soundEnabled: boolean;
}

const KIND_LABELS: Record<BankQuestion['kind'], string> = {
  mcq: 'Trắc nghiệm 4 lựa chọn',
  truefalse: 'Đúng / Sai',
  short: 'Trả lời ngắn',
  essay: 'Tự luận',
  practical: 'Bài toán thực tiễn',
};

export function AssessmentView({ profile, onSaveAttempt, soundEnabled }: AssessmentViewProps) {
  const [selectedExam, setSelectedExam] = useState<ExamConfig | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [startTime, setStartTime] = useState(0);
  const [result, setResult] = useState<ExamAttempt | null>(null);

  useEffect(() => {
    if (!selectedExam || result) return;
    if (secondsLeft <= 0) {
      handleSubmit();
      return;
    }
    const t = window.setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, selectedExam, result]);

  const startExam = (exam: ExamConfig) => {
    setSelectedExam(exam);
    setAnswers({});
    setResult(null);
    setSecondsLeft(exam.durationMinutes * 60);
    setStartTime(Date.now());
  };

  const handleSubmit = () => {
    if (!selectedExam) return;
    const questions = selectedExam.questionIds
      .map(getQuestionById)
      .filter((x): x is BankQuestion => Boolean(x));

    let autoEarned = 0;
    let totalMax = 0;
    let essayMax = 0;
    let correctCount = 0;
    let wrongCount = 0;
    let answeredCount = 0;
    const essayResponses: Record<string, string> = {};
    const typeAccuracy: Record<number, { correct: number; total: number }> = {};

    questions.forEach((q) => {
      totalMax += q.maxPoints;
      const raw = (answers[q.id] ?? '').trim();
      if (raw !== '') answeredCount += 1;

      if (q.kind === 'essay') {
        essayMax += q.maxPoints;
        essayResponses[q.id] = raw;
        return;
      }

      if (!typeAccuracy[q.typeId]) {
        typeAccuracy[q.typeId] = { correct: 0, total: 0 };
      }
      typeAccuracy[q.typeId].total += 1;

      let ok = false;
      if (q.kind === 'mcq') {
        ok = raw !== '' && Number(raw) === q.correctIndex;
      } else if (q.kind === 'truefalse') {
        ok = raw === String(q.correctBool);
      } else if (q.kind === 'short' || q.kind === 'practical') {
        const num = parseFlexibleNumber(raw);
        if (num !== null && q.correctNumber !== undefined) {
          ok = isApproxEqual(num, q.correctNumber, q.tolerance);
        }
      }

      if (ok) {
        autoEarned += q.maxPoints;
        correctCount += 1;
        typeAccuracy[q.typeId].correct += 1;
      } else {
        wrongCount += 1;
      }
    });

    const autoMax = totalMax - essayMax;
    const normalizedAuto = totalMax > 0 ? (autoEarned / totalMax) * 10 : 0;
    const normalizedEssayMax = totalMax > 0 ? (essayMax / totalMax) * 10 : 0;
    const weakTypes = Object.entries(typeAccuracy)
      .filter(([, stat]) => stat.total > 0 && stat.correct / stat.total < 0.6)
      .map(([tid]) => Number(tid));

    const elapsed = Math.max(1, Math.round((Date.now() - startTime) / 1000));
    const attempt: ExamAttempt = {
      id: `att-${Date.now()}`,
      examId: selectedExam.id,
      examTitle: selectedExam.title,
      studentName: profile.name,
      className: profile.className,
      studentCode: profile.studentCode,
      score: Number((autoMax > 0 ? normalizedAuto : 0).toFixed(2)),
      autoScore: Number(normalizedAuto.toFixed(2)),
      essayScore: 0,
      essayMax: Number(normalizedEssayMax.toFixed(2)),
      essayGraded: essayMax === 0,
      essayResponses,
      essayTeacherScores: {},
      correctCount,
      wrongCount,
      totalQuestions: questions.length,
      durationSeconds: elapsed,
      completionRate: (answeredCount / questions.length) * 100,
      weakTypes,
      typeAccuracy,
      submittedAt: new Date().toISOString(),
    };

    setResult(attempt);
    onSaveAttempt(attempt);
    playFanfareSound(soundEnabled);
  };

  if (selectedExam && result) {
    const questions = selectedExam.questionIds
      .map(getQuestionById)
      .filter((x): x is BankQuestion => Boolean(x));

    const chartData = Object.entries(result.typeAccuracy).map(([tid, stat]) => ({
      name: `Dạng ${tid}`,
      pct: Math.round((stat.correct / stat.total) * 100),
    }));

    return (
      <div className="space-y-6 animate-fade-in">
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111D2C] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">Kết quả kiểm tra</p>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">{result.examTitle}</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {result.studentName} · Lớp {result.className} · Thời gian: {formatDuration(result.durationSeconds)}
              </p>
            </div>
            <div className="flex gap-2.5">
              <button
                onClick={() => startExam(selectedExam)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Làm lại đề
              </button>
              <button
                onClick={() => {
                  setSelectedExam(null);
                  setResult(null);
                }}
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                Chọn đề khác
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="p-4 rounded-xl bg-teal-50 dark:bg-teal-950/35 border border-teal-200 dark:border-teal-800">
              <p className="text-xs text-teal-800 dark:text-teal-300 font-medium">Điểm tự động</p>
              <p className="text-2xl font-extrabold font-mono text-teal-900 dark:text-white tabular-nums mt-0.5">
                {formatVN(result.score, 2)} / 10
              </p>
              {result.essayMax > 0 && (
                <p className="text-[11px] text-slate-500 mt-0.5">Chưa chấm tự luận (tối đa +{formatVN(result.essayMax, 2)}đ)</p>
              )}
            </div>
            <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-800">
              <p className="text-xs text-emerald-800 dark:text-emerald-300 font-medium">Số câu đúng / sai</p>
              <p className="text-2xl font-extrabold font-mono text-emerald-900 dark:text-white tabular-nums mt-0.5">
                {result.correctCount} / {result.wrongCount}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-sky-50 dark:bg-sky-950/35 border border-sky-200 dark:border-sky-800">
              <p className="text-xs text-sky-800 dark:text-sky-300 font-medium">Tỉ lệ hoàn thành</p>
              <p className="text-2xl font-extrabold font-mono text-sky-900 dark:text-white tabular-nums mt-0.5">
                {formatVN(result.completionRate, 0)}%
              </p>
            </div>
            <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800">
              <p className="text-xs text-amber-800 dark:text-amber-300 font-medium">Thời gian làm bài</p>
              <p className="text-2xl font-extrabold font-mono text-amber-900 dark:text-white tabular-nums mt-0.5">
                {formatDuration(result.durationSeconds)}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
            <div className="lg:col-span-7 h-[220px] rounded-xl border border-slate-200 dark:border-slate-700 p-4">
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2">Tỉ lệ làm đúng theo từng dạng bài (%)</p>
              <ResponsiveContainer width="100%" height="88%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.25)" />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748b' }} />
                  <YAxis domain={[0, 100]} unit="%" tick={{ fontSize: 12, fill: '#64748b' }} />
                  <Tooltip formatter={(v) => [`${v}%`, 'Chính xác']} />
                  <Bar dataKey="pct" fill="#0D9488" radius={[6, 6, 0, 0]} maxBarSize={52} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="lg:col-span-5 p-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">
                Phân tích & gợi ý ôn tập
              </h3>
              {result.weakTypes.length === 0 ? (
                <p className="text-sm text-emerald-700 dark:text-emerald-400">
                  Rất tốt! Bạn nắm vững tất cả các dạng bài có trong đề này. Hãy thử sức với đề ở mức độ cao hơn.
                </p>
              ) : (
                <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                  {result.weakTypes.map((tid) => {
                    const info = EXERCISE_TYPES.find((t) => t.id === tid);
                    return (
                      <li key={tid} className="leading-relaxed">
                        • Cần ôn lại: <strong>{info?.shortTitle || `Dạng ${tid}`}</strong>
                      </li>
                    );
                  })}
                </ul>
              )}
              {result.essayMax > 0 && (
                <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                  Phần tự luận có hướng dẫn chấm chi tiết bên dưới và giáo viên có thể chấm bổ sung trong mục <strong>Bảng thành tích → Khu vực giáo viên</strong>.
                </p>
              )}
            </div>
          </div>

          {/* Review solutions */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Đáp án & hướng dẫn giải chi tiết</h3>
            {questions.map((q, idx) => {
              const raw = (answers[q.id] ?? '').trim();
              let isOk: boolean | null = null;
              if (q.kind === 'mcq') isOk = raw !== '' && Number(raw) === q.correctIndex;
              else if (q.kind === 'truefalse') isOk = raw === String(q.correctBool);
              else if (q.kind === 'short' || q.kind === 'practical') {
                const n = parseFlexibleNumber(raw);
                isOk = n !== null && q.correctNumber !== undefined && isApproxEqual(n, q.correctNumber, q.tolerance);
              }

              return (
                <div
                  key={q.id}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/40 dark:bg-slate-800/30 space-y-2 text-sm"
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span>Câu {idx + 1} · {KIND_LABELS[q.kind]} · Dạng {q.typeId}</span>
                    {isOk === true && (
                      <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Đúng
                      </span>
                    )}
                    {isOk === false && (
                      <span className="inline-flex items-center gap-1 font-semibold text-rose-700 dark:text-rose-400">
                        <XCircle className="w-3.5 h-3.5" /> Sai
                      </span>
                    )}
                    {isOk === null && (
                      <span className="font-semibold text-amber-700 dark:text-amber-400">Chờ giáo viên chấm</span>
                    )}
                  </div>
                  <p className="font-medium text-slate-900 dark:text-white">{q.question}</p>
                  {q.kind === 'essay' && q.rubric ? (
                    <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-xs text-amber-900 dark:text-amber-100 space-y-1">
                      <p className="font-semibold">Hướng dẫn chấm tự luận:</p>
                      {q.rubric.map((rb, ri) => (
                        <p key={ri}>• {rb}</p>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs sm:text-sm text-sky-900 dark:text-sky-200 bg-sky-50 dark:bg-sky-950/30 p-2.5 rounded-lg">
                      <strong>Giải thích:</strong> {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  if (selectedExam) {
    const questions = selectedExam.questionIds
      .map(getQuestionById)
      .filter((x): x is BankQuestion => Boolean(x));

    return (
      <div className="space-y-6 animate-fade-in">
        <div className="sticky top-0 z-20 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-[#111D2C]/95 backdrop-blur-xs px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">{selectedExam.title}</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Đã trả lời: {Object.values(answers).filter((v) => v.trim() !== '').length} / {questions.length}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className={`inline-flex items-center gap-1.5 font-mono text-sm font-bold tabular-nums ${secondsLeft < 60 ? 'text-rose-600' : 'text-teal-700 dark:text-teal-400'}`}>
              <Clock className="w-4 h-4" />
              {formatDuration(secondsLeft)}
            </span>
            <button
              onClick={handleSubmit}
              className="px-5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold cursor-pointer"
            >
              Nộp bài
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {questions.map((q, idx) => (
            <section
              key={q.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111D2C] p-5 sm:p-6 space-y-3"
            >
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                Câu {idx + 1} · {KIND_LABELS[q.kind]} · Dạng {q.typeId} · {q.maxPoints} điểm
              </p>
              <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-white leading-relaxed">
                {q.question}
              </p>
              {q.equationLatex && <MathFormula display latex={q.equationLatex} className="text-sm" />}

              {q.kind === 'mcq' && q.options && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {q.options.map((opt, oi) => (
                    <button
                      key={oi}
                      onClick={() => setAnswers((p) => ({ ...p, [q.id]: String(oi) }))}
                      className={`text-left p-3.5 rounded-xl border text-sm transition-colors cursor-pointer ${
                        answers[q.id] === String(oi)
                          ? 'border-teal-600 bg-teal-50 dark:bg-teal-950/40 font-semibold text-teal-900 dark:text-teal-100'
                          : 'border-slate-200 dark:border-slate-700 hover:border-teal-400'
                      }`}
                    >
                      <span className="font-mono text-xs mr-2">{String.fromCharCode(65 + oi)}.</span>
                      {opt}
                    </button>
                  ))}
                </div>
              )}

              {q.kind === 'truefalse' && (
                <div className="flex gap-3 pt-1">
                  {[
                    { label: 'Đúng', val: 'true' },
                    { label: 'Sai', val: 'false' },
                  ].map((opt) => (
                    <button
                      key={opt.val}
                      onClick={() => setAnswers((p) => ({ ...p, [q.id]: opt.val }))}
                      className={`px-6 py-2.5 rounded-xl border text-sm font-semibold cursor-pointer ${
                        answers[q.id] === opt.val
                          ? 'border-teal-600 bg-teal-600 text-white'
                          : 'border-slate-300 dark:border-slate-700 hover:border-teal-500'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}

              {(q.kind === 'short' || q.kind === 'practical') && (
                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="text"
                    inputMode="decimal"
                    value={answers[q.id] || ''}
                    onChange={(e) => setAnswers((p) => ({ ...p, [q.id]: e.target.value }))}
                    placeholder="Nhập đáp án số (dấu phẩy hoặc dấu chấm)..."
                    className="w-60 px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-sm"
                  />
                  {q.unit && <span className="text-sm font-mono text-slate-500">{q.unit}</span>}
                </div>
              )}

              {q.kind === 'essay' && (
                <textarea
                  rows={4}
                  value={answers[q.id] || ''}
                  onChange={(e) => setAnswers((p) => ({ ...p, [q.id]: e.target.value }))}
                  placeholder="Trình bày câu trả lời tự luận của em..."
                  className="w-full p-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              )}
            </section>
          ))}
        </div>

        <div className="flex justify-end gap-3">
          <button
            onClick={() => setSelectedExam(null)}
            className="px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            Hủy bài thi
          </button>
          <button
            onClick={handleSubmit}
            className="px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold cursor-pointer"
          >
            Hoàn thành & Chấm điểm
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <PageBanner
        image="efficiency"
        kicker={`Ngân hàng ${QUESTION_BANK.length} câu hỏi · 10 dạng bài tập`}
        title="Kiểm tra đánh giá năng lực"
        subtitle="4 đề kiểm tra theo mức độ tăng dần (Nhận biết → Thông hiểu → Vận dụng → Vận dụng cao), chấm điểm tự động và gợi ý ôn tập cá nhân hóa."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {EXAMS.map((exam) => (
          <div
            key={exam.id}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111D2C] p-6 flex flex-col justify-between gap-4"
          >
            <div>
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                Mức {exam.level}/4 · {exam.durationMinutes} phút · {exam.questionIds.length} câu · Thang điểm 10
              </p>
              <h2 className="mt-1.5 text-xl font-bold text-slate-900 dark:text-white">{exam.title}</h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{exam.subtitle}</p>
            </div>
            <button
              onClick={() => startExam(exam)}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <FileCheck className="w-4 h-4" />
              Bắt đầu làm bài
            </button>
          </div>
        ))}
      </div>

      {/* Question bank summary */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111D2C] p-6">
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-3">
          Cấu trúc ngân hàng câu hỏi ({QUESTION_BANK.length} câu đã xác minh)
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
          {(['mcq', 'truefalse', 'short', 'essay', 'practical'] as const).map((k) => {
            const count = QUESTION_BANK.filter((q) => q.kind === k).length;
            return (
              <div key={k} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/45 border border-slate-200 dark:border-slate-700">
                <p className="text-xl font-extrabold font-mono text-teal-700 dark:text-teal-400 tabular-nums">{count}</p>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{KIND_LABELS[k]}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
