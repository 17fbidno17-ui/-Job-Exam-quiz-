import React, { useState } from 'react';
import { BookText, Calculator, CheckSquare } from 'lucide-react';

type MathPart = 'arithmetic' | 'geometry';

export const MathSection: React.FC = () => {
  const [part, setPart] = useState<MathPart>('arithmetic');

  return (
    <section className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 py-4 sm:px-6 lg:py-6">
      <div className="flex flex-col gap-3 pb-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Math · Lecture &amp; Practice Quizzes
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
              { id: 'arithmetic', label: 'Arithmetic & Algebra' },
              { id: 'geometry', label: 'Geometry' },
            ] as const
          ).map((tab) => {
            const active = part === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setPart(tab.id)}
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

      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 dark:border-[#262a34] dark:bg-[#1b1e24]">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0099FF] to-[#12B7F5] text-white">
            <Calculator className="h-6 w-6" />
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              {part === 'arithmetic' ? 'Arithmetic & Algebra' : 'Geometry & Mensuration'}
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {part === 'arithmetic'
                ? 'Ready for formula lectures and timed problem-solving quizzes on percentage, profit-loss, ratio, and equations.'
                : 'Ready for theorem summaries, angle/circle properties lectures, and bank/BCS geometry quizzes.'}
            </p>
            <div className="mt-4 grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2 dark:border-[#262a34]">
              <div className="flex items-center gap-3 rounded-xl bg-[#f5f6fa] px-4 py-3 text-xs text-slate-500 dark:bg-[#111318] dark:text-slate-400">
                <BookText className="h-4 w-4 shrink-0 text-[#0099FF] dark:text-[#38BDF8]" />
                <span>Lecture · Ready for math notes &amp; shortcuts</span>
              </div>
              <div className="flex items-center gap-3 rounded-xl bg-[#f5f6fa] px-4 py-3 text-xs text-slate-500 dark:bg-[#111318] dark:text-slate-400">
                <CheckSquare className="h-4 w-4 shrink-0 text-[#0099FF] dark:text-[#38BDF8]" />
                <span>Quiz · Ready for Math MCQs</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
