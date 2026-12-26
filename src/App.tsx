import { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  Calculator,
  ClipboardCheck,
  Factory,
  FlaskConical,
  Gamepad2,
  Home,
  Menu,
  Moon,
  Sun,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { ExamAttempt, NavSection, StudentProfile, StudentProgress } from './types';
import {
  loadProgress,
  loadSoundEnabled,
  loadTeacherRecords,
  loadTheme,
  resetProgress,
  saveProgress,
  saveSoundEnabled,
  saveTeacherRecords,
  saveTheme,
} from './utils/storage';
import { playClickSound } from './utils/sound';
import { HomeView } from './components/HomeView';
import { KnowledgeView } from './components/KnowledgeView';
import { ExercisesView } from './components/ExercisesView';
import { VirtualLabView } from './components/VirtualLabView';
import { RealWorldView } from './components/RealWorldView';
import { GamesView } from './components/GamesView';
import { AssessmentView } from './components/AssessmentView';
import { LeaderboardView } from './components/LeaderboardView';

const NAV_ITEMS: { id: NavSection; label: string; Icon: typeof Home }[] = [
  { id: 'home', label: 'Trang chủ', Icon: Home },
  { id: 'knowledge', label: 'Khám phá kiến thức', Icon: BookOpen },
  { id: 'exercises', label: 'Các dạng bài tập', Icon: Calculator },
  { id: 'lab', label: 'Phòng thí nghiệm ảo', Icon: FlaskConical },
  { id: 'realworld', label: 'Hóa học đời sống', Icon: Factory },
  { id: 'games', label: 'Trò chơi thử thách', Icon: Gamepad2 },
  { id: 'assessment', label: 'Kiểm tra đánh giá', Icon: ClipboardCheck },
  { id: 'leaderboard', label: 'Bảng thành tích', Icon: Award },
];

export default function App() {
  const [section, setSection] = useState<NavSection>('home');
  const [extraTab, setExtraTab] = useState<string | undefined>(undefined);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [theme, setTheme] = useState<'light' | 'dark'>(() => loadTheme());
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => loadSoundEnabled());
  const [progress, setProgress] = useState<StudentProgress>(() => loadProgress());
  const [teacherRecords, setTeacherRecords] = useState<ExamAttempt[]>(() => loadTeacherRecords());

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    saveSoundEnabled(soundEnabled);
  }, [soundEnabled]);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    saveTeacherRecords(teacherRecords);
  }, [teacherRecords]);

  // Real live study timer (ticks every 10s to minimize state writes)
  useEffect(() => {
    const timer = window.setInterval(() => {
      setProgress((prev) => ({
        ...prev,
        studySeconds: prev.studySeconds + 10,
      }));
    }, 10000);
    return () => window.clearInterval(timer);
  }, []);

  const handleNavigate = (next: NavSection, tab?: string) => {
    setSection(next);
    setExtraTab(tab);
    setMobileMenuOpen(false);
    playClickSound(soundEnabled);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleWarmupAnswer = (correct: boolean) => {
    setProgress((prev) => ({
      ...prev,
      warmupAnswered: true,
      warmupCorrect: prev.warmupCorrect || correct,
    }));
  };

  const handleSolveExercise = (exerciseId: string, typeId: number, correct: boolean) => {
    setProgress((prev) => ({
      ...prev,
      practiceAttempts: prev.practiceAttempts + 1,
      completedExercises:
        correct && !prev.completedExercises.includes(exerciseId)
          ? [...prev.completedExercises, exerciseId]
          : prev.completedExercises,
      completedTypeIds:
        correct && !prev.completedTypeIds.includes(typeId)
          ? [...prev.completedTypeIds, typeId]
          : prev.completedTypeIds,
    }));
  };

  const handleExperimentRun = () => {
    setProgress((prev) => ({
      ...prev,
      labExperimentsRun: prev.labExperimentsRun + 1,
    }));
  };

  const handleExploreTopic = (topicId: string) => {
    setProgress((prev) => ({
      ...prev,
      realWorldExplored: prev.realWorldExplored.includes(topicId)
        ? prev.realWorldExplored
        : [...prev.realWorldExplored, topicId],
    }));
  };

  const handleGameScore = (game: keyof StudentProgress['gameHighScores'], score: number) => {
    setProgress((prev) => ({
      ...prev,
      gameHighScores: {
        ...prev.gameHighScores,
        [game]: Math.max(prev.gameHighScores[game], score),
      },
    }));
  };

  const handleSaveAttempt = (attempt: ExamAttempt) => {
    setProgress((prev) => ({
      ...prev,
      examAttempts: [attempt, ...prev.examAttempts],
    }));
    setTeacherRecords((prev) => [attempt, ...prev]);
  };

  const handleSaveProfile = (profile: StudentProfile) => {
    setProgress((prev) => ({
      ...prev,
      profile,
    }));
  };

  const handleUpdateTeacherScore = (attemptId: string, essayScore: number) => {
    const updateList = (list: ExamAttempt[]) =>
      list.map((a) =>
        a.id === attemptId
          ? {
              ...a,
              essayScore,
              essayGraded: true,
              score: Number(Math.min(10, a.autoScore + essayScore).toFixed(2)),
            }
          : a
      );
    setTeacherRecords((prev) => updateList(prev));
    setProgress((prev) => ({
      ...prev,
      examAttempts: updateList(prev.examAttempts),
    }));
  };

  const handleResetAll = () => {
    const fresh = resetProgress();
    setProgress(fresh);
    setTeacherRecords([]);
  };

  return (
    <div className="min-h-screen flex bg-[#F4F8FA] text-slate-900 dark:bg-[#0B131E] dark:text-slate-100">
      {/* Desktop Sidebar Navigation (8 required items) */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1926] sticky top-0 h-screen">
        <div className="px-5 py-5 border-b border-slate-200 dark:border-slate-800">
          <button
            onClick={() => handleNavigate('home')}
            className="text-left flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-600 to-sky-600 text-white flex items-center justify-center shrink-0">
              <FlaskConical className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-extrabold leading-tight text-slate-900 dark:text-white truncate">
                Hiệu Suất Phản Ứng
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                STEM Hóa học THPT
              </p>
            </div>
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1" aria-label="Menu chính">
          {NAV_ITEMS.map(({ id, label, Icon }) => {
            const active = section === id;
            return (
              <button
                key={id}
                onClick={() => handleNavigate(id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-teal-600 text-white font-semibold'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
          <button
            onClick={() => handleNavigate('leaderboard')}
            className="w-full text-left px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
              {progress.profile.name}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
              Lớp {progress.profile.className} · {progress.completedExercises.length}/100 bài
            </p>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              aria-label="Đổi giao diện sáng tối"
            >
              {theme === 'light' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
              {theme === 'light' ? 'Tối' : 'Sáng'}
            </button>
            <button
              onClick={() => setSoundEnabled((s) => !s)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              aria-label="Bật tắt âm thanh"
            >
              {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-teal-600" /> : <VolumeX className="w-3.5 h-3.5 text-slate-400" />}
              {soundEnabled ? 'Âm bật' : 'Tắt âm'}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Compact Mobile / Tablet Header */}
        <header className="lg:hidden sticky top-0 z-30 h-14 px-4 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0F1926]/95 backdrop-blur-xs flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              aria-label="Mở menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="font-bold text-sm truncate text-slate-900 dark:text-white">
              Hiệu Suất Phản Ứng
            </span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={() => setSoundEnabled((s) => !s)}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              aria-label="Bật tắt âm thanh"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-teal-600" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
            </button>
            <button
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              aria-label="Đổi giao diện sáng tối"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>
          </div>
        </header>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
              onClick={() => setMobileMenuOpen(false)}
            />
            <div className="relative w-72 max-w-[85vw] bg-white dark:bg-[#0F1926] h-full p-4 flex flex-col shadow-xl">
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
                <span className="font-extrabold text-sm text-slate-900 dark:text-white">
                  Hiệu Suất Phản Ứng
                </span>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                  aria-label="Đóng menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="mt-3 space-y-1 flex-1 overflow-y-auto">
                {NAV_ITEMS.map(({ id, label, Icon }) => {
                  const active = section === id;
                  return (
                    <button
                      key={id}
                      onClick={() => handleNavigate(id)}
                      className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium cursor-pointer ${
                        active
                          ? 'bg-teal-600 text-white font-semibold'
                          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      {label}
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>
        )}

        {/* Active View */}
        <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {section === 'home' && (
            <HomeView
              onNavigate={handleNavigate}
              progress={progress}
              onWarmupAnswer={handleWarmupAnswer}
              soundEnabled={soundEnabled}
            />
          )}
          {section === 'knowledge' && (
            <KnowledgeView
              onNavigate={handleNavigate}
              focusFormulas={extraTab === 'formulas'}
            />
          )}
          {section === 'exercises' && (
            <ExercisesView
              key={extraTab || 'practice'}
              initialTab={extraTab}
              completedExercises={progress.completedExercises}
              onSolveExercise={handleSolveExercise}
              soundEnabled={soundEnabled}
            />
          )}
          {section === 'lab' && <VirtualLabView onExperimentRun={handleExperimentRun} />}
          {section === 'realworld' && (
            <RealWorldView
              exploredIds={progress.realWorldExplored}
              onExploreTopic={handleExploreTopic}
              soundEnabled={soundEnabled}
            />
          )}
          {section === 'games' && (
            <GamesView
              highScores={progress.gameHighScores}
              onGameScore={handleGameScore}
              soundEnabled={soundEnabled}
            />
          )}
          {section === 'assessment' && (
            <AssessmentView
              profile={progress.profile}
              onSaveAttempt={handleSaveAttempt}
              soundEnabled={soundEnabled}
            />
          )}
          {section === 'leaderboard' && (
            <LeaderboardView
              progress={progress}
              teacherRecords={teacherRecords}
              onSaveProfile={handleSaveProfile}
              onUpdateTeacherScore={handleUpdateTeacherScore}
              onResetAll={handleResetAll}
            />
          )}
        </main>

        <footer className="border-t border-slate-200 dark:border-slate-800 px-6 py-5 text-center text-xs text-slate-500 dark:text-slate-400">
          Hiệu Suất Phản Ứng Trong Đời Sống · Khám phá hóa học – Tính toán hiệu suất – Kết nối thực tiễn
        </footer>
      </div>
    </div>
  );
}
