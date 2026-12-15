import React, { useEffect, useState } from 'react';
import { ArrowLeft, Maximize2, Minimize2, RotateCw } from 'lucide-react';
import { QuizModuleMeta } from '../data/quizzes';

interface QuizViewerProps {
  activeModule: QuizModuleMeta;
  onBack: () => void;
  onSyncStats: () => void;
}

export const QuizViewer: React.FC<QuizViewerProps> = ({
  activeModule,
  onBack,
  onSyncStats,
}) => {
  const [reloadKey, setReloadKey] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const canFullscreen =
    typeof document !== 'undefined' && Boolean(document.documentElement.requestFullscreen);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore if fullscreen is blocked by host frame
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex h-dvh w-screen flex-col bg-[#f4f6fb] pt-safe pb-safe px-safe dark:bg-[#121622]">
      {/* Full-Page Top Bar with Top-Left Back Button */}
      <header className="flex h-13 shrink-0 items-center justify-between gap-2 border-b border-slate-200/80 bg-white px-2 sm:px-4 dark:border-[#262a34] dark:bg-[#1b1e24]">
        <button
          type="button"
          onClick={() => {
            onSyncStats();
            onBack();
          }}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-2.5 text-sm font-semibold text-[#0099FF] transition-colors hover:bg-[#f5f6fa] active:bg-[#eef3fc] dark:text-[#38BDF8] dark:hover:bg-[#262a34] shrink-0"
        >
          <ArrowLeft className="h-5 w-5 shrink-0" />
          <span>Back</span>
        </button>

        <div className="min-w-0 text-center">
          <div className="text-sm font-bold text-slate-900 truncate dark:text-slate-100">
            {activeModule.title}
          </div>
          <div className="text-[11px] text-slate-500 truncate dark:text-slate-400">
            English 2nd Paper · {activeModule.totalQuestions} Qs
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {canFullscreen && (
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Exit full screen' : 'Enter full screen'}
              title={isFullscreen ? 'Exit full screen' : 'Full screen'}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-slate-600 transition-colors hover:bg-[#f5f6fa] hover:text-[#0099FF] dark:text-slate-400 dark:hover:bg-[#262a34] dark:hover:text-[#38BDF8]"
            >
              {isFullscreen ? (
                <Minimize2 className="h-4 w-4" />
              ) : (
                <Maximize2 className="h-4 w-4" />
              )}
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
          key={`${activeModule.id}-${reloadKey}`}
          src={activeModule.htmlPath}
          title={activeModule.title}
          onLoad={onSyncStats}
          allowFullScreen
          className="h-full w-full border-0 bg-[#f4f6fb] dark:bg-[#121622]"
        />
      </div>
    </div>
  );
};
