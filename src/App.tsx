import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  BarChart3,
  BookOpen,
  Brain,
  Calculator,
  ChevronLeft,
  ChevronRight,
  Languages,
  ListOrdered,
  Moon,
  Sun,
  User,
} from 'lucide-react';
import { BanglaPart, BanglaSection, BanglaSubView } from './components/BanglaSection';
import { DeveloperView, ThemeMode } from './components/DeveloperView';
import { EnglishPart, EnglishSection, EnglishSubView } from './components/EnglishSection';
import { MathPart, MathSection, MathSubView } from './components/MathSection';
import {
  MentalAbilitySection,
  MentalChapterFilter,
  MentalSubView,
} from './components/MentalAbilitySection';
import { OfflineIndicator } from './components/OfflineIndicator';
import { P2ASuggestionSection } from './components/P2ASuggestionSection';
import { ProgressView } from './components/ProgressView';
import { tryAutoFullscreen } from './components/QuizViewer';
import {
  ALL_QUIZ_MODULES,
  QuizId,
  QuizProgressStats,
  readQuizStats,
} from './data/quizzes';

type AppTab = 'english' | 'bangla' | 'math' | 'mental' | 'p2a' | 'progress' | 'developer';

const THEME_STORAGE_KEY = 'eng2nd_theme_mode';

