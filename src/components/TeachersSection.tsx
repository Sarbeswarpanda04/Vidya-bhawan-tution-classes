'use client';

import React from 'react';
import { Award, BookOpen, PlayCircle } from 'lucide-react';
import { TEACHERS, TeacherProfile } from '@/data/teachers';
import { VideoItem } from '@/data/channel';

interface TeachersSectionProps {
  videos: VideoItem[];
  onFilterByTeacher: (teacherId: string) => void;
}

export default function TeachersSection({ videos, onFilterByTeacher }: TeachersSectionProps) {
  const getVideoCount = (teacher: TeacherProfile) =>
    videos.filter((v) => v.teacherId === teacher.id).length;

  return (
    <section id="teachers" className="scroll-mt-24 space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20">
            <Award className="w-3.5 h-3.5" />
            Our 5 Dedicated Educators
          </span>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
            Meet Your Teachers at Vidya Bhavan
          </h2>
          <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400 max-w-2xl">
            Every Class 10 subject is taught step-by-step in Odia &amp; English. Tap any teacher to filter their video classes.
          </p>
        </div>
      </div>

      <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 overflow-x-auto sm:overflow-visible snap-x snap-mandatory no-scrollbar pb-2 sm:pb-0">
        {TEACHERS.map((teacher) => {
          const videoCount = getVideoCount(teacher);

          return (
            <article
              key={teacher.id}
              className="group relative shrink-0 w-[78vw] max-w-[290px] sm:w-auto sm:max-w-none snap-start flex flex-col rounded-2xl bg-white dark:bg-[#181818] border border-neutral-200/80 dark:border-[#272727] overflow-hidden shadow-yt-card dark:shadow-yt-card-dark hover:border-red-500/40 transition-all duration-200"
            >
              {/* Portrait Header */}
              <div
                className={`relative h-48 w-full bg-gradient-to-br ${teacher.accentGradient} flex items-center justify-center overflow-hidden`}
              >
                {teacher.photoUrl ? (
                  <img
                    src={teacher.photoUrl}
                    alt={`${teacher.name} — ${teacher.role}`}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-md border-2 border-white/50 flex items-center justify-center text-2xl font-display font-bold tracking-wider text-white shadow-lg">
                    {teacher.initials}
                  </div>
                )}

                {/* Video count badge */}
                <span className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-black/70 text-white backdrop-blur-sm">
                  {videoCount > 0 ? `${videoCount} YouTube Classes` : 'Core Faculty'}
                </span>
              </div>

              {/* Teacher Details */}
              <div className="flex flex-col flex-1 p-4 gap-3">
                <div>
                  <h3 className="font-display text-lg font-bold text-neutral-900 dark:text-white">
                    {teacher.name}
                  </h3>
                  <p className="text-xs font-medium text-red-600 dark:text-red-400 mt-0.5">
                    {teacher.role}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {teacher.subjects.map((sub) => (
                    <span
                      key={sub}
                      className={`px-2 py-0.5 rounded-md text-[11px] font-semibold border ${teacher.badgeColor}`}
                    >
                      {sub}
                    </span>
                  ))}
                </div>

                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {teacher.bio}
                </p>

                <ul className="space-y-1 text-[11px] text-neutral-700 dark:text-neutral-300 mt-auto pt-2 border-t border-neutral-100 dark:border-[#262626]">
                  {teacher.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onFilterByTeacher(teacher.id)}
                  className="mt-2 w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 hover:bg-red-600 dark:hover:bg-red-500 dark:hover:text-white transition-colors"
                >
                  <PlayCircle className="w-4 h-4" />
                  {videoCount > 0 ? `Watch ${teacher.name}'s Classes` : `View ${teacher.name} Schedule`}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
