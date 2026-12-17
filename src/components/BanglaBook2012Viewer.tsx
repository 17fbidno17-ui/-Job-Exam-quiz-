import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import {
  BANGLA_BOOK_2012_METADATA,
  BANGLA_BOOK_2012_SANDHI,
  BookBlock,
  BookPage,
} from '../data/banglaBook2012';
import { tryAutoFullscreen } from './QuizViewer';

interface BanglaBook2012ViewerProps {
  onBack: () => void;
  isDarkActive?: boolean;
  onToggleTheme?: () => void;
}

function blockMatchesQuery(block: BookBlock, q: string): boolean {
  if (block.type === 'chapterHeader') {
    return (
      block.chapterLabel.toLowerCase().includes(q) ||
      block.title.toLowerCase().includes(q)
    );
  }
  if (block.type === 'centerHeading') {
    return block.text.toLowerCase().includes(q);
  }
  if (block.type === 'subHeading') {
    return (
      block.text.toLowerCase().includes(q) ||
      Boolean(block.inlineNote && block.inlineNote.toLowerCase().includes(q))
    );
  }
  if (block.type === 'paragraph') {
    return (
      block.text.toLowerCase().includes(q) ||
      Boolean(block.boldPrefix && block.boldPrefix.toLowerCase().includes(q))
    );
  }
  if (block.type === 'pairRows') {
    return block.rows.some(
      (r) => r.left.toLowerCase().includes(q) || r.right.toLowerCase().includes(q)
    );
  }
  if (block.type === 'gridRows') {
    return block.rows.some((row) => row.some((cell) => cell.toLowerCase().includes(q)));
  }
  return (
    block.num.toLowerCase().includes(q) ||
    block.text.toLowerCase().includes(q) ||
    Boolean(block.subItems?.some((s) => s.toLowerCase().includes(q)))
  );
}

