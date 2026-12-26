import { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Award,
  Calculator,
  Download,
  FlaskConical,
  GraduationCap,
  Leaf,
  Lock,
  RotateCcw,
  Save,
  ShieldCheck,
  Trophy,
  User,
} from 'lucide-react';
import { PageBanner } from './PageBanner';
import type { ExamAttempt, StudentProfile, StudentProgress } from '../types';
import { formatDuration, formatStudyTime, formatVN } from '../utils/math';
import { exportAttemptsToCSV } from '../utils/storage';

interface LeaderboardViewProps {
  progress: StudentProgress;
  teacherRecords: ExamAttempt[];
  onSaveProfile: (profile: StudentProfile) => void;
  onUpdateTeacherScore: (attemptId: string, essayScore: number) => void;
  onResetAll: () => void;
}

export function LeaderboardView({
  progress,
  teacherRecords,
  onSaveProfile,
  onUpdateTeacherScore,
  onResetAll,
}: LeaderboardViewProps) {
  const [name, setName] = useState(progress.profile.name);
  const [className, setClassName] = useState(progress.profile.className);
  const [studentCode, setStudentCode] = useState(progress.profile.studentCode);
  const [savedNotice, setSavedNotice] = useState(false);

  const [tab, setTab] = useState<'student' | 'teacher'>('student');
  const [classFilter, setClassFilter] = useState('all');
  const [editingAttemptId, setEditingAttemptId] = useState<string | null>(null);
  const [essayInput, setEssayInput] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile({
      name: name.trim() || 'Học sinh học thử',
      className: className.trim() || '10A1',
      studentCode: studentCode.trim() || 'HS001',
    });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2500);
  };

  // All attempts visible to teacher (this device's saved records)
  const allAttempts = teacherRecords.length > 0 ? teacherRecords : progress.examAttempts;
  const classes = Array.from(new Set(allAttempts.map((a) => a.className))).sort();
  const filteredAttempts =
    classFilter === 'all' ? allAttempts : allAttempts.filter((a) => a.className === classFilter);

  const avgScore =
    filteredAttempts.length > 0
      ? filteredAttempts.reduce((sum, a) => sum + a.score, 0) / filteredAttempts.length
      : 0;

  const scoreDist = [
    { range: '< 5', count: filteredAttempts.filter((a) => a.score < 5).length },
    { range: '5 – 6,5', count: filteredAttempts.filter((a) => a.score >= 5 && a.score < 6.5).length },
    { range: '6,5 – 8', count: filteredAttempts.filter((a) => a.score >= 6.5 && a.score < 8).length },
    { range: '8 – 10', count: filteredAttempts.filter((a) => a.score >= 8).length },
  ];

  // 5 Required Badges
  const bestExam = progress.examAttempts.reduce((m, a) => Math.max(m, a.score), 0);
  const badges = [
    {
      title: 'Nhà hóa học tập sự',
      desc: 'Hoàn thành câu hỏi khởi động hoặc giải đúng ≥ 1 bài tập.',
      unlocked: progress.warmupAnswered || progress.completedExercises.length >= 1,
      Icon: FlaskConical,
      color: 'text-sky-600 dark:text-sky-400',
    },
    {
      title: 'Chuyên gia tính toán',
      desc: 'Giải đúng ≥ 10 bài tập trong hệ thống 10 dạng bài.',
      unlocked: progress.completedExercises.length >= 10,
      Icon: Calculator,
      color: 'text-teal-600 dark:text-teal-400',
    },
    {
      title: 'Kỹ sư hiệu suất',
      desc: 'Thực hiện ≥ 3 thí nghiệm ảo hoặc ghi điểm ở Giải cứu nhà máy.',
      unlocked: progress.labExperimentsRun >= 3 || progress.gameHighScores.rescueFactory > 0,
      Icon: Trophy,
      color: 'text-amber-600 dark:text-amber-400',
    },
    {
      title: 'Nhà khoa học xanh',
      desc: 'Khám phá ≥ 4 chủ đề Hóa học trong đời sống.',
      unlocked: progress.realWorldExplored.length >= 4,
      Icon: Leaf,
      color: 'text-emerald-600 dark:text-emerald-400',
    },
    {
      title: 'Bậc thầy hóa học',
      desc: 'Đạt ≥ 8,0 điểm trong một bài kiểm tra hoặc giải ≥ 30 bài tập.',
      unlocked: bestExam >= 8 || progress.completedExercises.length >= 30,
      Icon: Award,
      color: 'text-indigo-600 dark:text-indigo-400',
    },
  ];

  const unlockedCount = badges.filter((b) => b.unlocked).length;

  return (
    <div className="space-y-6 animate-fade-in">
      <PageBanner
        image="efficiency"
        kicker="Theo dõi tiến độ & Báo cáo học tập"
        title="Bảng thành tích & Khu vực giáo viên"
        subtitle="Lưu trữ hồ sơ học sinh trên thiết bị (chế độ học thử LocalStorage), theo dõi huy hiệu và xuất báo cáo CSV tương thích Excel."
      />

      {/* Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800">
          <button
            onClick={() => setTab('student')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer whitespace-nowrap ${
              tab === 'student'
                ? 'bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <User className="w-4 h-4" />
            Hồ sơ & Thành tích
          </button>
          <button
            onClick={() => setTab('teacher')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer whitespace-nowrap ${
              tab === 'teacher'
                ? 'bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            Khu vực giáo viên
          </button>
        </div>

        <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
          <Lock className="w-3.5 h-3.5" />
          Chế độ lưu cục bộ (LocalStorage) — dữ liệu không công khai ra ngoài.
        </div>
      </div>

      {tab === 'student' ? (
        <div className="space-y-6">
          {/* Student Profile Form + Live Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleProfileSave}
              className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111D2C] p-6 space-y-4"
            >
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Thông tin học sinh</h2>
              <div>
                <label htmlFor="st-name" className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Họ và tên
                </label>
                <input
                  id="st-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="st-class" className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                    Lớp
                  </label>
                  <input
                    id="st-class"
                    type="text"
                    value={className}
                    onChange={(e) => setClassName(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="st-code" className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                    Mã học sinh
                  </label>
                  <input
                    id="st-code"
                    type="text"
                    value={studentCode}
                    onChange={(e) => setStudentCode(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-sm"
                  />
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  Lưu thông tin
                </button>
                {savedNotice && (
                  <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    Đã lưu hồ sơ!
                  </span>
                )}
              </div>
            </form>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111D2C] p-5">
                <p className="text-xs text-slate-500 dark:text-slate-400">Bài đã giải đúng</p>
                <p className="mt-1 text-2xl font-extrabold font-mono text-teal-700 dark:text-teal-400 tabular-nums">
                  {progress.completedExercises.length}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">/ 100 bài tập</p>
              </div>
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111D2C] p-5">
                <p className="text-xs text-slate-500 dark:text-slate-400">Số lần luyện tập</p>
                <p className="mt-1 text-2xl font-extrabold font-mono text-sky-700 dark:text-sky-400 tabular-nums">
                  {progress.practiceAttempts}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">{progress.completedTypeIds.length}/10 dạng bài</p>
              </div>
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111D2C] p-5">
                <p className="text-xs text-slate-500 dark:text-slate-400">Thời gian học</p>
                <p className="mt-1 text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
                  {formatStudyTime(progress.studySeconds)}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">Tính trực tiếp</p>
              </div>
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111D2C] p-5">
                <p className="text-xs text-slate-500 dark:text-slate-400">Huy hiệu đạt được</p>
                <p className="mt-1 text-2xl font-extrabold font-mono text-amber-600 dark:text-amber-400 tabular-nums">
                  {unlockedCount} / 5
                </p>
                <p className="text-xs text-slate-500 mt-0.5">Điểm cao nhất: {formatVN(bestExam, 1)}</p>
              </div>

              <div className="col-span-2 sm:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111D2C] p-5 flex flex-wrap items-center justify-between gap-3">
                <div className="text-sm text-slate-700 dark:text-slate-300">
                  <strong>Kỷ lục trò chơi:</strong> Thông thái <span className="font-mono">{progress.gameHighScores.chemistQuiz}</span> ·
                  Giải cứu <span className="font-mono">{progress.gameHighScores.rescueFactory}</span> ·
                  Vòng quay <span className="font-mono">{progress.gameHighScores.spinWheel}</span> ·
                  Ghép CT <span className="font-mono">{progress.gameHighScores.formulaMatch}</span> ·
                  Đường đua <span className="font-mono">{progress.gameHighScores.chemRace}</span>
                </div>
                {!confirmReset ? (
                  <button
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 hover:underline cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Đặt lại tiến độ
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-rose-600 font-medium">Xóa toàn bộ tiến độ trên máy?</span>
                    <button
                      onClick={() => {
                        onResetAll();
                        setConfirmReset(false);
                      }}
                      className="px-2.5 py-1 rounded-md bg-rose-600 text-white text-xs font-semibold cursor-pointer"
                    >
                      Xác nhận
                    </button>
                    <button
                      onClick={() => setConfirmReset(false)}
                      className="px-2.5 py-1 rounded-md border border-slate-300 dark:border-slate-600 text-xs cursor-pointer"
                    >
                      Hủy
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 5 Badges */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111D2C] p-6">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Bộ sưu tập 5 huy hiệu STEM</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {badges.map((b) => {
                const Icon = b.Icon;
                return (
                  <div
                    key={b.title}
                    className={`p-4 rounded-xl border text-center transition-all ${
                      b.unlocked
                        ? 'border-amber-300 dark:border-amber-700/80 bg-amber-50/50 dark:bg-amber-950/25'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 opacity-65'
                    }`}
                  >
                    <div
                      className={`w-12 h-12 rounded-full mx-auto flex items-center justify-center mb-2.5 ${
                        b.unlocked ? 'bg-white dark:bg-slate-800 shadow-xs' : 'bg-slate-200 dark:bg-slate-800'
                      }`}
                    >
                      <Icon className={`w-6 h-6 ${b.unlocked ? b.color : 'text-slate-400'}`} />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">{b.title}</h3>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{b.desc}</p>
                    <p className={`mt-2 text-[11px] font-semibold ${b.unlocked ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-400'}`}>
                      {b.unlocked ? 'Đã mở khóa' : 'Chưa đạt'}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Student Exam History */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111D2C] p-6">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
              Lịch sử bài kiểm tra ({progress.examAttempts.length})
            </h2>
            {progress.examAttempts.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Bạn chưa nộp bài kiểm tra nào. Hãy vào mục <strong>Kiểm tra đánh giá</strong> để thử sức với 4 đề kiểm tra!
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-200 dark:border-slate-700 text-xs text-slate-500">
                    <tr>
                      <th className="py-2.5 pr-4 font-semibold">Đề kiểm tra</th>
                      <th className="py-2.5 px-3 font-semibold">Điểm</th>
                      <th className="py-2.5 px-3 font-semibold">Đúng/Sai</th>
                      <th className="py-2.5 px-3 font-semibold">Thời gian</th>
                      <th className="py-2.5 px-3 font-semibold">Dạng cần ôn</th>
                      <th className="py-2.5 pl-3 font-semibold">Ngày nộp</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {progress.examAttempts.map((a) => (
                      <tr key={a.id}>
                        <td className="py-3 pr-4 font-medium text-slate-900 dark:text-white">{a.examTitle}</td>
                        <td className="py-3 px-3 font-mono font-bold text-teal-700 dark:text-teal-400 tabular-nums">
                          {formatVN(a.score, 2)} / 10
                        </td>
                        <td className="py-3 px-3 font-mono tabular-nums">
                          {a.correctCount}/{a.wrongCount}
                        </td>
                        <td className="py-3 px-3 font-mono tabular-nums">{formatDuration(a.durationSeconds)}</td>
                        <td className="py-3 px-3 text-xs text-slate-600 dark:text-slate-400">
                          {a.weakTypes.length > 0 ? a.weakTypes.map((id) => `Dạng ${id}`).join(', ') : 'Tốt'}
                        </td>
                        <td className="py-3 pl-3 text-xs text-slate-500 tabular-nums">
                          {new Date(a.submittedAt).toLocaleString('vi-VN')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      ) : (
        /* Teacher Panel */
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111D2C] p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                  Bảng theo dõi kết quả học tập
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Lọc theo lớp, chấm bổ sung bài tự luận và xuất báo cáo CSV tương thích Microsoft Excel.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <select
                  value={classFilter}
                  onChange={(e) => setClassFilter(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                >
                  <option value="all">Tất cả các lớp</option>
                  {classes.map((c) => (
                    <option key={c} value={c}>
                      Lớp {c}
                    </option>
                  ))}
                </select>
                <button
                  onClick={() => exportAttemptsToCSV(filteredAttempts)}
                  disabled={filteredAttempts.length === 0}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white text-sm font-semibold cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Xuất báo cáo CSV
                </button>
              </div>
            </div>

            {filteredAttempts.length === 0 ? (
              <div className="p-8 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 text-center space-y-2">
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Chưa có bài kiểm tra nào được lưu trên thiết bị này.
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Để quản lý học sinh trực tuyến trên nhiều thiết bị có xác thực tài khoản giáo viên, xem hướng dẫn cấu hình cơ sở dữ liệu Supabase trong file <span className="font-mono">README.md</span>.
                </p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                  <div className="lg:col-span-4 grid grid-cols-2 gap-3">
                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/45 border border-slate-200 dark:border-slate-700">
                      <p className="text-xs text-slate-500">Tổng lượt nộp</p>
                      <p className="text-2xl font-extrabold font-mono text-slate-900 dark:text-white tabular-nums mt-0.5">
                        {filteredAttempts.length}
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-teal-50 dark:bg-teal-950/35 border border-teal-200 dark:border-teal-800">
                      <p className="text-xs text-teal-800 dark:text-teal-300">Điểm trung bình</p>
                      <p className="text-2xl font-extrabold font-mono text-teal-900 dark:text-white tabular-nums mt-0.5">
                        {formatVN(avgScore, 2)}
                      </p>
                    </div>
                  </div>
                  <div className="lg:col-span-8 h-[190px] rounded-xl border border-slate-200 dark:border-slate-700 p-3">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={scoreDist}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.25)" />
                        <XAxis dataKey="range" tick={{ fontSize: 12, fill: '#64748b' }} />
                        <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                        <Tooltip formatter={(v) => [`${v} bài`, 'Số lượng']} />
                        <Bar dataKey="count" fill="#0284C7" radius={[6, 6, 0, 0]} maxBarSize={56} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-slate-200 dark:border-slate-700 text-xs text-slate-500">
                      <tr>
                        <th className="py-2.5 pr-3 font-semibold">Mã HS</th>
                        <th className="py-2.5 px-3 font-semibold">Họ tên</th>
                        <th className="py-2.5 px-3 font-semibold">Lớp</th>
                        <th className="py-2.5 px-3 font-semibold">Đề</th>
                        <th className="py-2.5 px-3 font-semibold">Điểm tự động</th>
                        <th className="py-2.5 px-3 font-semibold">Điểm tự luận</th>
                        <th className="py-2.5 px-3 font-semibold">Tổng điểm</th>
                        <th className="py-2.5 pl-3 font-semibold">Thao tác</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {filteredAttempts.map((a) => (
                        <tr key={a.id}>
                          <td className="py-3 pr-3 font-mono text-xs">{a.studentCode}</td>
                          <td className="py-3 px-3 font-medium text-slate-900 dark:text-white">{a.studentName}</td>
                          <td className="py-3 px-3">{a.className}</td>
                          <td className="py-3 px-3 text-xs">{a.examTitle}</td>
                          <td className="py-3 px-3 font-mono tabular-nums">{formatVN(a.autoScore, 2)}</td>
                          <td className="py-3 px-3 font-mono tabular-nums">
                            {a.essayMax > 0 ? `${formatVN(a.essayScore, 2)} / ${formatVN(a.essayMax, 2)}` : '—'}
                          </td>
                          <td className="py-3 px-3 font-mono font-bold text-teal-700 dark:text-teal-400 tabular-nums">
                            {formatVN(a.score, 2)}
                          </td>
                          <td className="py-3 pl-3">
                            {a.essayMax > 0 ? (
                              <button
                                onClick={() => {
                                  setEditingAttemptId(a.id);
                                  setEssayInput(String(a.essayScore || ''));
                                }}
                                className="text-xs font-semibold text-sky-700 dark:text-sky-400 hover:underline cursor-pointer"
                              >
                                Chấm tự luận
                              </button>
                            ) : (
                              <span className="text-xs text-slate-400">Tự động</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {editingAttemptId && (() => {
                  const target = filteredAttempts.find((x) => x.id === editingAttemptId);
                  if (!target) return null;
                  return (
                    <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800 space-y-3">
                      <p className="text-sm font-bold text-amber-900 dark:text-amber-200">
                        Chấm phần tự luận: {target.studentName} ({target.examTitle})
                      </p>
                      <div className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
                        {Object.entries(target.essayResponses).map(([qid, text]) => (
                          <div key={qid} className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                            <p className="font-mono text-slate-500 mb-1">Câu {qid}:</p>
                            <p className="whitespace-pre-wrap">{text || '(Học sinh bỏ trống)'}</p>
                          </div>
                        ))}
                      </div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <input
                          type="number"
                          min={0}
                          max={target.essayMax}
                          step="0.25"
                          value={essayInput}
                          onChange={(e) => setEssayInput(e.target.value)}
                          placeholder={`0 – ${formatVN(target.essayMax, 2)}`}
                          className="w-32 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 font-mono text-sm"
                        />
                        <button
                          onClick={() => {
                            const num = Math.max(0, Math.min(target.essayMax, Number(essayInput) || 0));
                            onUpdateTeacherScore(target.id, num);
                            setEditingAttemptId(null);
                          }}
                          className="px-4 py-1.5 rounded-lg bg-teal-600 text-white text-xs font-semibold cursor-pointer"
                        >
                          Lưu điểm tự luận
                        </button>
                        <button
                          onClick={() => setEditingAttemptId(null)}
                          className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 text-xs cursor-pointer"
                        >
                          Đóng
                        </button>
                      </div>
                    </div>
                  );
                })()}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
