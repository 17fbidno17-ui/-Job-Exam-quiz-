import React, { useMemo, useState } from 'react';
import { BookOpen, BookText, CheckSquare, Eye, Search, X } from 'lucide-react';
import {
  BANGLA_BEKORON_MODULES,
  QuizId,
  QuizProgressStats,
} from '../data/quizzes';
import {
  BANGLA_BOOK_2012_METADATA,
  BANGLA_BOOK_2012_SANDHI,
} from '../data/banglaBook2012';
import { BanglaBook2012Viewer } from './BanglaBook2012Viewer';
import { McqStudyViewer } from './McqStudyViewer';
import { ProgressRing } from './ProgressRing';
import { QuizViewer } from './QuizViewer';
import { SandhiLectureViewer } from './SandhiLectureViewer';

export type BanglaPart = 'bekoron' | 'sahitto';
export type BanglaSubView =
  | 'overview'
  | 'sandhi-lecture'
  | 'sandhi-study'
  | 'sandhi-quiz'
  | 'book-2012-sandhi';

interface BanglaSectionProps {
  part: BanglaPart;
  onChangePart: (part: BanglaPart) => void;
  subView: BanglaSubView;
  onChangeSubView: (view: BanglaSubView) => void;
  statsByQuiz: Record<QuizId, QuizProgressStats>;
  onSyncStats: () => void;
  isDarkActive?: boolean;
  onToggleTheme?: () => void;
}

