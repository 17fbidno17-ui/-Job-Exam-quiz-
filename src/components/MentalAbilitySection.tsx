import React, { useMemo, useState } from 'react';
import {
  Binary,
  CheckSquare,
  Eye,
  Search,
  Users,
  X,
} from 'lucide-react';
import {
  MENTAL_ABILITY_MODULES,
  QuizId,
  QuizProgressStats,
} from '../data/quizzes';
import { McqStudyViewer } from './McqStudyViewer';
import { NativeQuizViewer } from './NativeQuizViewer';
import { ProgressRing } from './ProgressRing';

export type MentalChapterFilter = 'all' | 'coding' | 'blood-relation';
export type MentalSubView =
  | 'overview'
  | 'coding-study'
  | 'coding-quiz'
  | 'blood-study'
  | 'blood-quiz';

interface MentalAbilitySectionProps {
  chapterFilter: MentalChapterFilter;
  onChangeChapterFilter: (filter: MentalChapterFilter) => void;
  subView: MentalSubView;
  onChangeSubView: (view: MentalSubView) => void;
  statsByQuiz: Record<QuizId, QuizProgressStats>;
  onSyncStats: () => void;
  isDarkActive?: boolean;
  onToggleTheme?: () => void;
}

export const MentalAbilitySection: React.FC<MentalAbilitySectionProps> = ({
  chapterFilter,
  onChangeChapterFilter,
  subView,
  onChangeSubView,
  statsByQuiz,
  onSyncStats,
  isDarkActive,
  onToggleTheme,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const codingMeta = MENTAL_ABILITY_MODULES[0];
  const bloodMeta = MENTAL_ABILITY_MODULES[1];

  const codingStats = statsByQuiz['mental-coding'];
  const bloodStats = statsByQuiz['mental-blood'];

  const totalQs = codingMeta.totalQuestions + bloodMeta.totalQuestions;

  const visibleModules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENTAL_ABILITY_MODULES.filter((mod) => {
      if (chapterFilter !== 'all' && mod.subSection !== chapterFilter) {
        return false;
      }
      if (!q) return true;
      const extraKeywords =
        mod.id === 'mental-coding'
          ? 'coding decoding কোডিং ডিকোডিং বর্ণক্রম বাংলা ইংরেজি সিরিয়াল khairul bcs bank'
          : 'blood relation রক্তের সম্পর্ক প্রজন্ম পরিবার বাবা মা ভাই বোন khairul bcs bank';
      return (
        mod.title.toLowerCase().includes(q) ||
        mod.subtitle.toLowerCase().includes(q) ||
        mod.kicker.toLowerCase().includes(q) ||
        mod.source.toLowerCase().includes(q) ||
        extraKeywords.includes(q)
      );
    });
  }, [chapterFilter, searchQuery]);

  if (subView === 'coding-study') {
    return (
      <McqStudyViewer
        topic="mental-coding"
        title={codingMeta.title}
        subtitle={`${codingMeta.source} · ${codingMeta.totalQuestions} MCQs`}
        onBack={() => {
          onSyncStats();
          onChangeSubView('overview');
        }}
        onStartQuiz={() => {
          onSyncStats();
          onChangeSubView('coding-quiz');
        }}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'coding-quiz') {
    return (
      <NativeQuizViewer
        activeModule={codingMeta}
        topic="mental-coding"
        onBack={() => onChangeSubView('overview')}
        onSyncStats={onSyncStats}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'blood-study') {
    return (
      <McqStudyViewer
        topic="mental-blood"
        title={bloodMeta.title}
        subtitle={`${bloodMeta.source} · ${bloodMeta.totalQuestions} MCQs`}
        onBack={() => {
          onSyncStats();
          onChangeSubView('overview');
        }}
        onStartQuiz={() => {
          onSyncStats();
          onChangeSubView('blood-quiz');
        }}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'blood-quiz') {
    return (
      <NativeQuizViewer
        activeModule={bloodMeta}
        topic="mental-blood"
        onBack={() => onChangeSubView('overview')}
        onSyncStats={onSyncStats}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  return (
    <section className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 py-4 sm:px-6 lg:py-6">
      {/* Header & Chapter Filter */}
      <div className="flex flex-col gap-3 pb-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Mental Ability · Coding &amp; Decoding ({codingMeta.totalQuestions} Qs) &amp; Blood Relation ({bloodMeta.totalQuestions} Qs) · {totalQs} Unique Qs
          </p>
          <h1 className="mt-0.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100 [text-wrap:balance]">
            Mental Ability
          </h1>
        </div>

        <div
          className="inline-flex w-full items-center gap-1 rounded-xl border border-slate-200/80 bg-white p-1 dark:border-[#262a34] dark:bg-[#1b1e24] sm:w-auto"
          role="tablist"
          aria-label="Mental Ability chapters"
        >
          {(
            [
              { id: 'all', label: 'All Chapters' },
              { id: 'coding', label: 'Coding & Decoding' },
              { id: 'blood-relation', label: 'Blood Relation' },
            ] as const
          ).map((tab) => {
            const active = chapterFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  onSyncStats();
                  onChangeChapterFilter(tab.id);
                }}
                className={`min-h-[38px] flex-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap sm:flex-none ${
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
            placeholder="Search Coding & Decoding, Blood Relation, রক্তের সম্পর্ক..."
            aria-label="Search Mental Ability chapters"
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

        {/* Separate Chapter Cards */}
        {visibleModules.length === 0 ? (
          <div className="rounded-2xl border border-slate-200/80 bg-white px-5 py-8 text-center text-sm text-slate-500 dark:border-[#262a34] dark:bg-[#1b1e24] dark:text-slate-400">
            No Mental Ability chapters match &ldquo;{searchQuery}&rdquo;.
          </div>
        ) : (
          visibleModules.map((mod) => {
            const isCoding = mod.id === 'mental-coding';
            const stats = isCoding ? codingStats : bloodStats;
            const studyView: MentalSubView = isCoding ? 'coding-study' : 'blood-study';
            const quizView: MentalSubView = isCoding ? 'coding-quiz' : 'blood-quiz';

            return (
              <div
                key={mod.id}
                className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-[#262a34] dark:bg-[#1b1e24]"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0099FF] to-[#12B7F5] text-white">
                    {isCoding ? (
                      <Binary className="h-6 w-6" />
                    ) : (
                      <Users className="h-6 w-6" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          {mod.kicker}
                        </div>
                        <h2 className="mt-0.5 text-base font-bold text-slate-900 dark:text-slate-100">
                          {mod.title}
                        </h2>
                      </div>
                      <span className="text-xs font-semibold tabular-nums text-[#0099FF] shrink-0 dark:text-[#38BDF8]">
                        {stats.remaining} left
                      </span>
                    </div>

                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {mod.source} ·{' '}
                      {stats.answered > 0
                        ? `${stats.answered}/${mod.totalQuestions} done · ${stats.accuracy}% accuracy`
                        : `${mod.totalQuestions} MCQs`}
                      {stats.hardCount > 0 ? ` · ${stats.hardCount} hard` : ''}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {mod.subtitle}
                    </p>
                  </div>

                  <div className="hidden sm:flex shrink-0">
                    <ProgressRing percent={stats.completion} size={48} strokeWidth={4} />
                  </div>
                </div>

                {/* 2 Separate Actions: MCQ Study & MCQ Quiz */}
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
                        উত্তর দেখুন, কঠিন মার্ক করুন ও ব্যাখ্যা পড়ুন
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
                        MCQ Quiz ({mod.totalQuestions} Qs)
                      </div>
                      <div className="text-xs text-white/90 truncate">
                        {stats.hasActiveBatch
                          ? `Resume batch (${stats.activeBatchPos}/${stats.activeBatchTotal})`
                          : isCoding
                            ? 'ব্যাচ ভিত্তিক কুইজ ও কঠিন প্রশ্ন অনুশীলন'
                            : 'রক্তের সম্পর্কের কুইজ ও ভুল/কঠিন রিভিউ'}
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
};
