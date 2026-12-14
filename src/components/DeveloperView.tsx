import React from 'react';
import { BookOpen, MonitorSmartphone, Moon, Sun, User } from 'lucide-react';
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
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:py-10">
      <div className="max-w-2xl">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
          About &amp; Credits
        </p>
        <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100 [text-wrap:balance]">
          Developer
        </h1>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Developer Profile Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#3f5efb]/10 text-[#3f5efb] dark:bg-[#7f94ff]/15 dark:text-[#7f94ff]">
              <User className="h-7 w-7" />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                App Developer
              </p>
              <h2 className="mt-0.5 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-100">
                Shahariar Hasan Shaon
              </h2>
            </div>
          </div>

          <p className="mt-5 border-t border-slate-100 pt-5 text-sm leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-300">
            Designed and built by <span className="font-semibold text-slate-900 dark:text-slate-100">Shahariar Hasan Shaon</span> for focused, offline-ready English 2nd Paper exam preparation.
          </p>
        </div>

        {/* App Overview Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                English 2nd Paper Study Portal
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Preposition Quiz · Sentence Transformation
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-4 border-t border-slate-100 pt-5 dark:border-slate-800">
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Total Questions</div>
              <div className="mt-1 text-lg font-bold tabular-nums text-slate-900 dark:text-slate-100">
                {totalQuestions}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Saved Progress</div>
              <div className="mt-1 text-lg font-bold tabular-nums text-slate-900 dark:text-slate-100">
                {totalAnswered} answered
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Appearance & Device Storage */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Appearance &amp; Device Storage
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {totalAnswered} of {totalQuestions} answers saved on this device ·{' '}
              {isOnline ? 'Online' : 'Offline mode active'}
            </p>
          </div>

          <div
            className="inline-flex items-center gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800 self-start sm:self-auto"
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
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-white'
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
