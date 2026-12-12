'use client';

import React, { useState } from 'react';
import { CheckCircle2, HelpCircle, PlayCircle, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { PRACTICE_QUIZZES } from '@/data/quizzes';

interface QuizSectionProps {
  onWatchVideoById: (videoId: string) => void;
}

export default function QuizSection({ onWatchVideoById }: QuizSectionProps) {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [activeSubject, setActiveSubject] = useState<string>('All');

  const subjects = ['All', ...Array.from(new Set(PRACTICE_QUIZZES.map((q) => q.subject)))];

  const filteredQuestions =
    activeSubject === 'All'
      ? PRACTICE_QUIZZES
      : PRACTICE_QUIZZES.filter((q) => q.subject === activeSubject);

  const answeredCount = Object.keys(selectedAnswers).length;
  const correctCount = PRACTICE_QUIZZES.filter(
    (q) => selectedAnswers[q.id] === q.correctIndex
  ).length;

  const handleSelect = (questionId: string, optionIdx: number) => {
    if (selectedAnswers[questionId] !== undefined) return;
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  const handleReset = () => {
    setSelectedAnswers({});
  };

  return (
    <section id="quizzes" className="scroll-mt-24 space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
            <HelpCircle className="w-3.5 h-3.5" />
            Community Polls &amp; Chapter Quizzes
          </span>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
            Test Yourself — BSE Odisha Class 10 Practice
          </h2>
          <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
            Includes live questions from our YouTube Community Polls plus chapter-wise revision MCQs.
          </p>
        </div>

        {/* Score Pill */}
        <div className="flex items-center gap-3 self-start md:self-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-[#181818] border border-neutral-200 dark:border-[#272727] shadow-sm">
            <Trophy className="w-4 h-4 text-amber-500" />
            <span className="text-xs sm:text-sm font-semibold text-neutral-900 dark:text-white">
              Score: {correctCount} / {PRACTICE_QUIZZES.length}
            </span>
            <span className="text-xs text-neutral-500">({answeredCount} answered)</span>
          </div>
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-neutral-200/70 dark:bg-[#242424] hover:bg-neutral-300 dark:hover:bg-[#323232] text-neutral-800 dark:text-neutral-200 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Subject Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {subjects.map((sub) => (
          <button
            key={sub}
            type="button"
            onClick={() => setActiveSubject(sub)}
            className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              activeSubject === sub
                ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-900'
                : 'bg-neutral-200/70 dark:bg-[#242424] text-neutral-700 dark:text-neutral-300 hover:bg-neutral-300/80 dark:hover:bg-[#303030]'
            }`}
          >
            {sub}
          </button>
        ))}
      </div>

      {/* Questions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredQuestions.map((q) => {
          const chosen = selectedAnswers[q.id];
          const isAnswered = chosen !== undefined;

          return (
            <article
              key={q.id}
              className="flex flex-col rounded-2xl bg-white dark:bg-[#181818] border border-neutral-200/80 dark:border-[#272727] p-5 shadow-yt-card dark:shadow-yt-card-dark space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-red-500/10 text-red-600 dark:text-red-400">
                  {q.subject}
                </span>
                <span className="text-[11px] font-medium text-neutral-500 dark:text-neutral-400">
                  {q.sourceLabel}
                </span>
              </div>

              <h3 className="text-base font-bold text-neutral-900 dark:text-white leading-snug">
                {q.question}
              </h3>

              <div className="grid grid-cols-1 gap-2">
                {q.options.map((opt, idx) => {
                  const isCorrectOpt = idx === q.correctIndex;
                  const isUserChoice = chosen === idx;

                  let styleClass =
                    'border-neutral-200 dark:border-[#2d2d2d] bg-neutral-50 dark:bg-[#212121] hover:border-red-500/50 text-neutral-800 dark:text-neutral-200';

                  if (isAnswered) {
                    if (isCorrectOpt) {
                      styleClass =
                        'border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 font-semibold';
                    } else if (isUserChoice) {
                      styleClass =
                        'border-red-500 bg-red-500/15 text-red-700 dark:text-red-300';
                    } else {
                      styleClass =
                        'border-neutral-200/60 dark:border-[#272727] bg-neutral-50/50 dark:bg-[#1a1a1a] opacity-60';
                    }
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelect(q.id, idx)}
                      className={`flex items-center justify-between gap-2 w-full px-3.5 py-2.5 rounded-xl border text-left text-sm transition-all ${styleClass}`}
                    >
                      <span>{opt}</span>
                      {isAnswered && isCorrectOpt && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      )}
                      {isAnswered && isUserChoice && !isCorrectOpt && (
                        <XCircle className="w-4 h-4 text-red-500 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div className="mt-auto rounded-xl bg-neutral-100 dark:bg-[#222222] p-3.5 text-xs space-y-2">
                  <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
                    <strong className="text-neutral-900 dark:text-white">Explanation: </strong>
                    {q.explanation}
                  </p>
                  {q.relatedVideoId && (
                    <button
                      type="button"
                      onClick={() => onWatchVideoById(q.relatedVideoId!)}
                      className="inline-flex items-center gap-1.5 text-red-600 dark:text-red-400 font-semibold hover:underline"
                    >
                      <PlayCircle className="w-3.5 h-3.5" />
                      Watch Related Video Lecture
                    </button>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
