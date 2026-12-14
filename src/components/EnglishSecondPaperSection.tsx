import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  ENGLISH_SECOND_PAPER_MODULES,
  QuizId,
  QuizModuleMeta,
  QuizProgressStats,
} from '../data/quizzes';
import { ProgressRing } from './ProgressRing';
import { QuizViewer } from './QuizViewer';

export type EnglishSecondPaperSubView = 'overview' | QuizId;

interface EnglishSecondPaperSectionProps {
  subView: EnglishSecondPaperSubView;
  onChangeSubView: (view: EnglishSecondPaperSubView) => void;
  statsByQuiz: Record<QuizId, QuizProgressStats>;
  onSyncStats: () => void;
}

export const EnglishSecondPaperSection: React.FC<EnglishSecondPaperSectionProps> = ({
  subView,
  onChangeSubView,
  statsByQuiz,
  onSyncStats,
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

  const activeModule =
    subView === 'preposition'
      ? ENGLISH_SECOND_PAPER_MODULES[0]
      : subView === 'sentence'
        ? ENGLISH_SECOND_PAPER_MODULES[1]
        : null;

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-5 sm:px-6 lg:py-8">
      {/* Section Header & Inner Part Switcher */}
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 dark:border-slate-800 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            English 2nd Paper · {totalQuestions} Questions · Offline Ready
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100 [text-wrap:balance]">
            English 2nd Paper
          </h1>
        </div>

        {/* Inner Switcher inside English 2nd Paper */}
        <div
          className="inline-flex w-full items-center gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800 sm:w-auto"
          role="tablist"
          aria-label="English 2nd Paper parts"
        >
          <button
            type="button"
            role="tab"
            aria-selected={subView === 'overview'}
            onClick={() => {
              onSyncStats();
              onChangeSubView('overview');
            }}
            className={`min-h-[40px] flex-1 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap sm:flex-none ${
              subView === 'overview'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            All Parts
          </button>
          {ENGLISH_SECOND_PAPER_MODULES.map((mod) => {
            const active = subView === mod.id;
            return (
              <button
                key={mod.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  onSyncStats();
                  onChangeSubView(mod.id);
                }}
                className={`min-h-[40px] flex-1 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap sm:flex-none ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {mod.shortTitle}
              </button>
            );
          })}
        </div>
      </div>

      {/* Either active HTML Quiz inside English 2nd Paper, or the 2-part Overview */}
      {activeModule ? (
        <div className="mt-5 flex flex-1 flex-col">
          <QuizViewer activeModule={activeModule} onSyncStats={onSyncStats} />
        </div>
      ) : (
        <div className="mt-6 space-y-6">
          {/* Two HTML Quiz Parts inside English 2nd Paper */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {ENGLISH_SECOND_PAPER_MODULES.map((mod: QuizModuleMeta) => {
              const st = statsByQuiz[mod.id];
              const ctaLabel = st.hasActiveBatch
                ? `Continue Batch (${st.activeBatchPos}/${st.activeBatchTotal})`
                : st.answered > 0 && st.remaining > 0
                  ? `Continue (${st.remaining} left)`
                  : st.answered >= mod.totalQuestions
                    ? 'Review & Practice Wrong'
                    : `Open ${mod.shortTitle}`;

              return (
                <article
                  key={mod.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {mod.kicker} · {mod.source}
                        </p>
                        <h2 className="mt-1.5 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-100">
                          {mod.title}
                        </h2>
                      </div>
                      <ProgressRing percent={st.completion} size={52} strokeWidth={5} />
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {mod.subtitle}
                    </p>

                    <div className="mt-6 grid grid-cols-3 gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
                      <div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">Answered</div>
                        <div className="mt-1 text-lg font-bold tabular-nums text-slate-900 dark:text-slate-100">
                          {st.answered}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">Remaining</div>
                        <div className="mt-1 text-lg font-bold tabular-nums text-slate-900 dark:text-slate-100">
                          {st.remaining}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">Accuracy</div>
                        <div className="mt-1 text-lg font-bold tabular-nums text-slate-900 dark:text-slate-100">
                          {st.accuracy}%
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => {
                        onSyncStats();
                        onChangeSubView(mod.id);
                      }}
                      className="inline-flex min-h-[48px] w-full items-center justify-between rounded-xl bg-[#3f5efb] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#324de0] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3f5efb]"
                    >
                      <span className="truncate">{ctaLabel}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Combined Section Summary */}
          <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-4">
              <ProgressRing percent={overallCompletion} size={52} strokeWidth={5} />
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  Combined English 2nd Paper Progress
                </h3>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {totalAnswered} of {totalQuestions} answered · {overallAccuracy}% accuracy
                </p>
              </div>
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Both HTML modules save progress locally on your device.
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