function computeAllStats(): Record<QuizId, QuizProgressStats> {
  return {
    preposition: readQuizStats(ALL_QUIZ_MODULES[0]),
    sentence: readQuizStats(ALL_QUIZ_MODULES[1]),
    sandhi: readQuizStats(ALL_QUIZ_MODULES[2]),
    'math-exponent': readQuizStats(ALL_QUIZ_MODULES[3]),
    'bank-math-exponent': readQuizStats(ALL_QUIZ_MODULES[4]),
    'mental-coding': readQuizStats(ALL_QUIZ_MODULES[5]),
    'mental-blood': readQuizStats(ALL_QUIZ_MODULES[6]),
  };
}

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('english');
  const [englishPart, setEnglishPart] = useState<EnglishPart>('grammar');
  const [englishSubView, setEnglishSubView] = useState<EnglishSubView>('overview');
  const [banglaPart, setBanglaPart] = useState<BanglaPart>('bekoron');
  const [banglaSubView, setBanglaSubView] = useState<BanglaSubView>('overview');
  const [mathPart, setMathPart] = useState<MathPart>('math');
  const [mathSubView, setMathSubView] = useState<MathSubView>('overview');
  const [mentalChapterFilter, setMentalChapterFilter] =
    useState<MentalChapterFilter>('all');
  const [mentalSubView, setMentalSubView] = useState<MentalSubView>('overview');
  const [p2aSubjectId, setP2aSubjectId] = useState<string | null>(null);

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
  const [swipeState, setSwipeState] = useState<{
    edge: 'left' | 'right';
    progress: number;
  } | null>(null);

  const gestureRef = useRef<{
    active: boolean;
    edge: 'left' | 'right';
    startX: number;
    startY: number;
    progress: number;
  }>({
    active: false,
    edge: 'left',
    startX: 0,
    startY: 0,
    progress: 0,
  });

  const syncStats = useCallback(() => {
    setStatsByQuiz(computeAllStats());
  }, []);

  const openTab = useCallback((nextTab: AppTab) => {
    tryAutoFullscreen();
    if (nextTab !== 'english') {
      window.history.pushState({ tab: nextTab }, '');
    }
    setActiveTab(nextTab);
  }, []);

  const openEnglishSubView = useCallback(
    (next: EnglishSubView) => {
      if (next !== 'overview') {
        tryAutoFullscreen();
        if (englishSubView === 'overview') {
          window.history.pushState({ englishSub: next }, '');
        }
      }
      setEnglishSubView(next);
    },
    [englishSubView]
  );

  const openBanglaSubView = useCallback(
    (next: BanglaSubView) => {
      if (next !== 'overview') {
        tryAutoFullscreen();
        if (banglaSubView === 'overview') {
          window.history.pushState({ banglaSub: next }, '');
        }
      }
      setBanglaSubView(next);
    },
    [banglaSubView]
  );

  const openMathSubView = useCallback(
    (next: MathSubView) => {
      if (next !== 'overview') {
        tryAutoFullscreen();
        if (mathSubView === 'overview') {
          window.history.pushState({ mathSub: next }, '');
        }
      }
      setMathSubView(next);
    },
    [mathSubView]
  );

  const openMentalSubView = useCallback(
    (next: MentalSubView) => {
      if (next !== 'overview') {
        tryAutoFullscreen();
        if (mentalSubView === 'overview') {
          window.history.pushState({ mentalSub: next }, '');
        }
      }
      setMentalSubView(next);
    },
    [mentalSubView]
  );

  const openP2ASubject = useCallback(
    (nextId: string | null) => {
      if (nextId !== null) {
        tryAutoFullscreen();
        if (p2aSubjectId === null) {
          window.history.pushState({ p2aSubject: nextId }, '');
        }
      }
      setP2aSubjectId(nextId);
    },
    [p2aSubjectId]
  );

  useEffect(() => {
    const onFirstTap = () => {
      tryAutoFullscreen();
    };
    window.addEventListener('pointerup', onFirstTap, { once: true, capture: true });
    return () => window.removeEventListener('pointerup', onFirstTap, { capture: true });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      syncStats();
      if (englishSubView !== 'overview') {
        setEnglishSubView('overview');
      } else if (banglaSubView !== 'overview') {
        setBanglaSubView('overview');
      } else if (mathSubView !== 'overview') {
        setMathSubView('overview');
      } else if (mentalSubView !== 'overview') {
        setMentalSubView('overview');
      } else if (p2aSubjectId !== null) {
        setP2aSubjectId(null);
      } else if (activeTab !== 'english') {
        setActiveTab('english');
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [activeTab, banglaSubView, englishSubView, mathSubView, mentalSubView, p2aSubjectId, syncStats]);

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

  const totalQuestions = ALL_QUIZ_MODULES.reduce(
    (acc, m) => acc + m.totalQuestions,
    0
  );
  const totalAnswered = ALL_QUIZ_MODULES.reduce(
    (acc, m) => acc + statsByQuiz[m.id].answered,
    0
  );

  const isInsideFullPage =
    (activeTab === 'english' && englishSubView !== 'overview') ||
    (activeTab === 'bangla' && banglaSubView !== 'overview') ||
    (activeTab === 'math' && mathSubView !== 'overview') ||
    (activeTab === 'mental' && mentalSubView !== 'overview') ||
    (activeTab === 'p2a' && p2aSubjectId !== null);
  const canSwipeBackOuter = !isInsideFullPage && activeTab !== 'english';

  const onTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!canSwipeBackOuter || e.touches.length !== 1) {
      gestureRef.current.active = false;
      return;
    }
    const touch = e.touches[0];
    const width = window.innerWidth;
    if (touch.clientX <= 36) {
      gestureRef.current = {
        active: true,
        edge: 'left',
        startX: touch.clientX,
        startY: touch.clientY,
        progress: 0,
      };
    } else if (touch.clientX >= width - 36) {
      gestureRef.current = {
        active: true,
        edge: 'right',
        startX: touch.clientX,
        startY: touch.clientY,
        progress: 0,
      };
    } else {
      gestureRef.current.active = false;
    }
  };

  const onTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const g = gestureRef.current;
    if (!g.active || e.touches.length !== 1) return;
    const touch = e.touches[0];
    const dx = touch.clientX - g.startX;
    const dy = touch.clientY - g.startY;
    if (Math.abs(dy) > 48 && Math.abs(dy) > Math.abs(dx)) {
      g.active = false;
      setSwipeState(null);
      return;
    }
    const progress = g.edge === 'left' ? dx : -dx;
    g.progress = progress;
    if (progress > 14) {
      setSwipeState({ edge: g.edge, progress });
    } else {
      setSwipeState(null);
    }
  };

  const onTouchEnd = () => {
    const g = gestureRef.current;
    if (g.active && g.progress >= 65) {
      syncStats();
      setActiveTab('english');
    }
    g.active = false;
    g.progress = 0;
    setSwipeState(null);
  };

  const navTabs = [
    { id: 'english', label: 'English', mobileLabel: 'English', icon: BookOpen },
    { id: 'bangla', label: 'Bangla', mobileLabel: 'Bangla', icon: Languages },
    { id: 'math', label: 'Math', mobileLabel: 'Math', icon: Calculator },
    { id: 'mental', label: 'Mental Ability', mobileLabel: 'Mental', icon: Brain },
    { id: 'p2a', label: 'P2A', mobileLabel: 'P2A', icon: ListOrdered },
    { id: 'progress', label: 'Progress', mobileLabel: 'Progress', icon: BarChart3 },
    { id: 'developer', label: 'Developer', mobileLabel: 'Dev', icon: User },
  ] as const;

  return (
    <div
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      onTouchCancel={onTouchEnd}
      className="flex min-h-dvh w-full flex-col bg-[#f5f6fa] pt-safe px-safe text-slate-900 dark:bg-[#111318] dark:text-slate-100"
    >
      {/* QQ Top Navigation Bar (hidden inside full-page quiz/lecture) */}
      {!isInsideFullPage && (
        <header className="border-b border-slate-200/80 bg-white dark:border-[#262a34] dark:bg-[#1b1e24] md:sticky md:top-0 md:z-30">
          <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6">
            {/* Zone 1: Brand wordmark */}
            <button
              type="button"
              onClick={() => {
                syncStats();
                setActiveTab('english');
                setEnglishSubView('overview');
                setBanglaSubView('overview');
                setMathSubView('overview');
                setMentalSubView('overview');
                setP2aSubjectId(null);
              }}
              className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0"
            >
              Study All in 1
            </button>

            {/* Zone 2: Clean single-line text links (3 Base Sections + Progress + Developer) */}
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-400">
              {navTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    syncStats();
                    openTab(tab.id);
                  }}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 ${
                    activeTab === tab.id
                      ? 'text-[#0099FF] underline decoration-[#0099FF] decoration-2 underline-offset-8 dark:text-[#38BDF8] dark:decoration-[#38BDF8]'
                      : 'hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>

            {/* Zone 3: Theme Toggle */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setThemeMode(isDarkActive ? 'light' : 'dark')}
                aria-label={isDarkActive ? 'Switch to light theme' : 'Switch to dark theme'}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#f5f6fa] px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-200/70 dark:bg-[#262a34] dark:text-slate-100 dark:hover:bg-[#313644] whitespace-nowrap shrink-0"
              >
                {isDarkActive ? (
                  <>
                    <Sun className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                    <span>Light</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-4 w-4 shrink-0 text-[#0099FF]" />
                    <span>Dark</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </header>
      )}

      {/* Main Content */}
      <main className={`flex flex-1 flex-col ${isInsideFullPage ? '' : 'pb-16 md:pb-0'}`}>
        {activeTab === 'english' ? (
          <EnglishSection
            part={englishPart}
            onChangePart={setEnglishPart}
            subView={englishSubView}
            onChangeSubView={openEnglishSubView}
            statsByQuiz={statsByQuiz}
            onSyncStats={syncStats}
            isDarkActive={isDarkActive}
            onToggleTheme={() => setThemeMode(isDarkActive ? 'light' : 'dark')}
          />
        ) : activeTab === 'bangla' ? (
          <BanglaSection
            part={banglaPart}
            onChangePart={setBanglaPart}
            subView={banglaSubView}
            onChangeSubView={openBanglaSubView}
            statsByQuiz={statsByQuiz}
            onSyncStats={syncStats}
            isDarkActive={isDarkActive}
            onToggleTheme={() => setThemeMode(isDarkActive ? 'light' : 'dark')}
          />
        ) : activeTab === 'math' ? (
          <MathSection
            part={mathPart}
            onChangePart={setMathPart}
            subView={mathSubView}
            onChangeSubView={openMathSubView}
            statsByQuiz={statsByQuiz}
            onSyncStats={syncStats}
            isDarkActive={isDarkActive}
            onToggleTheme={() => setThemeMode(isDarkActive ? 'light' : 'dark')}
          />
        ) : activeTab === 'mental' ? (
          <MentalAbilitySection
            chapterFilter={mentalChapterFilter}
            onChangeChapterFilter={setMentalChapterFilter}
            subView={mentalSubView}
            onChangeSubView={openMentalSubView}
            statsByQuiz={statsByQuiz}
            onSyncStats={syncStats}
            isDarkActive={isDarkActive}
            onToggleTheme={() => setThemeMode(isDarkActive ? 'light' : 'dark')}
          />
        ) : activeTab === 'p2a' ? (
          <P2ASuggestionSection
            selectedSubjectId={p2aSubjectId}
            onSelectSubject={openP2ASubject}
            isDarkActive={isDarkActive}
            onToggleTheme={() => setThemeMode(isDarkActive ? 'light' : 'dark')}
          />
        ) : activeTab === 'progress' ? (
          <ProgressView
            statsByQuiz={statsByQuiz}
            onJumpToQuiz={(id) => {
              syncStats();
              if (id === 'sandhi') {
                setActiveTab('bangla');
                setBanglaPart('bekoron');
                openBanglaSubView('sandhi-quiz');
              } else if (id === 'math-exponent') {
                setActiveTab('math');
                setMathPart('math');
                openMathSubView('math-quiz');
              } else if (id === 'bank-math-exponent') {
                setActiveTab('math');
                setMathPart('bank-math');
                openMathSubView('bank-quiz');
              } else if (id === 'mental-coding') {
                setActiveTab('mental');
                setMentalChapterFilter('all');
                openMentalSubView('coding-quiz');
              } else if (id === 'mental-blood') {
                setActiveTab('mental');
                setMentalChapterFilter('all');
                openMentalSubView('blood-quiz');
              } else {
                setActiveTab('english');
                setEnglishPart('grammar');
                openEnglishSubView(id);
              }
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

      {/* Android Edge-Swipe Back Indicator for secondary tabs */}
      {swipeState && (
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed top-1/2 z-50 flex h-14 w-9 -translate-y-1/2 items-center justify-center rounded-full shadow-lg transition-colors ${
            swipeState.edge === 'left' ? 'left-3' : 'right-3'
          } ${
            swipeState.progress >= 65
              ? 'bg-[#0099FF] text-white'
              : 'bg-white/95 text-slate-700 dark:bg-[#1b1e24]/95 dark:text-slate-200'
          }`}
        >
          {swipeState.edge === 'left' ? (
            <ChevronLeft className="h-5 w-5" />
          ) : (
            <ChevronRight className="h-5 w-5" />
          )}
        </div>
      )}

      {/* QQ Mobile Bottom Tab Bar (hidden inside full-page quiz/lecture) */}
      {!isInsideFullPage && (
        <nav
          aria-label="Mobile navigation"
          className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200/80 bg-white/95 backdrop-blur-md pb-safe dark:border-[#262a34] dark:bg-[#1b1e24]/95 md:hidden"
        >
          <div className="grid h-16 grid-cols-7 items-center">
            {navTabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    syncStats();
                    openTab(tab.id);
                  }}
                  className={`flex min-h-[44px] flex-col items-center justify-center gap-1 px-0.5 text-[10px] font-medium tracking-tight transition-colors ${
                    active
                      ? 'text-[#0099FF] dark:text-[#38BDF8]'
                      : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  <Icon className="h-[19px] w-[19px] shrink-0" strokeWidth={active ? 2.25 : 1.75} />
                  <span className="truncate max-w-full">{tab.mobileLabel}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
}
