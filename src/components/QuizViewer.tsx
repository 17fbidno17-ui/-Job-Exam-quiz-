import React, { useState } from 'react';
import { RotateCw } from 'lucide-react';
import { QuizModuleMeta } from '../data/quizzes';

interface QuizViewerProps {
  activeModule: QuizModuleMeta;
  onSyncStats: () => void;
}

export const QuizViewer: React.FC<QuizViewerProps> = ({ activeModule, onSyncStats }) => {
  const [reloadKey, setReloadKey] = useState(0);

  return (
    <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#f4f6fb] dark:border-slate-800 dark:bg-[#121622]">
      <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-2 dark:border-slate-800 dark:bg-slate-900">
        <div className="min-w-0">
          <div className="text-sm font-semibold text-slate-900 truncate dark:text-slate-100">
            {activeModule.title}
          </div>
          <div className="text-xs text-slate-500 truncate dark:text-slate-400">
            {activeModule.totalQuestions} Questions · {activeModule.source}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setReloadKey((k) => k + 1)}
          aria-label="Reload quiz"
          title="Reload quiz"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white shrink-0"
        >
          <RotateCw className="h-4 w-4" />
        </button>
      </div>

      <div className="relative flex-1 min-h-[70dvh]">
        <iframe
          key={`${activeModule.id}-${reloadKey}`}
          src={activeModule.htmlPath}
          title={activeModule.title}
          onLoad={onSyncStats}
          className="h-full min-h-[70dvh] w-full border-0"
        />
      </div>
    </div>
  );
};