const BookBlockRenderer: React.FC<{ block: BookBlock }> = ({ block }) => {
  if (block.type === 'chapterHeader') {
    return (
      <div className="mb-5 text-center">
        <div className="text-lg font-bold tracking-wide text-slate-900 sm:text-xl dark:text-slate-100">
          {block.chapterLabel}
        </div>
        <h2 className="mt-0.5 text-2xl font-bold text-slate-950 sm:text-[28px] dark:text-white">
          {block.title}
        </h2>
      </div>
    );
  }

  if (block.type === 'centerHeading') {
    return (
      <h3 className="mt-5 mb-2.5 text-center text-[17px] font-bold text-slate-950 sm:text-[18px] dark:text-white">
        {block.text}
      </h3>
    );
  }

  if (block.type === 'subHeading') {
    return (
      <h4 className="mt-4 mb-1.5 text-[15.5px] font-bold text-slate-950 sm:text-[16.5px] dark:text-slate-100">
        {block.text}
      </h4>
    );
  }

  if (block.type === 'paragraph') {
    return (
      <p
        className={`mb-2 text-[15px] leading-[1.82] text-slate-900 sm:text-[16px] dark:text-slate-200 ${
          block.indent ? 'pl-5 sm:pl-8' : ''
        }`}
      >
        {block.boldPrefix && (
          <strong className="mr-1.5 font-bold text-slate-950 dark:text-white">
            {block.boldPrefix}
          </strong>
        )}
        {block.text}
      </p>
    );
  }

  if (block.type === 'pairRows') {
    return (
      <div className="my-2.5 space-y-1.5 pl-6 sm:pl-12">
        {block.rows.map((row, idx) => (
          <div
            key={idx}
            className="flex flex-col gap-0.5 text-[15px] leading-[1.75] text-slate-900 sm:flex-row sm:items-baseline sm:gap-6 dark:text-slate-200"
          >
            <div
              className={`shrink-0 font-normal text-slate-950 dark:text-slate-100 ${
                block.wideLeft ? 'sm:w-[15.5rem]' : 'sm:w-[10.5rem]'
              }`}
            >
              {row.left}
            </div>
            <div className="min-w-0 flex-1">{row.right}</div>
          </div>
        ))}
      </div>
    );
  }

  if (block.type === 'gridRows') {
    return (
      <div className="my-2.5 space-y-1.5 pl-5 sm:pl-8">
        {block.rows.map((row, rIdx) => (
          <div
            key={rIdx}
            className="grid grid-cols-1 gap-x-4 gap-y-1 text-[15px] leading-[1.75] text-slate-900 sm:grid-cols-3 dark:text-slate-200"
          >
            {row.map((cell, cIdx) => (
              <div key={cIdx} className="min-w-0">
                {cell}
              </div>
            ))}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="mb-3 text-[15px] leading-[1.82] text-slate-900 sm:text-[16px] dark:text-slate-200">
      <div className="flex items-start gap-2.5">
        <span className="w-6 shrink-0 font-medium text-slate-950 dark:text-slate-100">
          {block.num}
        </span>
        <div className="min-w-0 flex-1">
          <div>{block.text}</div>
          {block.subItems && block.subItems.length > 0 && (
            <div className="mt-1 space-y-1 pl-2 sm:pl-4">
              {block.subItems.map((sub, sIdx) => (
                <div key={sIdx}>{sub}</div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const BanglaBook2012Viewer: React.FC<BanglaBook2012ViewerProps> = ({
  onBack,
  isDarkActive = false,
  onToggleTheme,
}) => {
  const [selectedPage, setSelectedPage] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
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

  useEffect(() => {
    tryAutoFullscreen();
  }, []);

  const handleBack = useCallback(() => {
    onBack();
  }, [onBack]);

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

  const filteredPages: BookPage[] = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const base =
      selectedPage === 'all'
        ? BANGLA_BOOK_2012_SANDHI.pages
        : BANGLA_BOOK_2012_SANDHI.pages.filter((p) => p.pageNumber === selectedPage);

    if (!q) return base;

    return base.filter(
      (page) =>
        page.pageNumber.toLowerCase().includes(q) ||
        page.blocks.some((block) => blockMatchesQuery(block, q))
    );
  }, [searchQuery, selectedPage]);

  return (
    <div
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      onTouchCancel={onTouchEnd}
      className="fixed inset-0 z-50 flex h-dvh w-screen flex-col bg-[#eef0f5] pt-safe pb-safe px-safe dark:bg-[#111318]"
    >
      {/* Top Bar */}
      <header className="flex h-14 shrink-0 items-center justify-between gap-2 border-b border-slate-200/80 bg-white px-2 sm:px-4 dark:border-[#262a34] dark:bg-[#1b1e24]">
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
            {BANGLA_BOOK_2012_METADATA.partTitle}
          </div>
          <div className="text-[11px] text-slate-500 truncate dark:text-slate-400">
            {BANGLA_BOOK_2012_SANDHI.bookTitle} · {BANGLA_BOOK_2012_SANDHI.chapterLabel}:{' '}
            {BANGLA_BOOK_2012_SANDHI.title} ({BANGLA_BOOK_2012_SANDHI.pageRange})
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDarkActive ? 'Switch to light theme' : 'Switch to dark theme'}
              title={isDarkActive ? 'Light mode' : 'Dark mode'}
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl text-slate-600 transition-colors hover:bg-[#f5f6fa] hover:text-[#0099FF] dark:text-slate-300 dark:hover:bg-[#262a34] dark:hover:text-[#38BDF8]"
            >
              {isDarkActive ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          )}
        </div>
      </header>

      {/* Scrollable Book Pages Container */}
      <div className="flex-1 overflow-y-auto px-3 py-4 sm:px-6 sm:py-6">
        <div className="mx-auto max-w-[780px] space-y-5 pb-10">
          {/* Search & Page Filter Toolbar */}
          <div className="space-y-2.5">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="বইয়ের শব্দ বা নিয়ম খুঁজুন (যেমন: আশাতীত, সমীভবন, নিপাতনে, অনুশীলনী)..."
                aria-label="Search Class 9-10 2012 Bangla Grammar Book"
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

            <div
              className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200/80 bg-white p-1.5 dark:border-[#262a34] dark:bg-[#1b1e24]"
              role="tablist"
              aria-label="Book page selector"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedPage === 'all'}
                onClick={() => setSelectedPage('all')}
                className={`min-h-[36px] rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                  selectedPage === 'all'
                    ? 'bg-[#0099FF] text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                সব পৃষ্ঠা (৩৪–৪৪)
              </button>
              {BANGLA_BOOK_2012_SANDHI.pages.map((p) => (
                <button
                  key={p.pageNumber}
                  type="button"
                  role="tab"
                  aria-selected={selectedPage === p.pageNumber}
                  onClick={() => setSelectedPage(p.pageNumber)}
                  className={`min-h-[36px] min-w-[36px] rounded-lg px-2 py-1 text-xs font-semibold tabular-nums transition-colors whitespace-nowrap ${
                    selectedPage === p.pageNumber
                      ? 'bg-[#0099FF] text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {p.pageNumber}
                </button>
              ))}
            </div>
          </div>

          {filteredPages.length === 0 ? (
            <div className="rounded-xl border border-slate-200/80 bg-white px-5 py-8 text-center text-sm text-slate-500 dark:border-[#262a34] dark:bg-[#1b1e24] dark:text-slate-400">
              &ldquo;{searchQuery}&rdquo; অনুযায়ী পাঠ্যবইয়ের এই অধ্যায়ে কোনো অংশ পাওয়া যায়নি।
            </div>
          ) : (
            filteredPages.map((page) => (
              <article
                key={page.pageNumber}
                aria-label={`Page ${page.pageNumber}`}
                className="font-bangla-book rounded-sm border border-slate-300/80 bg-[#fcfbf7] px-5 py-6 text-slate-900 shadow-[0_2px_10px_rgba(15,23,42,0.06)] sm:px-12 sm:py-9 dark:border-[#2c313d] dark:bg-[#191c23] dark:text-slate-100"
              >
                {/* Running Header (Printed exactly like NCTB 2012 textbook pages 35-44) */}
                {!page.omitRunningHeader ? (
                  <div className="mb-5 flex items-center justify-between text-[13px] font-medium text-slate-700 sm:text-[14px] dark:text-slate-300">
                    <span>{page.runningHeaderLeft}</span>
                    <span>{page.runningHeaderRight}</span>
                  </div>
                ) : (
                  <div className="mb-2 flex items-center justify-end text-[11px] text-slate-400 dark:text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <BookOpen className="h-3 w-3" />
                      পৃষ্ঠা {page.pageNumber}
                    </span>
                  </div>
                )}

                {/* Page Body */}
                <div>
                  {page.blocks.map((block, bIdx) => (
                    <BookBlockRenderer key={bIdx} block={block} />
                  ))}
                </div>
              </article>
            ))
          )}
        </div>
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
