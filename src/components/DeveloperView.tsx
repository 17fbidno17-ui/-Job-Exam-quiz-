import React from 'react';
import { BookOpen, Database, MonitorSmartphone, Moon, Sun } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export type ThemeMode = 'system' | 'light' | 'dark';

interface DeveloperViewProps {
  themeMode: ThemeMode;
  onChangeTheme: (mode: ThemeMode) => void;
  totalAnswered: number;
  totalQuestions: number;
}

export const DeveloperView: React.FC<DeveloperViewProps> = ({
  themeMode,
  onChangeTheme,
  totalAnswered,
  totalQuestions,
}) => {
  const isOnline = useOnlineStatus();

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-5 sm:px-6 lg:py-8">
      {/* QQ Profile Header Card */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white dark:border-[#262a34] dark:bg-[#1b1e24]">
        <div className="h-24 bg-gradient-to-r from-[#0099FF] to-[#12B7F5]" />
        <div className="px-6 pb-6">
          <div className="-mt-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-end gap-4">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border-4 border-white bg-[#0099FF] text-2xl font-bold text-white dark:border-[#1b1e24]">
                SH
              </div>
              <div className="pb-1">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Developer
                </p>
                <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-100">
                  Shahariar Hasan Shaon
                </h1>
              </div>
            </div>

            <div className="text-xs text-slate-500 dark:text-slate-400">
              Study All in 1 · English, Bangla &amp; Math
            </div>
          </div>

          <p className="mt-5 border-t border-slate-100 pt-4 text-sm leading-relaxed text-slate-600 dark:border-[#262a34] dark:text-slate-300">
            Built by <span className="font-semibold text-slate-900 dark:text-slate-100">Shahariar Hasan Shaon</span> to bring fast, offline-ready lectures and interactive quizzes across English, Bangla, and Math into a clean mobile study app.
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
            <span className="font-semibold text-slate-800 dark:text-slate-100">Contact (WhatsApp):</span>
            <a
              href="https://wa.me/8801571056139"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#0099FF] hover:underline dark:text-[#38BDF8]"
            >
              01571056139
            </a>
          </div>
        </div>
      </div>

      {/* QQ Grouped List Rows */}
      <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200/80 bg-white divide-y divide-slate-100 dark:border-[#262a34] dark:bg-[#1b1e24] dark:divide-[#262a34]">
        <div className="flex items-center justify-between gap-4 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0099FF]/10 text-[#0099FF] dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]">
              <BookOpen className="h-4 w-4" />
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Subjects &amp; Quizzes
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                English Grammar (Preposition, Sentences) &amp; Bangla Bekoron (সন্ধি Lecture + Quiz)
              </div>
            </div>
          </div>
          <div className="text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100 shrink-0">
            {totalQuestions} Qs
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0099FF]/10 text-[#0099FF] dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]">
              <Database className="h-4 w-4" />
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Local Device Storage
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {isOnline ? 'Connected · Saved locally' : 'Offline mode · Saved locally'}
              </div>
            </div>
          </div>
          <div className="text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            {totalAnswered}/{totalQuestions}
          </div>
        </div>

        <div className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Appearance
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Switch between System, Light, and Dark themes
            </div>
          </div>

          <div
            className="inline-flex items-center gap-1 rounded-xl bg-[#f5f6fa] p-1 dark:bg-[#111318] self-start sm:self-auto"
            role="group"
            aria-label="Theme preference"
          >
            {(
              [
                { id: 'system', label: 'System', icon: MonitorSmartphone },
                { id: 'light', label: 'Light', icon: Sun },
                { id: 'dark', label: 'Dark', icon: Moon },
              ] as const
            ).map((opt) => {
              const Icon = opt.icon;
              const active = themeMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeTheme(opt.id)}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-[#0099FF] shadow-xs dark:bg-[#262a34] dark:text-[#38BDF8]'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
