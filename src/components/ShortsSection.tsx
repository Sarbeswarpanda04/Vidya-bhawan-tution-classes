'use client';

import React from 'react';
import { Flame, Play } from 'lucide-react';
import { VideoItem } from '@/data/channel';

interface ShortsSectionProps {
  shorts: VideoItem[];
  onPlay: (video: VideoItem) => void;
}

export default function ShortsSection({ shorts, onPlay }: ShortsSectionProps) {
  if (shorts.length === 0) return null;

  return (
    <section id="shorts" className="scroll-mt-24 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-red-600 text-white shadow-sm">
            <Flame className="w-4 h-4 fill-white" />
          </span>
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white">
              YouTube Shorts — Rapid Exam Capsules
            </h2>
            <p className="text-xs text-neutral-600 dark:text-neutral-400">
              Under 60-second important board questions from Swapna Sankar Sir
            </p>
          </div>
        </div>
      </div>

      <div className="flex sm:grid sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5 overflow-x-auto sm:overflow-visible snap-x snap-mandatory no-scrollbar pb-2 sm:pb-0">
        {shorts.map((short) => (
          <button
            key={short.id}
            type="button"
            onClick={() => onPlay(short)}
            className="group relative shrink-0 w-44 sm:w-auto snap-start aspect-[9/16] rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-200/80 dark:border-[#272727] shadow-yt-card dark:shadow-yt-card-dark text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
          >
            <img
              src={short.thumbnailUrl}
              alt={short.cleanTitle}
              loading="lazy"
              onError={(e) => {
                const target = e.currentTarget;
                if (target.src !== short.fallbackThumbnailUrl) {
                  target.src = short.fallbackThumbnailUrl;
                }
              }}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />

            <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-red-600 text-white">
              Shorts
            </span>

            <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="w-12 h-12 rounded-full bg-red-600/95 text-white flex items-center justify-center shadow-lg">
                <Play className="w-5 h-5 fill-white ml-0.5" />
              </span>
            </span>

            <div className="absolute bottom-3 inset-x-3 space-y-1">
              <p className="text-xs sm:text-sm font-bold text-white line-clamp-2 leading-snug">
                {short.cleanTitle}
              </p>
              <p className="text-[11px] text-neutral-300">
                {short.teacherName} • {short.views}
              </p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
