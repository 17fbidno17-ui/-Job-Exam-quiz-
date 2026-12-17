import React, { useMemo, useState } from 'react';
import {
  BookText,
  Calculator,
  CheckSquare,
  Eye,
  Landmark,
  Search,
  X,
} from 'lucide-react';
import {
  BANK_MATH_MODULES,
  MATH_MODULES,
  QuizId,
  QuizProgressStats,
} from '../data/quizzes';
import { MathLectureViewer } from './MathLectureViewer';
import { McqStudyViewer } from './McqStudyViewer';
import { NativeQuizViewer } from './NativeQuizViewer';
import { ProgressRing } from './ProgressRing';

export type MathPart = 'math' | 'bank-math';
export type MathSubView =
  | 'overview'
  | 'math-lecture'
  | 'math-study'
  | 'math-quiz'
  | 'bank-lecture'
  | 'bank-study'
  | 'bank-quiz';

interface MathSectionProps {
  part: MathPart;
  onChangePart: (part: MathPart) => void;
  subView: MathSubView;
  onChangeSubView: (view: MathSubView) => void;
  statsByQuiz: Record<QuizId, QuizProgressStats>;
  onSyncStats: () => void;
  isDarkActive?: boolean;
  onToggleTheme?: () => void;
}

export const MathSection: React.FC<MathSectionProps> = ({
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

  const mathMeta = MATH_MODULES[0];
  const mathStats = statsByQuiz['math-exponent'];

  const bankMeta = BANK_MATH_MODULES[0];
  const bankStats = statsByQuiz['bank-math-exponent'];

  const activeMeta = part === 'math' ? mathMeta : bankMeta;
  const activeStats = part === 'math' ? mathStats : bankStats;

  const matchesSearch = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    const keywords =
      part === 'math'
        ? 'exponent সূচক পাওয়ার ভিত্তি বর্গমূল khairul bcs'
        : 'exponent bank math working tools bcs ibps bibm iba fbs eminent';
    return (
      activeMeta.title.toLowerCase().includes(q) ||
      activeMeta.subtitle.toLowerCase().includes(q) ||
      activeMeta.source.toLowerCase().includes(q) ||
      keywords.includes(q)
    );
  }, [activeMeta, part, searchQuery]);

  if (subView === 'math-lecture') {
    return (
      <MathLectureViewer
        variant="math"
        onBack={() => onChangeSubView('overview')}
        onStartQuiz={() => {
          onSyncStats();
          onChangeSubView('math-quiz');
        }}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'math-study') {
    return (
      <McqStudyViewer
        topic="math-exponent"
        title={mathMeta.title}
        subtitle={`${mathMeta.source} · ${mathMeta.totalQuestions} MCQs`}
        onBack={() => onChangeSubView('overview')}
        onStartQuiz={() => {
          onSyncStats();
          onChangeSubView('math-quiz');
        }}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'math-quiz') {
    return (
      <NativeQuizViewer
        activeModule={mathMeta}
        topic="math-exponent"
        onBack={() => onChangeSubView('overview')}
        onSyncStats={onSyncStats}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'bank-lecture') {
    return (
      <MathLectureViewer
        variant="bank-math"
        onBack={() => onChangeSubView('overview')}
        onStartQuiz={() => {
          onSyncStats();
          onChangeSubView('bank-quiz');
        }}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'bank-study') {
    return (
      <McqStudyViewer
        topic="bank-math-exponent"
        title={bankMeta.title}
        subtitle={`${bankMeta.source} · ${bankMeta.totalQuestions} MCQs`}
        onBack={() => onChangeSubView('overview')}
        onStartQuiz={() => {
          onSyncStats();
          onChangeSubView('bank-quiz');
        }}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'bank-quiz') {
    return (
      <NativeQuizViewer
        activeModule={bankMeta}
        topic="bank-math-exponent"
        onBack={() => onChangeSubView('overview')}
        onSyncStats={onSyncStats}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  const isMathPart = part === 'math';
  const totalMathBank = mathMeta.totalQuestions + bankMeta.totalQuestions;

  return (
    <section className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 py-4 sm:px-6 lg:py-6">
      {/* Header & Math / Bank Math Switcher */}
      <div className="flex flex-col gap-3 pb-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Math · Math ({mathMeta.totalQuestions} Qs) &amp; Bank Math ({bankMeta.totalQuestions} Qs) · {totalMathBank} Unique Qs
          </p>
          <h1 className="mt-0.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100 [text-wrap:balance]">
            Math
          </h1>
        </div>

        <div
          className="inline-flex w-full items-center gap-1 rounded-xl border border-slate-200/80 bg-white p-1 dark:border-[#262a34] dark:bg-[#1b1e24] sm:w-auto"
          role="tablist"
          aria-label="Math sub-sections"
        >
          {(
            [
              { id: 'math', label: 'Math' },
              { id: 'bank-math', label: 'Bank Math' },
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

      <div className="space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              isMathPart
                ? 'Search সূচক (Exponent), সূত্র, খাইরুলস বেসিক ম্যাথ, বিসিএস...'
                : 'Search Exponent, Bank Math, Eminent 7 in 1, BIBM, IBA...'
            }
            aria-label="Search Math topics"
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

        {!matchesSearch ? (
          <div className="rounded-2xl border border-slate-200/80 bg-white px-5 py-8 text-center text-sm text-slate-500 dark:border-[#262a34] dark:bg-[#1b1e24] dark:text-slate-400">
            No {isMathPart ? 'Math' : 'Bank Math'} topics match &ldquo;{searchQuery}&rdquo;.
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-[#262a34] dark:bg-[#1b1e24]">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0099FF] to-[#12B7F5] text-white">
                {isMathPart ? (
                  <Calculator className="h-6 w-6" />
                ) : (
                  <Landmark className="h-6 w-6" />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                    {activeMeta.title}
                  </h2>
                  <span className="text-xs font-semibold tabular-nums text-[#0099FF] shrink-0 dark:text-[#38BDF8]">
                    {activeStats.remaining} left
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {activeMeta.source} ·{' '}
                  {activeStats.answered > 0
                    ? `${activeStats.answered}/${activeMeta.totalQuestions} done · ${activeStats.accuracy}% accuracy`
                    : `${activeMeta.totalQuestions} unique MCQs + full lecture notes`}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {activeMeta.subtitle}
                </p>
              </div>

              <div className="hidden sm:flex shrink-0">
                <ProgressRing percent={activeStats.completion} size={48} strokeWidth={4} />
              </div>
            </div>

            {/* 3 Side-by-Side Parts: Lecture, MCQ Practice & Quiz */}
            <div className="mt-4 grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-3 dark:border-[#262a34]">
              <button
                type="button"
                onClick={() =>
                  onChangeSubView(isMathPart ? 'math-lecture' : 'bank-lecture')
                }
                className="flex min-h-[56px] items-center gap-3 rounded-xl border border-slate-200/80 bg-[#f5f6fa] px-4 py-3 text-left transition-colors hover:border-[#0099FF] hover:bg-[#eef3fc] dark:border-[#262a34] dark:bg-[#111318] dark:hover:border-[#38BDF8] dark:hover:bg-[#1f2430]"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0099FF]/12 text-[#0099FF] dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]">
                  <BookText className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {isMathPart ? 'Lecture · লেকচার' : 'Lecture · Working Tools'}
                  </div>
                  <div className="text-xs text-slate-500 truncate dark:text-slate-400">
                    {isMathPart
                      ? '১৫টি সূত্র, পাওয়ার চার্ট ও সমাধান কৌশল'
                      : 'Index laws, K-method, IBA & BIBM patterns'}
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() =>
                  onChangeSubView(isMathPart ? 'math-study' : 'bank-study')
                }
                className="flex min-h-[56px] items-center gap-3 rounded-xl border border-slate-200/80 bg-[#f5f6fa] px-4 py-3 text-left transition-colors hover:border-[#0099FF] hover:bg-[#eef3fc] dark:border-[#262a34] dark:bg-[#111318] dark:hover:border-[#38BDF8] dark:hover:bg-[#1f2430]"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0099FF]/12 text-[#0099FF] dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]">
                  <Eye className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    MCQ Practice ({activeMeta.totalQuestions} Qs)
                  </div>
                  <div className="text-xs text-slate-500 truncate dark:text-slate-400">
                    {isMathPart
                      ? 'উত্তর দেখুন ও ধাপে ধাপে সমাধান পড়ুন'
                      : 'Reveal answers & step-by-step solutions'}
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  onSyncStats();
                  onChangeSubView(isMathPart ? 'math-quiz' : 'bank-quiz');
                }}
                className="flex min-h-[56px] items-center gap-3 rounded-xl bg-gradient-to-r from-[#0099FF] to-[#12B7F5] px-4 py-3 text-left text-white transition-opacity hover:opacity-95 active:scale-[0.99]"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/20 text-white">
                  <CheckSquare className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold">
                    {isMathPart
                      ? `Quiz · অনুশীলন (${activeMeta.totalQuestions} Qs)`
                      : `Quiz · Test Mode (${activeMeta.totalQuestions} Qs)`}
                  </div>
                  <div className="text-xs text-white/90 truncate">
                    {activeStats.hasActiveBatch
                      ? `Resume batch (${activeStats.activeBatchPos}/${activeStats.activeBatchTotal})`
                      : isMathPart
                      ? "Khairul's Basic Math & BCS MCQs"
                      : 'Eminent Bank, Arts, FBS, BIBM & IBA MCQs'}
                  </div>
                </div>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
