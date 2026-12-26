import type { ExamAttempt, StudentProgress } from '../types';

const STORAGE_KEY = 'hs_phanung_progress_v1';
const THEME_KEY = 'hs_phanung_theme_v1';
const SOUND_KEY = 'hs_phanung_sound_v1';
const RECORDS_KEY = 'hs_phanung_teacher_records_v1';

export const DEFAULT_PROGRESS: StudentProgress = {
  profile: {
    name: 'Học sinh học thử',
    className: '10A1',
    studentCode: 'HS001',
  },
  completedExercises: [],
  completedTypeIds: [],
  practiceAttempts: 0,
  studySeconds: 0,
  labExperimentsRun: 0,
  realWorldExplored: [],
  gameHighScores: {
    chemistQuiz: 0,
    rescueFactory: 0,
    spinWheel: 0,
    formulaMatch: 0,
    chemRace: 0,
  },
  examAttempts: [],
  warmupAnswered: false,
  warmupCorrect: false,
};

export function loadProgress(): StudentProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS };
    const parsed = JSON.parse(raw) as Partial<StudentProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      profile: {
        ...DEFAULT_PROGRESS.profile,
        ...(parsed.profile || {}),
      },
      gameHighScores: {
        ...DEFAULT_PROGRESS.gameHighScores,
        ...(parsed.gameHighScores || {}),
      },
      examAttempts: Array.isArray(parsed.examAttempts) ? parsed.examAttempts : [],
      completedExercises: Array.isArray(parsed.completedExercises) ? parsed.completedExercises : [],
      completedTypeIds: Array.isArray(parsed.completedTypeIds) ? parsed.completedTypeIds : [],
      realWorldExplored: Array.isArray(parsed.realWorldExplored) ? parsed.realWorldExplored : [],
    };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function saveProgress(progress: StudentProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // ignore storage quota errors gracefully
  }
}

export function resetProgress(): StudentProgress {
  const fresh = { ...DEFAULT_PROGRESS };
  saveProgress(fresh);
  return fresh;
}

export function loadTheme(): 'light' | 'dark' {
  try {
    const t = localStorage.getItem(THEME_KEY);
    return t === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function saveTheme(theme: 'light' | 'dark'): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // ignore
  }
}

export function loadSoundEnabled(): boolean {
  try {
    const v = localStorage.getItem(SOUND_KEY);
    return v === null ? true : v === 'true';
  } catch {
    return true;
  }
}

export function saveSoundEnabled(enabled: boolean): void {
  try {
    localStorage.setItem(SOUND_KEY, String(enabled));
  } catch {
    // ignore
  }
}

export function loadTeacherRecords(): ExamAttempt[] {
  try {
    const raw = localStorage.getItem(RECORDS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveTeacherRecords(records: ExamAttempt[]): void {
  try {
    localStorage.setItem(RECORDS_KEY, JSON.stringify(records));
  } catch {
    // ignore
  }
}

export function exportAttemptsToCSV(records: ExamAttempt[], filename = 'bao_cao_hieu_suat_phan_ung.csv'): void {
  const headers = [
    'Mã HS',
    'Họ và tên',
    'Lớp',
    'Đề kiểm tra',
    'Điểm tổng (/10)',
    'Điểm tự động',
    'Điểm tự luận',
    'Số câu đúng',
    'Số câu sai',
    'Tổng số câu',
    'Thời gian làm bài (giây)',
    'Tỉ lệ hoàn thành (%)',
    'Dạng bài cần ôn',
    'Ngày nộp',
  ];

  const escape = (val: string | number) => {
    const s = String(val).replace(/"/g, '""');
    return `"${s}"`;
  };

  const rows = records.map((r) => [
    r.studentCode,
    r.studentName,
    r.className,
    r.examTitle,
    r.score.toFixed(2).replace('.', ','),
    r.autoScore.toFixed(2).replace('.', ','),
    r.essayScore.toFixed(2).replace('.', ','),
    r.correctCount,
    r.wrongCount,
    r.totalQuestions,
    r.durationSeconds,
    r.completionRate.toFixed(1).replace('.', ','),
    r.weakTypes.length > 0 ? r.weakTypes.map((id) => `Dạng ${id}`).join('; ') : 'Tốt',
    new Date(r.submittedAt).toLocaleString('vi-VN'),
  ]);

  const csvContent =
    '\uFEFF' + [headers.map(escape).join(','), ...rows.map((row) => row.map(escape).join(','))].join('\r\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
