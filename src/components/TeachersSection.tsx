'use client';

import React from 'react';
import { Play } from 'lucide-react';
import { TEACHERS } from '@/data/teachers';

interface TeachersSectionProps {
  onFilterByTeacher: (teacherId: string) => void;
}

export default function TeachersSection({ onFilterByTeacher }: TeachersSectionProps) {
  return (
    <section id="teachers" className="scroll-mt-24 space-y-6">
      <h2 className="font-display text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
        Our Teachers
      </h2>

      <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 overflow-x-auto sm:overflow-visible snap-x snap-mandatory no-scrollbar pb-2 sm:pb-0">
        {TEACHERS.map((teacher) => {
          return (
            <article
              key={teacher.id}
              className="group relative shrink-0 w-[68vw] max-w-[240px] sm:w-auto sm:max-w-none snap-start flex flex-col rounded-2xl bg-white dark:bg-[#181818] border border-neutral-200/80 dark:border-[#272727] overflow-hidden shadow-yt-card dark:shadow-yt-card-dark hover:border-red-500/40 transition-all duration-200"
            >
              <div
                className={`relative aspect-[4/5] w-full bg-gradient-to-br ${teacher.accentGradient} flex items-center justify-center overflow-hidden`}
              >
                {teacher.photoUrl ? (
                  <img
                    src={teacher.photoUrl}
                    alt={teacher.name}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-md border-2 border-white/50 flex items-center justify-center text-2xl font-display font-bold tracking-wider text-white shadow-lg">
                    {teacher.initials}
                  </div>
                )}
              </div>

              <div className="p-3 text-center">
                <h3 className="font-display font-bold text-neutral-900 dark:text-white">
                  {teacher.name}
                </h3>
                <button
                  type="button"
                  onClick={() => onFilterByTeacher(teacher.id)}
                  className="mt-2 w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 hover:bg-red-600 dark:hover:bg-red-500 dark:hover:text-white transition-colors"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Watch
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
