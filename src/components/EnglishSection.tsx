import React, { useMemo, useState } from 'react';
import {
  BookOpenCheck,
  BookText,
  CheckSquare,
  Eye,
  FileText,
  Search,
  X,
} from 'lucide-react';
import {
  ENGLISH_GRAMMAR_MODULES,
  QuizId,
  QuizModuleMeta,
  QuizProgressStats,
} from '../data/quizzes';
import { McqStudyViewer } from './McqStudyViewer';
import { ProgressRing } from './ProgressRing';
import { QuizViewer } from './QuizViewer';

export type EnglishPart = 'grammar' | 'literature';
export type EnglishSubView =
  | 'overview'
  | 'preposition'
  | 'sentence'
  | 'preposition-study'
  | 'sentence-study';

interface EnglishSectionProps {
  part: EnglishPart;
  onChangePart: (part: EnglishPart) => void;
  subView: EnglishSubView;
  onChangeSubView: (view: EnglishSubView) => void;
  statsByQuiz: Record<QuizId, QuizProgressStats>;
  onSyncStats: () => void;
  isDarkActive?: boolean;
  onToggleTheme?: () => void;
}

export const EnglishSection: React.FC<EnglishSectionProps> = ({
  part,
  onChangePart,
  subView,
  onChangeSubView,
  statsByQuiz,
  onSyncStats,
  isDarkActive,
  onToggleTheme,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const totalQuestions = ENGLISH_GRAMMAR_MODULES.reduce(
    (sum, mod) => sum + mod.totalQuestions,
    0
  );

  const filteredModules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return ENGLISH_GRAMMAR_MODULES;
    return ENGLISH_GRAMMAR_MODULES.filter(
      (mod) =>
        mod.title.toLowerCase().includes(q) ||
        mod.subtitle.toLowerCase().includes(q) ||
        mod.source.toLowerCase().includes(q) ||
        mod.kicker.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  if (subView === 'preposition-study') {
    const mod = ENGLISH_GRAMMAR_MODULES[0];
    return (
      <McqStudyViewer
        topic="preposition"
        title={mod.title}
        subtitle={`${mod.source} · ${mod.totalQuestions} MCQs`}
        onBack={() => onChangeSubView('overview')}
        onStartQuiz={() => {
          onSyncStats();
          onChangeSubView('preposition');
        }}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'sentence-study') {
    const mod = ENGLISH_GRAMMAR_MODULES[1];
    return (
      <McqStudyViewer
        topic="sentence"
        title={mod.title}
        subtitle={`${mod.source} · ${mod.totalQuestions} MCQs`}
        onBack={() => onChangeSubView('overview')}
        onStartQuiz={() => {
          onSyncStats();
          onChangeSubView('sentence');
        }}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  const activeModule =
    subView === 'preposition'
      ? ENGLISH_GRAMMAR_MODULES[0]
      : subView === 'sentence'
        ? ENGLISH_GRAMMAR_MODULES[1]
        : null;

  if (activeModule) {
    return (
      <QuizViewer
        activeModule={activeModule}
        onBack={() => onChangeSubView('overview')}
        onSyncStats={onSyncStats}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  return (
    <section className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 py-4 sm:px-6 lg:py-6">
      {/* QQ Section Header & Grammar/Literature Switcher */}
      <div className="flex flex-col gap-3 pb-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            English · Grammar ({totalQuestions} Qs) &amp; Literature
          </p>
          <h1 className="mt-0.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100 [text-wrap:balance]">
            English
          </h1>
        </div>

        {/* QQ Segmented Sub-Section Switcher */}
        <div
          className="inline-flex w-full items-center gap-1 rounded-xl border border-slate-200/80 bg-white p-1 dark:border-[#262a34] dark:bg-[#1b1e24] sm:w-auto"
          role="tablist"
          aria-label="English sub-sections"
        >
          {(
            [
              { id: 'grammar', label: 'English Grammar' },
              { id: 'literature', label: 'English Literature' },
            ] as const
          ).map((tab) => {
            const active = part === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  onSyncStats();
                  onChangePart(tab.id);
                }}
                className={`min-h-[38px] flex-1 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap sm:flex-none ${
                  active
                    ? 'bg-[#0099FF] text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {part === 'grammar' ? (
        <div className="space-y-4">
          {/* QQ Search Bar */}
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Preposition, Sentence Transformation, Eminent, MASTER..."
              aria-label="Search English Grammar quizzes"
              className="min-h-[44px] w-full rounded-xl border border-slate-200/80 bg-white pl-10 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0099FF] focus:outline-none dark:border-[#262a34] dark:bg-[#1b1e24] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#38BDF8]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Topic Cards with Side-by-Side MCQ Study & Quiz */}
          {filteredModules.length === 0 ? (
            <div className="rounded-2xl border border-slate-200/80 bg-white px-5 py-8 text-center text-sm text-slate-500 dark:border-[#262a34] dark:bg-[#1b1e24] dark:text-slate-400">
              No English Grammar topics match &ldquo;{searchQuery}&rdquo;.
            </div>
          ) : (
            <div className="space-y-4">
              {filteredModules.map((mod: QuizModuleMeta) => {
                const st = statsByQuiz[mod.id];
                const Icon = mod.id === 'preposition' ? BookOpenCheck : FileText;
                const iconBg =
                  mod.id === 'preposition'
                    ? 'from-[#0099FF] to-[#12B7F5]'
                    : 'from-[#2563EB] to-[#38BDF8]';
                const statusText = st.hasActiveBatch
                  ? `Batch in progress (${st.activeBatchPos}/${st.activeBatchTotal})`
                  : st.answered > 0
                    ? `${st.answered}/${mod.totalQuestions} done · ${st.accuracy}% accuracy`
                    : `${mod.totalQuestions} questions ready`;
                const studyView: EnglishSubView =
                  mod.id === 'preposition' ? 'preposition-study' : 'sentence-study';
                const quizView: EnglishSubView =
                  mod.id === 'preposition' ? 'preposition' : 'sentence';

                return (
                  <div
                    key={mod.id}
                    className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-[#262a34] dark:bg-[#1b1e24]"
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${iconBg} text-white`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                            {mod.title}
                          </h2>
                          <span className="text-xs font-semibold tabular-nums text-[#0099FF] shrink-0 dark:text-[#38BDF8]">
                            {st.remaining} left
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                          {mod.source} · {statusText}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                          {mod.subtitle}
                        </p>
                      </div>

                      <div className="hidden sm:flex shrink-0">
                        <ProgressRing percent={st.completion} size={48} strokeWidth={4} />
                      </div>
                    </div>

                    {/* Side-by-Side (Pasapasi): MCQ Study & Quiz */}
                    <div className="mt-4 grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2 dark:border-[#262a34]">
                      <button
                        type="button"
                        onClick={() => onChangeSubView(studyView)}
                        className="flex min-h-[56px] items-center gap-3 rounded-xl border border-slate-200/80 bg-[#f5f6fa] px-4 py-3 text-left transition-colors hover:border-[#0099FF] hover:bg-[#eef3fc] dark:border-[#262a34] dark:bg-[#111318] dark:hover:border-[#38BDF8] dark:hover:bg-[#1f2430]"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0099FF]/12 text-[#0099FF] dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]">
                          <Eye className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                            MCQ Study ({mod.totalQuestions} Qs)
                          </div>
                          <div className="text-xs text-slate-500 truncate dark:text-slate-400">
                            Exam tags, most repeated, importance 1–3 &amp; reveal answer
                          </div>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          onSyncStats();
                          onChangeSubView(quizView);
                        }}
                        className="flex min-h-[56px] items-center gap-3 rounded-xl bg-gradient-to-r from-[#0099FF] to-[#12B7F5] px-4 py-3 text-left text-white transition-opacity hover:opacity-95 active:scale-[0.99]"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/20 text-white">
                          <CheckSquare className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-bold">
                            Quiz · Practice ({mod.totalQuestions} Qs)
                          </div>
                          <div className="text-xs text-white/90 truncate">
                            {st.hasActiveBatch
                              ? `Resume batch (${st.activeBatchPos}/${st.activeBatchTotal})`
                              : statusText}
                          </div>
                        </div>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 dark:border-[#262a34] dark:bg-[#1b1e24]">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0099FF] to-[#12B7F5] text-white">
              <BookText className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                English Literature
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                This sub-section is organized for English Literature lectures (periods, authors, literary works) and MCQ quizzes.
              </p>
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                Upload or add literature materials anytime to populate Lecture and Quiz modules here.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
