'use client';

import React, { useState } from 'react';
import { Bookmark, CheckCircle2, Clock, ExternalLink, Play } from 'lucide-react';
import { VideoItem } from '@/data/channel';
import { TEACHERS } from '@/data/teachers';

interface VideoCardProps {
  video: VideoItem;
  isCompleted: boolean;
  isBookmarked: boolean;
  onPlay: (video: VideoItem) => void;
  onToggleBookmark: (videoId: string) => void;
  onToggleComplete: (videoId: string) => void;
  onSelectTeacher?: (teacherId: string) => void;
}

const SUBJECT_BADGE_MAP: Record<string, string> = {
  Mathematics: 'bg-red-500/15 text-red-600 dark:text-red-400',
  'Life Science': 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400',
  'Physical Science': 'bg-amber-500/15 text-amber-700 dark:text-amber-400',
  Geography: 'bg-blue-500/15 text-blue-700 dark:text-blue-400',
  History: 'bg-purple-500/15 text-purple-700 dark:text-purple-400',
  'English & Grammar': 'bg-violet-500/15 text-violet-700 dark:text-violet-400',
};

export default function VideoCard({
  video,
  isCompleted,
  isBookmarked,
  onPlay,
  onToggleBookmark,
  onToggleComplete,
  onSelectTeacher,
}: VideoCardProps) {
  const [imgSrc, setImgSrc] = useState(video.thumbnailUrl);
  const teacher = TEACHERS.find((t) => t.id === video.teacherId);

  return (
    <article className="group flex flex-col rounded-2xl bg-white dark:bg-[#181818] border border-neutral-200/80 dark:border-[#272727] overflow-hidden shadow-yt-card dark:shadow-yt-card-dark hover:border-red-500/40 dark:hover:border-red-500/40 transition-all duration-200 hover:-translate-y-0.5">
      {/* Thumbnail */}
      <div className="relative aspect-video w-full bg-neutral-900 overflow-hidden">
        <button
          type="button"
          onClick={() => onPlay(video)}
          className="w-full h-full block text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
          aria-label={`Play ${video.cleanTitle}`}
        >
          <img
            src={imgSrc}
            alt={video.cleanTitle}
            loading="lazy"
            onError={() => {
              if (imgSrc !== video.fallbackThumbnailUrl) {
                setImgSrc(video.fallbackThumbnailUrl);
              }
            }}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

          {/* Center Play Pill */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="flex items-center justify-center w-12 h-12 rounded-full bg-red-600/95 text-white shadow-lg transform scale-90 opacity-90 group-hover:scale-105 group-hover:opacity-100 transition-all">
              <Play className="w-5 h-5 fill-white ml-0.5" />
            </span>
          </div>
        </button>

        {/* Top-left subject pill */}
        <span
          className={`absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold backdrop-blur-md bg-white/90 dark:bg-black/75 ${
            SUBJECT_BADGE_MAP[video.subject] ?? 'text-neutral-700 dark:text-neutral-200'
          }`}
        >
          {video.subject}
        </span>

        {/* Completed badge */}
        {isCompleted && (
          <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-600 text-white shadow">
            <CheckCircle2 className="w-3 h-3" />
            Watched
          </span>
        )}

        {/* Duration badge */}
        <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md text-xs font-semibold bg-black/85 text-white tracking-wide">
          {video.duration}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-3.5 gap-2.5">
        <div className="flex gap-3 items-start">
          {/* Teacher Monogram Avatar */}
          <button
            type="button"
            onClick={() => onSelectTeacher?.(video.teacherId)}
            title={`Filter classes by ${video.teacherName}`}
            className={`shrink-0 w-9 h-9 rounded-full bg-gradient-to-br ${
              teacher?.accentGradient ?? 'from-red-600 to-rose-500'
            } text-white text-xs font-bold flex items-center justify-center shadow-sm hover:scale-105 transition-transform`}
          >
            {teacher?.initials ?? 'VB'}
          </button>

          <div className="min-w-0 flex-1">
            <button
              type="button"
              onClick={() => onPlay(video)}
              className="text-left focus:outline-none"
            >
              <h3 className="font-semibold text-[15px] leading-snug text-neutral-900 dark:text-neutral-100 line-clamp-2 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                {video.cleanTitle}
              </h3>
            </button>

            <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-neutral-600 dark:text-neutral-400">
              <button
                type="button"
                onClick={() => onSelectTeacher?.(video.teacherId)}
                className="font-medium text-neutral-800 dark:text-neutral-300 hover:text-red-600 dark:hover:text-red-400 transition-colors"
              >
                {video.teacherName}
              </button>
              <span>•</span>
              <span>{video.views}</span>
              <span>•</span>
              <span>{video.uploadedText}</span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-auto pt-2.5 border-t border-neutral-100 dark:border-[#262626] flex items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onToggleComplete(video.id)}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-medium transition-colors ${
                isCompleted
                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'
                  : 'bg-neutral-100 dark:bg-[#242424] text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-[#303030]'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {isCompleted ? 'Completed' : 'Mark Done'}
            </button>

            <button
              type="button"
              onClick={() => onToggleBookmark(video.id)}
              aria-label={isBookmarked ? 'Remove from Watch Later' : 'Save to Watch Later'}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-medium transition-colors ${
                isBookmarked
                  ? 'bg-red-500/15 text-red-600 dark:text-red-400'
                  : 'bg-neutral-100 dark:bg-[#242424] text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-[#303030]'
              }`}
            >
              {isBookmarked ? <Bookmark className="w-3.5 h-3.5 fill-current" /> : <Clock className="w-3.5 h-3.5" />}
              {isBookmarked ? 'Saved' : 'Save'}
            </button>
          </div>

          <a
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-neutral-500 dark:text-neutral-400 hover:text-red-600 dark:hover:text-red-400 font-medium"
            title="Open on YouTube"
          >
            YouTube
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </article>
  );
}
