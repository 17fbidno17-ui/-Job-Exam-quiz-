import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, Moon, RotateCw, Sun } from 'lucide-react';
import { QuizModuleMeta } from '../data/quizzes';

interface QuizViewerProps {
  activeModule: QuizModuleMeta;
  onBack: () => void;
  onSyncStats: () => void;
  isDarkActive?: boolean;
  onToggleTheme?: () => void;
}

export function tryAutoFullscreen() {
  try {
    const doc = document as Document & {
      webkitFullscreenElement?: Element | null;
    };
    const el = document.documentElement as HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void> | void;
      msRequestFullscreen?: () => Promise<void> | void;
    };
    if (!doc.fullscreenElement && !doc.webkitFullscreenElement) {
      const req =
        el.requestFullscreen ||
        el.webkitRequestFullscreen ||
        el.msRequestFullscreen;
      if (typeof req === 'function') {
        const result = req.call(el);
        if (result && typeof (result as Promise<void>).catch === 'function') {
          (result as Promise<void>).catch(() => {});
        }
      }
    }
  } catch {
    // Ignore when browser/iframe/WebView blocks fullscreen
  }
}

export const QuizViewer: React.FC<QuizViewerProps> = ({
  activeModule,
  onBack,
  onSyncStats,
  isDarkActive = false,
  onToggleTheme,
}) => {
  const [reloadKey, setReloadKey] = useState(0);
  const [swipeState, setSwipeState] = useState<{
    edge: 'left' | 'right';
    progress: number;
  } | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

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

  const handleBack = useCallback(() => {
    onSyncStats();
    onBack();
  }, [onBack, onSyncStats]);

  const sendThemeToIframe = useCallback(() => {
    try {
      iframeRef.current?.contentWindow?.postMessage(
        { type: 'QUIZ_THEME', isDark: isDarkActive },
        window.location.origin
      );
    } catch {
      // Ignore cross-origin edge cases
    }
  }, [isDarkActive]);

  useEffect(() => {
    sendThemeToIframe();
  }, [sendThemeToIframe]);

  useEffect(() => {
    tryAutoFullscreen();

    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      if (event.data?.type === 'QUIZ_BACK') {
        handleBack();
      } else if (event.data?.type === 'QUIZ_ENSURE_FULLSCREEN') {
        tryAutoFullscreen();
      }
    };

    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [handleBack]);

  const onTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) {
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
      handleBack();
    }
    g.active = false;
    g.progress = 0;
    setSwipeState(null);
  };

  const iframeSrc = `${activeModule.htmlPath}?theme=${isDarkActive ? 'dark' : 'light'}`;

  return (
    <div
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      onTouchCancel={onTouchEnd}
      className="fixed inset-0 z-50 flex h-dvh w-screen flex-col bg-[#f5f6fa] pt-safe pb-safe px-safe dark:bg-[#111318]"
    >
      {/* Full-Page Top Bar with Top-Left Back Button */}
      <header className="flex h-13 shrink-0 items-center justify-between gap-2 border-b border-slate-200/80 bg-white px-2 sm:px-4 dark:border-[#262a34] dark:bg-[#1b1e24]">
        <button
          type="button"
          onClick={handleBack}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-2.5 text-sm font-semibold text-[#0099FF] transition-colors hover:bg-[#f5f6fa] active:bg-[#eef3fc] dark:text-[#38BDF8] dark:hover:bg-[#262a34] whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="h-5 w-5 shrink-0" />
          <span>Back</span>
        </button>

        <div className="min-w-0 text-center">
          <div className="text-sm font-bold text-slate-900 truncate dark:text-slate-100">
            {activeModule.title}
          </div>
          <div className="text-[11px] text-slate-500 truncate dark:text-slate-400">
            {activeModule.kicker} · {activeModule.totalQuestions} Qs
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDarkActive ? 'Switch to light theme' : 'Switch to dark theme'}
              title={isDarkActive ? 'Light mode' : 'Dark mode'}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-slate-600 transition-colors hover:bg-[#f5f6fa] hover:text-[#0099FF] dark:text-slate-300 dark:hover:bg-[#262a34] dark:hover:text-[#38BDF8]"
            >
              {isDarkActive ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          )}

          <button
            type="button"
            onClick={() => setReloadKey((k) => k + 1)}
            aria-label="Reload quiz"
            title="Reload quiz"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-slate-600 transition-colors hover:bg-[#f5f6fa] hover:text-[#0099FF] dark:text-slate-400 dark:hover:bg-[#262a34] dark:hover:text-[#38BDF8]"
          >
            <RotateCw className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Edge-to-edge Full-Page Quiz Frame */}
      <div className="relative flex-1 min-h-0 w-full">
        <iframe
          ref={iframeRef}
          key={`${activeModule.id}-${reloadKey}`}
          src={iframeSrc}
          title={activeModule.title}
          onLoad={() => {
            sendThemeToIframe();
            onSyncStats();
          }}
          allowFullScreen
          className="h-full w-full border-0 bg-[#f5f6fa] dark:bg-[#111318]"
        />
      </div>

      {/* Android Edge-Swipe Back Indicator */}
      {swipeState && (
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed top-1/2 z-50 flex h-14 w-9 -translate-y-1/2 items-center justify-center rounded-xl shadow-lg transition-colors ${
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
    </div>
  );
};
