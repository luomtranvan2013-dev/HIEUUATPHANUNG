/**
 * Parse Vietnamese/English numeric input safely (accepts both comma and dot decimals).
 * Also trims spaces, thousand separators (when unambiguous), and trailing %.
 */
export function parseFlexibleNumber(raw: string): number | null {
  if (!raw) return null;
  let cleaned = raw.trim().replace(/\s+/g, '').replace(/%$/, '');
  if (!cleaned) return null;

  // Handle both comma and dot present (e.g. "1.234,5" or "1,234.5")
  const hasComma = cleaned.includes(',');
  const hasDot = cleaned.includes('.');
  if (hasComma && hasDot) {
    if (cleaned.lastIndexOf(',') > cleaned.lastIndexOf('.')) {
      cleaned = cleaned.replace(/\./g, '').replace(',', '.');
    } else {
      cleaned = cleaned.replace(/,/g, '');
    }
  } else if (hasComma) {
    cleaned = cleaned.replace(',', '.');
  }

  const num = Number(cleaned);
  return Number.isFinite(num) ? num : null;
}

export function formatVN(value: number, maxDecimals = 2): string {
  if (!Number.isFinite(value)) return '—';
  const rounded = Math.round(value * Math.pow(10, maxDecimals)) / Math.pow(10, maxDecimals);
  return rounded.toLocaleString('vi-VN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxDecimals,
  });
}

export function isApproxEqual(
  userVal: number,
  expected: number,
  tolerance?: number
): boolean {
  const tol = tolerance ?? Math.max(0.05, Math.abs(expected) * 0.015);
  return Math.abs(userVal - expected) <= tol;
}

export function formatDuration(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  if (hrs > 0) {
    return `${hrs}g ${String(mins).padStart(2, '0')}p ${String(secs).padStart(2, '0')}s`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatStudyTime(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  if (hrs > 0) return `${hrs} giờ ${mins} phút`;
  if (mins > 0) return `${mins} phút`;
  return `${s} giây`;
}
