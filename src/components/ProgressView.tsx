import React from 'react';
import { BookOpen, CheckCircle2, ChevronRight, Clock } from 'lucide-react';
import {
  ENGLISH_SECOND_PAPER_MODULES,
  QuizId,
  QuizProgressStats,
} from '../data/quizzes';
import { ProgressRing } from './ProgressRing';

interface ProgressViewProps {
  statsByQuiz: Record<QuizId, QuizProgressStats>;
  onJumpToQuiz: (id: QuizId) => void;
}

export const ProgressView: React.FC<ProgressViewProps> = ({
  statsByQuiz,
  onJumpToQuiz,
}) => {
  const totalQuestions = ENGLISH_SECOND_PAPER_MODULES.reduce(
    (sum, mod) => sum + mod.totalQuestions,
    0
  );
  const totalAnswered = ENGLISH_SECOND_PAPER_MODULES.reduce(
    (sum, mod) => sum + statsByQuiz[mod.id].answered,
    0
  );
  const totalCorrect = ENGLISH_SECOND_PAPER_MODULES.reduce(
    (sum, mod) => sum + statsByQuiz[mod.id].correct,
    0
  );
  const overallAccuracy =
    totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;
  const overallCompletion =
    totalQuestions > 0 ? Math.round((totalAnswered / totalQuestions) * 100) : 0;

  const combinedHistory = ENGLISH_SECOND_PAPER_MODULES.flatMap((mod) =>
    statsByQuiz[mod.id].history.map((item) => ({
      ...item,
      moduleTitle: mod.title,
      quizId: mod.id,
    }))
  )
    .slice(-10)
    .reverse();

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-5 sm:px-6 lg:py-8">
      <div className="max-w-2xl">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
          Study Overview · Local Device Sync
        </p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100 [text-wrap:balance]">
          Practice Progress
        </h1>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-[#262a34] dark:bg-[#1b1e24]">
          <ProgressRing percent={overallCompletion} size={56} strokeWidth={5} />
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Overall Completion</div>
            <div className="mt-1 text-xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
              {totalAnswered}/{totalQuestions}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-[#262a34] dark:bg-[#1b1e24]">
          <div className="text-xs text-slate-500 dark:text-slate-400">Correct Answers</div>
          <div className="mt-1 text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
            {totalCorrect}
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {Math.max(0, totalAnswered - totalCorrect)} wrong marked for review
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-[#262a34] dark:bg-[#1b1e24]">
          <div className="text-xs text-slate-500 dark:text-slate-400">Overall Accuracy</div>
          <div className="mt-1 text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
            {overallAccuracy}%
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Across both English 2nd Paper quizzes
          </div>
        </div>
      </div>

      <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200/80 bg-white dark:border-[#262a34] dark:bg-[#1b1e24]">
        <div className="flex items-center justify-between gap-4 border-b border-slate-100 px-5 py-4 dark:border-[#262a34]">
          <div className="flex items-center gap-2.5">
            <Clock className="h-4 w-4 text-[#0099FF] dark:text-[#38BDF8]" />
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Recent Practice Sessions
            </h2>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {combinedHistory.length} recorded
          </span>
        </div>

        {combinedHistory.length === 0 ? (
          <div className="flex flex-col gap-3 px-5 py-5 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between dark:text-slate-400">
            <div className="flex items-center gap-2.5">
              <BookOpen className="h-4 w-4 shrink-0" />
              <span>No completed batches yet. Open a quiz inside English 2nd Paper to begin.</span>
            </div>
            <button
              type="button"
              onClick={() => onJumpToQuiz('preposition')}
              className="inline-flex min-h-[40px] items-center gap-1 text-sm font-semibold text-[#0099FF] hover:underline dark:text-[#38BDF8] self-start sm:self-auto"
            >
              <span>Open Preposition</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <ul className="divide-y divide-slate-100 dark:divide-[#262a34]">
            {combinedHistory.map((item, idx) => {
              const pct = item.total > 0 ? Math.round((item.correct / item.total) * 100) : 0;
              return (
                <li
                  key={`${item.quizId}-${item.date}-${idx}`}
                  className="flex items-center justify-between gap-4 px-5 py-3.5 text-sm"
                >
                  <div className="min-w-0">
                    <div className="font-medium text-slate-900 truncate dark:text-slate-100">
                      {item.moduleTitle}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {item.date}
                      {item.label ? ` · ${item.label}` : ''}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 tabular-nums">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <span className="font-semibold text-slate-900 dark:text-slate-100">
                      {item.correct}/{item.total}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">({pct}%)</span>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
};
