import type { ReactNode } from 'react';

interface PageBannerProps {
  image: 'intro' | 'efficiency';
  title: string;
  subtitle?: string;
  kicker?: string;
  children?: ReactNode;
  minHeightClass?: string;
}

const IMAGE_MAP = {
  intro: '/assets/aistudio/images__1__9fac96bd.jpg',
  efficiency: '/assets/aistudio/images_4720558f.jpg',
};

export function PageBanner({
  image,
  title,
  subtitle,
  kicker,
  children,
  minHeightClass = 'min-h-[190px]',
}: PageBannerProps) {
  const src = IMAGE_MAP[image];
  const isIntro = image === 'intro';

  return (
    <section
      className={`relative overflow-hidden rounded-2xl border border-slate-200/80 dark:border-slate-800 ${minHeightClass} flex items-center`}
    >
      <img
        src={src}
        alt={isIntro ? 'Dụng cụ thí nghiệm hóa học và hiệu suất là gì' : 'Đồng hồ, biểu đồ và bánh răng hiệu suất'}
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none"
      />
      <div
        className={
          isIntro
            ? 'absolute inset-0 bg-gradient-to-r from-white/95 via-white/88 to-sky-50/72 dark:from-[#0B131E]/95 dark:via-[#0D1E2E]/90 dark:to-[#0C2634]/75'
            : 'absolute inset-0 bg-gradient-to-r from-[#06323F]/93 via-[#084A5C]/85 to-[#0D6A7B]/68 dark:from-[#081521]/95 dark:via-[#0C2A3B]/90 dark:to-[#0B3948]/78'
        }
      />
      <div className="relative z-10 w-full p-6 sm:p-8 lg:p-10">
        {kicker && (
          <p
            className={`text-xs font-semibold tracking-wide mb-2 ${
              isIntro ? 'text-teal-700 dark:text-teal-300' : 'text-amber-300'
            }`}
          >
            {kicker}
          </p>
        )}
        <h1
          className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight max-w-3xl ${
            isIntro ? 'text-slate-900 dark:text-white' : 'text-white'
          }`}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            className={`mt-2.5 text-sm sm:text-base leading-relaxed max-w-2xl ${
              isIntro ? 'text-slate-700 dark:text-slate-200' : 'text-sky-50/95'
            }`}
          >
            {subtitle}
          </p>
        )}
        {children && <div className="mt-5">{children}</div>}
      </div>
    </section>
  );
}
