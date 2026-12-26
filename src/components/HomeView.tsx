import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  FlaskConical,
  Gamepad2,
  Play,
  Settings,
  XCircle,
  Factory,
  Award,
} from 'lucide-react';
import type { NavSection, StudentProgress } from '../types';
import { playCorrectSound, playWrongSound } from '../utils/sound';

interface HomeViewProps {
  onNavigate: (section: NavSection, extraTab?: string) => void;
  progress: StudentProgress;
  onWarmupAnswer: (correct: boolean) => void;
  soundEnabled: boolean;
}

const WARMUP_OPTIONS = [
  'Do khối lượng chất luôn tự biến mất một phần sau khi phản ứng hóa học xảy ra.',
  'Do phản ứng không hoàn toàn, có phản ứng phụ, thất thoát khi thu hồi, điều kiện chưa tối ưu hoặc nguyên liệu lẫn tạp chất.',
  'Do phương trình hóa học chỉ đúng trên giấy và không tuân theo định luật bảo toàn khối lượng.',
  'Do chất xúc tác đã hấp thụ toàn bộ lượng sản phẩm tạo thành.',
];

export function HomeView({ onNavigate, progress, onWarmupAnswer, soundEnabled }: HomeViewProps) {
  const [selected, setSelected] = useState<number | null>(progress.warmupAnswered ? (progress.warmupCorrect ? 1 : 0) : null);
  const [submitted, setSubmitted] = useState(progress.warmupAnswered);

  const handleCheck = (idx: number) => {
    setSelected(idx);
    setSubmitted(true);
    const isCorrect = idx === 1;
    onWarmupAnswer(isCorrect);
    if (isCorrect) {
      playCorrectSound(soundEnabled);
    } else {
      playWrongSound(soundEnabled);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Hero section showcasing the first uploaded background image */}
      <section className="relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111D2C]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center relative z-10">
            <p className="text-xs font-semibold text-teal-700 dark:text-teal-400 tracking-wide mb-3">
              Học liệu STEM Hóa học THPT
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-[1.15] text-slate-900 dark:text-white">
              Hiệu Suất Phản Ứng Trong Đời Sống
            </h1>
            <p className="mt-3 text-base sm:text-lg font-medium text-sky-700 dark:text-sky-300">
              Khám phá hóa học – Tính toán hiệu suất – Kết nối thực tiễn
            </p>
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 max-w-xl">
              Nắm vững bản chất hiệu suất phản ứng, phân biệt chính xác lượng lý thuyết và thực tế, thành thạo 10 dạng bài tập cùng phòng thí nghiệm ảo và trò chơi tương tác.
            </p>

            {/* 5 required CTA buttons */}
            <div className="mt-7 flex flex-wrap gap-2.5">
              <button
                onClick={() => onNavigate('knowledge')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="w-4 h-4" />
                Bắt đầu học
              </button>
              <button
                onClick={() => onNavigate('knowledge', 'formulas')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                Khám phá công thức
              </button>
              <button
                onClick={() => onNavigate('exercises')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Calculator className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                Luyện tập ngay
              </button>
              <button
                onClick={() => onNavigate('games')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Gamepad2 className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                Thử thách bản thân
              </button>
              <button
                onClick={() => onNavigate('lab')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-amber-300 dark:border-amber-700/70 bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100 dark:hover:bg-amber-900/50 text-amber-900 dark:text-amber-200 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FlaskConical className="w-4 h-4" />
                Thí nghiệm ảo
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-[360px] bg-slate-100 dark:bg-slate-900 overflow-hidden">
            <img
              src="/assets/aistudio/images__1__9fac96bd.jpg"
              alt="Các dụng cụ thí nghiệm hóa học và dòng chữ Hiệu suất là gì"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-transparent lg:bg-gradient-to-l lg:from-transparent lg:via-transparent lg:to-white/40 dark:lg:to-[#111D2C]/55 pointer-events-none" />
          </div>
        </div>
      </section>

      {/* Progress strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111D2C] p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Bài tập đã hoàn thành</p>
          <p className="mt-1.5 text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
            {progress.completedExercises.length} <span className="text-sm font-normal text-slate-500">/ 100</span>
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111D2C] p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Dạng bài đã mở khóa</p>
          <p className="mt-1.5 text-2xl font-bold text-teal-700 dark:text-teal-400 tabular-nums">
            {progress.completedTypeIds.length} <span className="text-sm font-normal text-slate-500">/ 10</span>
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111D2C] p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Thí nghiệm ảo đã chạy</p>
          <p className="mt-1.5 text-2xl font-bold text-sky-700 dark:text-sky-400 tabular-nums">
            {progress.labExperimentsRun}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111D2C] p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Bài kiểm tra đã nộp</p>
          <p className="mt-1.5 text-2xl font-bold text-amber-600 dark:text-amber-400 tabular-nums">
            {progress.examAttempts.length} <span className="text-sm font-normal text-slate-500">lần</span>
          </p>
        </div>
      </section>

      {/* Warmup Question */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111D2C] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Câu hỏi khởi động</h2>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Tư duy khám phá · Chọn một đáp án đúng
          </span>
        </div>
        <p className="text-base sm:text-lg font-medium text-slate-800 dark:text-slate-100 leading-relaxed mb-5">
          “Trong thực tế, tại sao lượng sản phẩm thu được sau phản ứng hóa học thường nhỏ hơn lượng sản phẩm tính theo phương trình hóa học?”
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {WARMUP_OPTIONS.map((opt, idx) => {
            const isChosen = selected === idx;
            const isRight = idx === 1;
            let cls =
              'text-left p-4 rounded-xl border text-sm sm:text-[15px] leading-relaxed transition-all cursor-pointer flex items-start gap-3 ';
            if (!submitted) {
              cls +=
                'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 hover:border-teal-500 hover:bg-teal-50/50 dark:hover:bg-teal-950/30 text-slate-800 dark:text-slate-100';
            } else if (isRight) {
              cls +=
                'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-100 animate-pop';
            } else if (isChosen && !isRight) {
              cls +=
                'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-100 animate-shake';
            } else {
              cls +=
                'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 text-slate-500 dark:text-slate-400';
            }

            return (
              <button key={idx} onClick={() => handleCheck(idx)} className={cls}>
                <span className="font-mono text-xs font-semibold mt-0.5 shrink-0 w-6 h-6 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="flex-1">{opt}</span>
                {submitted && isRight && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />}
                {submitted && isChosen && !isRight && <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />}
              </button>
            );
          })}
        </div>

        {submitted && (
          <div
            className={`mt-5 p-4 rounded-xl border text-sm leading-relaxed ${
              selected === 1
                ? 'border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-100'
                : 'border-amber-200 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 text-amber-900 dark:text-amber-100'
            }`}
          >
            <p className="font-semibold mb-1">
              {selected === 1 ? 'Chính xác! Bạn đã nắm đúng bản chất.' : 'Chưa đúng — hãy xem giải thích:'}
            </p>
            <p>
              Trong thực tế, định luật bảo toàn khối lượng vẫn luôn đúng. Tuy nhiên lượng sản phẩm mong muốn thu được thường nhỏ hơn lý thuyết vì: phản ứng không xảy ra hoàn toàn (nhất là phản ứng thuận nghịch), xảy ra phản ứng phụ tạo sản phẩm khác, thất thoát trong quá trình lọc/chưng cất/thu hồi, điều kiện nhiệt độ – áp suất chưa tối ưu, hoặc nguyên liệu chứa tạp chất.
            </p>
          </div>
        )}
      </section>

      {/* Real-world spotlight featuring the second uploaded background image */}
      <section className="relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800">
        <img
          src="/assets/aistudio/images_4720558f.jpg"
          alt="Đồng hồ, biểu đồ và hệ thống bánh răng ứng dụng thực tiễn"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06323F]/95 via-[#074454]/88 to-[#0B5A6B]/75" />
        <div className="relative z-10 p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 text-white">
            <p className="text-xs font-semibold text-amber-300 tracking-wide mb-2">
              Kết nối thực tiễn & Đánh giá năng lực
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold leading-snug">
              Từ phương trình trên giấy đến nhà máy xanh và hiệu quả kinh tế
            </h2>
            <p className="mt-3 text-sm sm:text-base text-sky-50/90 leading-relaxed max-w-xl">
              Tìm hiểu 8 ứng dụng công nghiệp, sử dụng Máy tính hiệu suất thông minh, làm 4 đề kiểm tra theo thang điểm 10 và xuất báo cáo CSV cho giáo viên.
            </p>
          </div>
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              onClick={() => onNavigate('realworld')}
              className="flex items-center justify-between p-4 rounded-xl bg-white/12 hover:bg-white/20 backdrop-blur-xs border border-white/20 text-white text-left transition-colors cursor-pointer"
            >
              <div>
                <Factory className="w-5 h-5 text-amber-300 mb-1.5" />
                <p className="text-sm font-semibold">Hóa học đời sống</p>
                <p className="text-xs text-sky-100/80">8 chủ đề thực tiễn</p>
              </div>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
            <button
              onClick={() => onNavigate('exercises', 'calculator')}
              className="flex items-center justify-between p-4 rounded-xl bg-white/12 hover:bg-white/20 backdrop-blur-xs border border-white/20 text-white text-left transition-colors cursor-pointer"
            >
              <div>
                <Settings className="w-5 h-5 text-teal-300 mb-1.5" />
                <p className="text-sm font-semibold">Máy tính thông minh</p>
                <p className="text-xs text-sky-100/80">6 chế độ tự động</p>
              </div>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
            <button
              onClick={() => onNavigate('assessment')}
              className="flex items-center justify-between p-4 rounded-xl bg-white/12 hover:bg-white/20 backdrop-blur-xs border border-white/20 text-white text-left transition-colors cursor-pointer"
            >
              <div>
                <CheckCircle2 className="w-5 h-5 text-emerald-300 mb-1.5" />
                <p className="text-sm font-semibold">Kiểm tra đánh giá</p>
                <p className="text-xs text-sky-100/80">4 đề · 125+ câu hỏi</p>
              </div>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
            <button
              onClick={() => onNavigate('leaderboard')}
              className="flex items-center justify-between p-4 rounded-xl bg-white/12 hover:bg-white/20 backdrop-blur-xs border border-white/20 text-white text-left transition-colors cursor-pointer"
            >
              <div>
                <Award className="w-5 h-5 text-amber-300 mb-1.5" />
                <p className="text-sm font-semibold">Bảng thành tích</p>
                <p className="text-xs text-sky-100/80">5 huy hiệu & Giáo viên</p>
              </div>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