export const BanglaSection: React.FC<BanglaSectionProps> = ({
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
  const sandhiMeta = BANGLA_BEKORON_MODULES[0];
  const sandhiStats = statsByQuiz.sandhi;

  const matchesSearch = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      sandhiMeta.title.toLowerCase().includes(q) ||
      sandhiMeta.subtitle.toLowerCase().includes(q) ||
      sandhiMeta.source.toLowerCase().includes(q) ||
      'sandhi স্বরসন্ধি ব্যঞ্জনসন্ধি বিসর্গ'.toLowerCase().includes(q)
    );
  }, [sandhiMeta, searchQuery]);

  const matchesBook2012 = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      BANGLA_BOOK_2012_METADATA.partTitle.toLowerCase().includes(q) ||
      BANGLA_BOOK_2012_METADATA.bengaliBookTitle.toLowerCase().includes(q) ||
      BANGLA_BOOK_2012_METADATA.classAndYear.toLowerCase().includes(q) ||
      BANGLA_BOOK_2012_SANDHI.chapterLabel.toLowerCase().includes(q) ||
      BANGLA_BOOK_2012_SANDHI.title.toLowerCase().includes(q) ||
      'book 2012 class 9-10 bangla bekoron অনুশীলনী sandhi'.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  if (subView === 'sandhi-lecture') {
    return (
      <SandhiLectureViewer
        onBack={() => onChangeSubView('overview')}
        onStartQuiz={() => {
          onSyncStats();
          onChangeSubView('sandhi-quiz');
        }}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'sandhi-study') {
    return (
      <McqStudyViewer
        topic="sandhi"
        title={sandhiMeta.title}
        subtitle={`${sandhiMeta.source} · ${sandhiMeta.totalQuestions} MCQs`}
        onBack={() => onChangeSubView('overview')}
        onStartQuiz={() => {
          onSyncStats();
          onChangeSubView('sandhi-quiz');
        }}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'sandhi-quiz') {
    return (
      <QuizViewer
        activeModule={sandhiMeta}
        onBack={() => onChangeSubView('overview')}
        onSyncStats={onSyncStats}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'book-2012-sandhi') {
    return (
      <BanglaBook2012Viewer
        onBack={() => onChangeSubView('overview')}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  return (
    <section className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 py-4 sm:px-6 lg:py-6">
      {/* QQ Section Header & Bekoron/Sahitto Switcher */}
      <div className="flex flex-col gap-3 pb-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Bangla · বাংলা ব্যাকরণ ({sandhiMeta.totalQuestions} Qs) ও বাংলা সাহিত্য
          </p>
          <h1 className="mt-0.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100 [text-wrap:balance]">
            Bangla
          </h1>
        </div>

        {/* QQ Segmented Sub-Section Switcher */}
        <div
          className="inline-flex w-full items-center gap-1 rounded-xl border border-slate-200/80 bg-white p-1 dark:border-[#262a34] dark:bg-[#1b1e24] sm:w-auto"
          role="tablist"
          aria-label="Bangla sub-sections"
        >
          {(
            [
              { id: 'bekoron', label: 'Bangla Bekoron' },
              { id: 'sahitto', label: 'Bangla Sahitto' },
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

      {part === 'bekoron' ? (
        <div className="space-y-4">
          {/* QQ Search Bar */}
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search সন্ধি, স্বরসন্ধি, ব্যঞ্জনসন্ধি, বিসর্গ..."
              aria-label="Search Bangla Bekoron topics"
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

          {!matchesSearch && !matchesBook2012 ? (
            <div className="rounded-2xl border border-slate-200/80 bg-white px-5 py-8 text-center text-sm text-slate-500 dark:border-[#262a34] dark:bg-[#1b1e24] dark:text-slate-400">
              No Bangla Bekoron topics match &ldquo;{searchQuery}&rdquo;.
            </div>
          ) : (
            <div className="space-y-4">
            {matchesSearch && (
            <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-[#262a34] dark:bg-[#1b1e24]">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0099FF] to-[#12B7F5] text-white">
                  <BookOpen className="h-6 w-6" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                      {sandhiMeta.title}
                    </h2>
                    <span className="text-xs font-semibold tabular-nums text-[#0099FF] shrink-0 dark:text-[#38BDF8]">
                      {sandhiStats.remaining} left
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {sandhiMeta.source} ·{' '}
                    {sandhiStats.answered > 0
                      ? `${sandhiStats.answered}/${sandhiMeta.totalQuestions} done · ${sandhiStats.accuracy}% accuracy`
                      : `${sandhiMeta.totalQuestions} exam MCQs + full lecture notes`}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {sandhiMeta.subtitle}
                  </p>
                </div>

                <div className="hidden sm:flex shrink-0">
                  <ProgressRing percent={sandhiStats.completion} size={48} strokeWidth={4} />
                </div>
              </div>

              {/* 3 Side-by-Side (Pasapasi) Parts inside সন্ধি: Lecture, MCQ Study & Quiz */}
              <div className="mt-4 grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-3 dark:border-[#262a34]">
                <button
                  type="button"
                  onClick={() => onChangeSubView('sandhi-lecture')}
                  className="flex min-h-[56px] items-center gap-3 rounded-xl border border-slate-200/80 bg-[#f5f6fa] px-4 py-3 text-left transition-colors hover:border-[#0099FF] hover:bg-[#eef3fc] dark:border-[#262a34] dark:bg-[#111318] dark:hover:border-[#38BDF8] dark:hover:bg-[#1f2430]"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0099FF]/12 text-[#0099FF] dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]">
                    <BookText className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      Lecture · লেকচার
                    </div>
                    <div className="text-xs text-slate-500 truncate dark:text-slate-400">
                      স্বর, ব্যঞ্জন, বিসর্গ নিয়ম ও গুরুত্ব ১–৩
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onChangeSubView('sandhi-study')}
                  className="flex min-h-[56px] items-center gap-3 rounded-xl border border-slate-200/80 bg-[#f5f6fa] px-4 py-3 text-left transition-colors hover:border-[#0099FF] hover:bg-[#eef3fc] dark:border-[#262a34] dark:bg-[#111318] dark:hover:border-[#38BDF8] dark:hover:bg-[#1f2430]"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0099FF]/12 text-[#0099FF] dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]">
                    <Eye className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      MCQ Study ({sandhiMeta.totalQuestions} Qs)
                    </div>
                    <div className="text-xs text-slate-500 truncate dark:text-slate-400">
                      উত্তর দেখুন বাটনে ক্লিক করে পড়ুন
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onSyncStats();
                    onChangeSubView('sandhi-quiz');
                  }}
                  className="flex min-h-[56px] items-center gap-3 rounded-xl bg-gradient-to-r from-[#0099FF] to-[#12B7F5] px-4 py-3 text-left text-white transition-opacity hover:opacity-95 active:scale-[0.99]"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/20 text-white">
                    <CheckSquare className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold">
                      Quiz · অনুশীলন ({sandhiMeta.totalQuestions} Qs)
                    </div>
                    <div className="text-xs text-white/90 truncate">
                      {sandhiStats.hasActiveBatch
                        ? `Resume batch (${sandhiStats.activeBatchPos}/${sandhiStats.activeBatchTotal})`
                        : 'Eminent Bank, BCS 10th–49th & PSC MCQs'}
                    </div>
                  </div>
                </button>
              </div>
            </div>
            )}

            {matchesBook2012 && (
              <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-[#262a34] dark:bg-[#1b1e24]">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0099FF]/12 text-[#0099FF] dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]">
                    <BookText className="h-6 w-6" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                        {BANGLA_BOOK_2012_METADATA.partTitle}
                      </h2>
                      <span className="text-xs font-semibold tabular-nums text-[#0099FF] shrink-0 dark:text-[#38BDF8]">
                        {BANGLA_BOOK_2012_SANDHI.pageRange}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {BANGLA_BOOK_2012_METADATA.bengaliBookTitle} · {BANGLA_BOOK_2012_METADATA.classAndYear}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      মূল বোর্ড বইয়ের হুবহু পাঠ্যরূপ (হাতের লেখা ছাড়া) — বাংলা ও তৎসম স্বরসন্ধি, ব্যঞ্জনসন্ধি, বিসর্গ সন্ধি ও অনুশীলনী।
                    </p>
                  </div>
                </div>

                <div className="mt-4 border-t border-slate-100 pt-4 dark:border-[#262a34]">
                  <button
                    type="button"
                    onClick={() => onChangeSubView('book-2012-sandhi')}
                    className="flex min-h-[56px] w-full items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-[#f5f6fa] px-4 py-3 text-left transition-colors hover:border-[#0099FF] hover:bg-[#eef3fc] dark:border-[#262a34] dark:bg-[#111318] dark:hover:border-[#38BDF8] dark:hover:bg-[#1f2430]"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0099FF]/12 text-[#0099FF] dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]">
                        <BookOpen className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                          {BANGLA_BOOK_2012_SANDHI.chapterLabel} : {BANGLA_BOOK_2012_SANDHI.title}
                        </div>
                        <div className="text-xs text-slate-500 truncate dark:text-slate-400">
                          {BANGLA_BOOK_2012_SANDHI.bookTitle} ({BANGLA_BOOK_2012_SANDHI.pageRange}) · বইয়ের হুবহু সংস্করণ
                        </div>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-lg bg-[#0099FF] px-3 py-1.5 text-xs font-semibold text-white">
                      Read Book
                    </span>
                  </button>
                </div>
              </div>
            )}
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
                বাংলা সাহিত্য (Bangla Sahitto)
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                প্রাচীন, মধ্য ও আধুনিক যুগের বাংলা সাহিত্য অংশটি লেকচার ও কুইজ আকারে যুক্ত করার জন্য প্রস্তুত।
              </p>
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                পরবর্তীতে সাহিত্যের ছবি বা নোট দিলে এখানে লেকচার ও কুইজ যোগ করা হবে।
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
