import React, { useCallback, useEffect, useState } from 'react';
import { BarChart3, GraduationCap, Moon, Sun, User } from 'lucide-react';
import { DeveloperView, ThemeMode } from './components/DeveloperView';
import {
  EnglishSecondPaperSection,
  EnglishSecondPaperSubView,
} from './components/EnglishSecondPaperSection';
import { OfflineIndicator } from './components/OfflineIndicator';
import { ProgressView } from './components/ProgressView';
import {
  ENGLISH_SECOND_PAPER_MODULES,
  QuizId,
  QuizProgressStats,
  readQuizStats,
} from './data/quizzes';

type AppTab = 'english-2nd' | 'progress' | 'developer';

const THEME_STORAGE_KEY = 'eng2nd_theme_mode';

function computeAllStats(): Record<QuizId, QuizProgressStats> {
  return {
    preposition: readQuizStats(ENGLISH_SECOND_PAPER_MODULES[0]),
    sentence: readQuizStats(ENGLISH_SECOND_PAPER_MODULES[1]),
  };
}

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('english-2nd');
  const [englishSubView, setEnglishSubView] =
    useState<EnglishSecondPaperSubView>('overview');
  const [statsByQuiz, setStatsByQuiz] = useState<Record<QuizId, QuizProgressStats>>(() =>
    computeAllStats()
  );
  const [themeMode, setThemeMode] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'system';
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark' || saved === 'system') return saved;
    return 'system';
  });
  const [isDarkActive, setIsDarkActive] = useState(false);

  const syncStats = useCallback(() => {
    setStatsByQuiz(computeAllStats());
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(THEME_STORAGE_KEY, themeMode);

    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const applyTheme = () => {
      const useDark = themeMode === 'dark' || (themeMode === 'system' && media.matches);
      document.documentElement.classList.toggle('dark', useDark);
      setIsDarkActive(useDark);
    };

    applyTheme();
    media.addEventListener('change', applyTheme);
    return () => media.removeEventListener('change', applyTheme);
  }, [themeMode]);

  useEffect(() => {
    const onFocus = () => syncStats();
    const onVisibility = () => {
      if (document.visibilityState === 'visible') syncStats();
    };
    const onStorage = () => syncStats();

    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('storage', onStorage);

    const interval = window.setInterval(syncStats, 2500);

    return () => {
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('storage', onStorage);
      window.clearInterval(interval);
    };
  }, [syncStats]);

  const totalQuestions = ENGLISH_SECOND_PAPER_MODULES.reduce(
    (acc, m) => acc + m.totalQuestions,
    0
  );
  const totalAnswered =
    statsByQuiz.preposition.answered + statsByQuiz.sentence.answered;

  return (
    <div className="flex min-h-dvh flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Top Bar: 3-zone contract */}
      <header className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 md:sticky md:top-0 md:z-30">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
          {/* Zone 1: Brand wordmark */}
          <button
            type="button"
            onClick={() => {
              syncStats();
              setActiveTab('english-2nd');
              setEnglishSubView('overview');
            }}
            className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0"
          >
            Study Portal
          </button>

          {/* Zone 2: Clean single-line text links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-400">
            <button
              type="button"
              onClick={() => {
                syncStats();
                setActiveTab('english-2nd');
              }}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'english-2nd'
                  ? 'text-slate-950 underline decoration-[#3f5efb] decoration-2 underline-offset-8 dark:text-white dark:decoration-[#7f94ff]'
                  : 'hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              English 2nd Paper
            </button>
            <button
              type="button"
              onClick={() => {
                syncStats();
                setActiveTab('progress');
              }}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'progress'
                  ? 'text-slate-950 underline decoration-[#3f5efb] decoration-2 underline-offset-8 dark:text-white dark:decoration-[#7f94ff]'
                  : 'hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              Progress
            </button>
            <button
              type="button"
              onClick={() => {
                syncStats();
                setActiveTab('developer');
              }}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'developer'
                  ? 'text-slate-950 underline decoration-[#3f5efb] decoration-2 underline-offset-8 dark:text-white dark:decoration-[#7f94ff]'
                  : 'hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              Developer
            </button>
          </nav>

          {/* Zone 3: 1 primary action (Theme toggle) */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setThemeMode(isDarkActive ? 'light' : 'dark')}
              aria-label={isDarkActive ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              {isDarkActive ? (
                <>
                  <Sun className="h-4 w-4 shrink-0" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4 shrink-0" />
                  <span>Dark</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex flex-1 flex-col pb-16 md:pb-0">
        {activeTab === 'english-2nd' ? (
          <EnglishSecondPaperSection
            subView={englishSubView}
            onChangeSubView={setEnglishSubView}
            statsByQuiz={statsByQuiz}
            onSyncStats={syncStats}
          />
        ) : activeTab === 'progress' ? (
          <ProgressView
            statsByQuiz={statsByQuiz}
            onJumpToQuiz={(id) => {
              syncStats();
              setActiveTab('english-2nd');
              setEnglishSubView(id);
            }}
          />
        ) : (
          <DeveloperView
            themeMode={themeMode}
            onChangeTheme={setThemeMode}
            totalAnswered={totalAnswered}
            totalQuestions={totalQuestions}
          />
        )}
      </main>

      <OfflineIndicator />

      {/* Mobile Bottom Tab Bar */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md pb-safe dark:border-slate-800 dark:bg-slate-900/95 md:hidden"
      >
        <div className="grid h-16 grid-cols-3 items-center">
          {(
            [
              { id: 'english-2nd', label: 'English 2nd Paper', icon: GraduationCap },
              { id: 'progress', label: 'Progress', icon: BarChart3 },
              { id: 'developer', label: 'Developer', icon: User },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  syncStats();
                  setActiveTab(tab.id);
                }}
                className={`flex min-h-[44px] flex-col items-center justify-center gap-1 px-1 text-[11px] font-medium tracking-tight transition-colors ${
                  active
                    ? 'text-[#3f5efb] dark:text-[#7f94ff]'
                    : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" strokeWidth={active ? 2.25 : 1.75} />
                <span className="truncate max-w-full">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
