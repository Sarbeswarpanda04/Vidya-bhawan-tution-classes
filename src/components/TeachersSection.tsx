'use client';

import React, { useEffect, useState } from 'react';
import { Award, BookOpen, Camera, PlayCircle, RotateCcw, Sparkles } from 'lucide-react';
import { TEACHERS, TeacherProfile } from '@/data/teachers';
import { VideoItem } from '@/data/channel';

interface TeachersSectionProps {
  videos: VideoItem[];
  onFilterByTeacher: (teacherId: string) => void;
}

const PHOTO_STORAGE_KEY = 'vb_teacher_photos_v1';

export default function TeachersSection({ videos, onFilterByTeacher }: TeachersSectionProps) {
  const [customPhotos, setCustomPhotos] = useState<Record<string, string>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem(PHOTO_STORAGE_KEY);
      if (saved) {
        setCustomPhotos(JSON.parse(saved));
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handlePhotoUpload = (teacherId: string, file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      const updated = { ...customPhotos, [teacherId]: reader.result };
      setCustomPhotos(updated);
      try {
        localStorage.setItem(PHOTO_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore quota exceeded
      }
    };
    reader.readAsDataURL(file);
  };

  const handleResetPhoto = (teacherId: string) => {
    const updated = { ...customPhotos };
    delete updated[teacherId];
    setCustomPhotos(updated);
    try {
      localStorage.setItem(PHOTO_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore
    }
  };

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
          const activePhoto = customPhotos[teacher.id] || teacher.photoUrl;
          const videoCount = getVideoCount(teacher);

          return (
            <article
              key={teacher.id}
              className="group relative shrink-0 w-[78vw] max-w-[290px] sm:w-auto sm:max-w-none snap-start flex flex-col rounded-2xl bg-white dark:bg-[#181818] border border-neutral-200/80 dark:border-[#272727] overflow-hidden shadow-yt-card dark:shadow-yt-card-dark hover:border-red-500/40 transition-all duration-200"
            >
              {/* Portrait Header / Ready Image Slot */}
              <div
                className={`relative h-48 w-full bg-gradient-to-br ${teacher.accentGradient} flex items-center justify-center overflow-hidden`}
              >
                {activePhoto ? (
                  <img
                    src={activePhoto}
                    alt={`${teacher.name} — ${teacher.role}`}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-white text-center px-4">
                    <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-md border-2 border-white/50 flex items-center justify-center text-2xl font-display font-bold tracking-wider shadow-lg">
                      {teacher.initials}
                    </div>
                    <span className="mt-2.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-black/25 backdrop-blur-sm text-white/95">
                      <Sparkles className="w-3 h-3" />
                      Photo Slot Ready
                    </span>
                  </div>
                )}

                {/* Upload / Reset preview photo button */}
                <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
                  {customPhotos[teacher.id] && (
                    <button
                      type="button"
                      onClick={() => handleResetPhoto(teacher.id)}
                      title="Reset preview photo"
                      className="p-1.5 rounded-full bg-black/60 hover:bg-black/80 text-white backdrop-blur transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <label
                    title={`Preview photo for ${teacher.name}`}
                    className="cursor-pointer p-1.5 rounded-full bg-black/60 hover:bg-black/80 text-white backdrop-blur transition-colors"
                  >
                    <Camera className="w-3.5 h-3.5" />
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handlePhotoUpload(teacher.id, e.target.files?.[0])}
                    />
                  </label>
                </div>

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
