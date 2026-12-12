'use client';

import React, { useEffect, useState } from 'react';
import {
  Bookmark,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Play,
  Share2,
  X,
} from 'lucide-react';
import { CHANNEL_INFO, VideoItem } from '@/data/channel';

interface VideoPlayerModalProps {
  video: VideoItem | null;
  relatedVideos: VideoItem[];
  isCompleted: boolean;
  isBookmarked: boolean;
  onClose: () => void;
  onSelectVideo: (video: VideoItem) => void;
  onToggleComplete: (videoId: string) => void;
  onToggleBookmark: (videoId: string) => void;
}

export default function VideoPlayerModal({
  video,
  relatedVideos,
  isCompleted,
  isBookmarked,
  onClose,
  onSelectVideo,
  onToggleComplete,
  onToggleBookmark,
}: VideoPlayerModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!video) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [video, onClose]);

  if (!video) return null;

  const currentIdx = relatedVideos.findIndex((v) => v.id === video.id);
  const prevVideo = currentIdx > 0 ? relatedVideos[currentIdx - 1] : null;
  const nextVideo =
    currentIdx >= 0 && currentIdx < relatedVideos.length - 1 ? relatedVideos[currentIdx + 1] : null;

  const showCopiedFeedback = () => {
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(video.url);
      showCopiedFeedback();
    } catch {
      // Clipboard access can be blocked by browser permissions.
    }
  };

  const handleShare = async () => {
    const shareData: ShareData = {
      title: video.cleanTitle,
      text: `${video.cleanTitle} — ${CHANNEL_INFO.name}`,
      url: video.url,
    };

    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(shareData);
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') {
          return;
        }
      }
    }

    await copyLink();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-2 sm:p-4 lg:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={video.cleanTitle}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl max-h-[94vh] overflow-y-auto rounded-2xl bg-white dark:bg-[#141414] border border-neutral-200 dark:border-[#2a2a2a] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-3 px-4 py-3 bg-white/95 dark:bg-[#141414]/95 backdrop-blur border-b border-neutral-200 dark:border-[#272727]">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src={CHANNEL_INFO.avatarSmallUrl}
              alt={CHANNEL_INFO.name}
              className="w-7 h-7 rounded-full object-cover shrink-0"
            />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-red-600 dark:text-red-400 uppercase tracking-wider">
                {video.subject} • {video.classLevel}
              </p>
              <h2 className="text-sm sm:text-base font-bold text-neutral-900 dark:text-white truncate">
                {video.cleanTitle}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close video player"
            className="p-2 rounded-full bg-neutral-100 dark:bg-[#242424] hover:bg-neutral-200 dark:hover:bg-[#333] text-neutral-700 dark:text-neutral-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 p-4 sm:p-5">
          {/* Player Column */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            <div
              className={`w-full overflow-hidden rounded-xl bg-black shadow-lg ${
                video.isShort ? 'max-w-sm mx-auto aspect-[9/16]' : 'aspect-video'
              }`}
            >
              <iframe
                key={video.id}
                src={`${video.embedUrl}?autoplay=1&rel=0&modestbranding=1`}
                title={video.cleanTitle}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>

            {/* Video Metadata & Controls */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-neutral-900 dark:text-white leading-snug">
                    {video.cleanTitle}
                  </h3>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                    Original YouTube Title: {video.title}
                  </p>
                </div>
              </div>

              {/* Action Bar */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => onToggleComplete(video.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                    isCompleted
                      ? 'bg-emerald-600 text-white'
                      : 'bg-neutral-100 dark:bg-[#242424] text-neutral-800 dark:text-neutral-200 hover:bg-neutral-200 dark:hover:bg-[#323232]'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {isCompleted ? 'Completed' : 'Mark Completed'}
                </button>

                <button
                  type="button"
                  onClick={() => onToggleBookmark(video.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                    isBookmarked
                      ? 'bg-red-600 text-white'
                      : 'bg-neutral-100 dark:bg-[#242424] text-neutral-800 dark:text-neutral-200 hover:bg-neutral-200 dark:hover:bg-[#323232]'
                  }`}
                >
                  <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                  {isBookmarked ? 'Saved to Watchlist' : 'Watch Later'}
                </button>

                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold bg-neutral-100 dark:bg-[#242424] text-neutral-800 dark:text-neutral-200 hover:bg-neutral-200 dark:hover:bg-[#323232] transition-colors"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Share2 className="w-4 h-4" />}
                  {copied ? 'Link Copied' : 'Share'}
                </button>

                <a
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold bg-red-600 hover:bg-red-700 text-white transition-colors ml-auto"
                >
                  Watch on YouTube
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              {/* Description Box */}
              <div className="rounded-xl bg-neutral-100 dark:bg-[#1f1f1f] p-4 text-sm space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                  <span>{video.views}</span>
                  <span>•</span>
                  <span>{video.uploadedText}</span>
                  <span>•</span>
                  <span>Instructor: {video.teacherName}</span>
                  <span>•</span>
                  <span>{video.board}</span>
                </div>
                <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  {video.description}
                </p>
              </div>

              {/* Prev / Next Navigation */}
              <div className="flex items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  disabled={!prevVideo}
                  onClick={() => prevVideo && onSelectVideo(prevVideo)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-neutral-200 dark:border-[#2c2c2c] disabled:opacity-40 hover:bg-neutral-100 dark:hover:bg-[#222] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous Class
                </button>
                <button
                  type="button"
                  disabled={!nextVideo}
                  onClick={() => nextVideo && onSelectVideo(nextVideo)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-neutral-200 dark:border-[#2c2c2c] disabled:opacity-40 hover:bg-neutral-100 dark:hover:bg-[#222] transition-colors"
                >
                  Next Class
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Up Next Playlist Column */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-sm text-neutral-900 dark:text-white">
                Up Next ({relatedVideos.length} classes)
              </h4>
              <span className="text-xs text-neutral-500 dark:text-neutral-400">
                {video.subject}
              </span>
            </div>

            <div className="flex flex-col gap-2 max-h-[460px] overflow-y-auto pr-1">
              {relatedVideos.map((item) => {
                const active = item.id === video.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectVideo(item)}
                    className={`flex gap-2.5 p-2 rounded-xl text-left transition-colors ${
                      active
                        ? 'bg-red-500/10 border border-red-500/40'
                        : 'hover:bg-neutral-100 dark:hover:bg-[#222] border border-transparent'
                    }`}
                  >
                    <div className="relative w-28 aspect-video rounded-lg overflow-hidden bg-neutral-900 shrink-0">
                      <img
                        src={item.fallbackThumbnailUrl}
                        alt={item.cleanTitle}
                        className="w-full h-full object-cover"
                      />
                      {active && (
                        <span className="absolute inset-0 bg-black/50 flex items-center justify-center">
                          <Play className="w-4 h-4 text-white fill-white" />
                        </span>
                      )}
                      <span className="absolute bottom-1 right-1 px-1 py-0.5 rounded text-[10px] font-semibold bg-black/85 text-white">
                        {item.duration}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-xs font-semibold line-clamp-2 ${
                          active ? 'text-red-600 dark:text-red-400' : 'text-neutral-900 dark:text-neutral-100'
                        }`}
                      >
                        {item.cleanTitle}
                      </p>
                      <p className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-1">
                        {item.teacherName} • {item.views}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
