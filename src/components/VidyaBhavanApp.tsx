'use client';

import React, { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import {
  Bell,
  Bookmark,
  BookOpen,
  Calendar,
  ExternalLink,
  Flame,
  GraduationCap,
  HelpCircle,
  Home,
  Layers,
  Menu,
  Moon,
  Play,
  RefreshCw,
  Search,
  Sparkles,
  Sun,
  Users,
  Video,
  X,
  Youtube,
} from 'lucide-react';
import {
  CHANNEL_INFO,
  ChannelInfo,
  INITIAL_VIDEOS,
  SUBJECT_PLAYLISTS,
  SubjectCategory,
  VideoItem,
} from '@/data/channel';
import { TEACHERS } from '@/data/teachers';
import VideoCard from './VideoCard';
import VideoPlayerModal from './VideoPlayerModal';
import TeachersSection from './TeachersSection';
import ShortsSection from './ShortsSection';
import QuizSection from './QuizSection';
import ScheduleAndInquiry from './ScheduleAndInquiry';

const COMPLETED_STORAGE_KEY = 'vb_completed_videos_v1';
const BOOKMARK_STORAGE_KEY = 'vb_bookmarked_videos_v1';
const THEME_STORAGE_KEY = 'vb_theme_v1';

const SUBJECT_CHIPS: SubjectCategory[] = [
  'All',
  'Mathematics',
  'Life Science',
  'Physical Science',
  'Geography',
  'History',
  'English & Grammar',
];

function ChannelAvatar({
  src,
  name,
  className,
}: {
  src: string;
  name: string;
  className: string;
}) {
  const [imageFailed, setImageFailed] = useState(false);
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('');

  return (
    <div
      role="img"
      aria-label={name}
      className={`flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-red-600 to-amber-500 font-display font-bold text-white ${className}`}
    >
      {imageFailed ? (
        <span>{initials}</span>
      ) : (
        <img
          src={src}
          alt=""
          className="h-full w-full object-cover"
          onError={() => setImageFailed(true)}
        />
      )}
    </div>
  );
}

function TeacherQuickAvatar({ teacher }: { teacher: (typeof TEACHERS)[number] }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <span
      className={`flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br ${teacher.accentGradient} text-[10px] font-bold text-white`}
    >
      {teacher.photoUrl && !imageFailed ? (
        <img
          src={teacher.photoUrl}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top"
          onError={() => setImageFailed(true)}
        />
      ) : (
        teacher.initials
      )}
    </span>
  );
}

const exactCountFormatter = new Intl.NumberFormat('en');
const compactCountFormatter = new Intl.NumberFormat('en', {
  notation: 'compact',
  maximumFractionDigits: 1,
});

function AnimatedStat({ label, value }: { label: string; value: string }) {
  const normalizedValue = value.replace(/,/g, '').trim();
  const target = Number(normalizedValue);
  const canAnimate = normalizedValue !== '' && Number.isFinite(target);
  const [count, setCount] = useState(0);
  const currentCount = useRef(0);

  useEffect(() => {
    if (!canAnimate) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      currentCount.current = target;
      setCount(target);
      return;
    }

    const startCount = currentCount.current;
    const startTime = performance.now();
    const duration = 1200;
    let frameId = 0;

    const animate = (time: number) => {
      const progress = Math.min((time - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const nextCount = Math.round(startCount + (target - startCount) * easedProgress);
      currentCount.current = nextCount;
      setCount(nextCount);

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      }
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [canAnimate, target]);

  if (!canAnimate) {
    return (
      <p className="mt-1 truncate text-xl sm:text-2xl lg:text-3xl font-extrabold text-white">
        {value}
      </p>
    );
  }

  return (
    <p
      aria-label={`${label}: ${value}`}
      title={value}
      className="mt-1 truncate text-xl sm:text-2xl lg:text-3xl font-extrabold tabular-nums text-white"
    >
      <span aria-hidden="true" className="sm:hidden">
        {compactCountFormatter.format(count)}
      </span>
      <span aria-hidden="true" className="hidden sm:inline">
        {exactCountFormatter.format(count)}
      </span>
    </p>
  );
}

export default function VidyaBhavanApp() {
  const [channel, setChannel] = useState<ChannelInfo>(CHANNEL_INFO);
  const [videos, setVideos] = useState<VideoItem[]>(INITIAL_VIDEOS);
  const [syncSource, setSyncSource] = useState<string>('verified-channel-catalog');
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [lastSyncedAt, setLastSyncedAt] = useState<string>('');
  const [syncWarning, setSyncWarning] = useState<string>('');

  // UI & Navigation state
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [watchlistOpen, setWatchlistOpen] = useState<boolean>(false);

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState<string>('');
  const deferredSearchQuery = useDeferredValue(searchQuery);
  const [selectedSubject, setSelectedSubject] = useState<SubjectCategory>('All');
  const [selectedTeacher, setSelectedTeacher] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'latest' | 'views' | 'saved'>('latest');

  // Player & Progress
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);

  // Initialize theme + progress from localStorage + sync YouTube RSS
  useEffect(() => {
    const controller = new AbortController();

    try {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      const isDark = savedTheme ? savedTheme === 'dark' : true;
      setDarkMode(isDark);
      document.documentElement.classList.toggle('dark', isDark);

      const savedCompleted = localStorage.getItem(COMPLETED_STORAGE_KEY);
      if (savedCompleted) setCompletedIds(JSON.parse(savedCompleted));

      const savedBookmarks = localStorage.getItem(BOOKMARK_STORAGE_KEY);
      if (savedBookmarks) setBookmarkedIds(JSON.parse(savedBookmarks));
    } catch {
      // Ignore storage failures
    }

    void handleSyncChannel(controller.signal);
    const refreshTimer = window.setInterval(
      () => void handleSyncChannel(controller.signal),
      5 * 60 * 1000
    );

    return () => {
      window.clearInterval(refreshTimer);
      controller.abort();
    };
  }, []);

  const toggleTheme = () => {
    const next = !darkMode;
    setDarkMode(next);
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next ? 'dark' : 'light');
    } catch {
      // Ignore
    }
  };

  const handleSyncChannel = async (signal?: AbortSignal) => {
    setIsSyncing(true);
    try {
      const res = await fetch('/api/youtube', { signal });
      if (!res.ok) {
        throw new Error(`YouTube sync returned ${res.status}`);
      }

      const data = await res.json();
      if (data.channel) setChannel(data.channel);
      if (Array.isArray(data.videos)) setVideos(data.videos);
      setSyncSource(data.source ?? 'verified-channel-catalog');
      setSyncWarning(data.warning ?? '');
      setLastSyncedAt(
        new Date(data.syncedAt ?? Date.now()).toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        })
      );
    } catch {
      if (!signal?.aborted) {
        setSyncWarning('YouTube sync failed; showing the last loaded videos.');
      }
    } finally {
      setIsSyncing(false);
    }
  };

  const toggleComplete = (videoId: string) => {
    setCompletedIds((prev) => {
      const next = prev.includes(videoId)
        ? prev.filter((id) => id !== videoId)
        : [...prev, videoId];
      try {
        localStorage.setItem(COMPLETED_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  };

  const toggleBookmark = (videoId: string) => {
    setBookmarkedIds((prev) => {
      const next = prev.includes(videoId)
        ? prev.filter((id) => id !== videoId)
        : [...prev, videoId];
      try {
        localStorage.setItem(BOOKMARK_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  };

  const regularVideos = useMemo(() => videos.filter((v) => !v.isShort), [videos]);
  const shorts = useMemo(() => videos.filter((v) => v.isShort), [videos]);
  const latestVideo = regularVideos[0] ?? videos[0];
  const videoSearchIndex = useMemo(
    () =>
      new Map(
        videos.map((video) => [
          video.id,
          `${video.cleanTitle} ${video.title} ${video.subject} ${video.teacherName} ${video.chapter} ${video.description}`
            .toLowerCase(),
        ])
      ),
    [videos]
  );

  const filteredVideos = useMemo(() => {
    const searchTerms = deferredSearchQuery
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);
    let list = videos.filter((v) => {
      if (selectedSubject !== 'All' && v.subject !== selectedSubject) return false;
      if (selectedTeacher !== 'all' && v.teacherId !== selectedTeacher) return false;
      if (sortBy === 'saved' && !bookmarkedIds.includes(v.id)) return false;

      if (searchTerms.length > 0) {
        const haystack = videoSearchIndex.get(v.id) ?? '';
        if (!searchTerms.every((term) => haystack.includes(term))) return false;
      }
      return true;
    });

    if (sortBy === 'views') {
      list = [...list].sort((a, b) => b.viewCountNumeric - a.viewCountNumeric);
    } else {
      list = [...list].sort(
        (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      );
    }

    return list;
  }, [
    videos,
    selectedSubject,
    selectedTeacher,
    sortBy,
    deferredSearchQuery,
    bookmarkedIds,
    videoSearchIndex,
  ]);

  const relatedForModal = useMemo(() => {
    if (!activeVideo) return [];
    const sameSubject = videos.filter((v) => v.subject === activeVideo.subject);
    const others = videos.filter((v) => v.subject !== activeVideo.subject);
    return [...sameSubject, ...others];
  }, [activeVideo, videos]);

  const handleSelectTeacherFilter = (teacherId: string) => {
    setSelectedTeacher(teacherId);
    setSelectedSubject('All');
    const el = document.getElementById('videos');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePlayTrack = (subject: SubjectCategory, firstVideoId: string) => {
    setSelectedSubject(subject);
    const target = videos.find((v) => v.id === firstVideoId);
    if (target) setActiveVideo(target);
  };

  const handleWatchVideoById = (videoId: string) => {
    const target = videos.find((v) => v.id === videoId);
    if (target) setActiveVideo(target);
  };

  const totalCompletionPercent = Math.round(
    (completedIds.length / Math.max(videos.length, 1)) * 100
  );

  const navLinks = [
    { label: 'Home', href: '#home', icon: Home },
    { label: 'Video Classes', href: '#videos', icon: Video },
    { label: 'Playlists', href: '#playlists', icon: Layers },
    { label: 'Shorts', href: '#shorts', icon: Flame },
    { label: '5 Teachers', href: '#teachers', icon: Users },
    { label: 'Quizzes', href: '#quizzes', icon: HelpCircle },
    { label: 'Schedule & Join', href: '#admission', icon: Calendar },
  ];

  const syncSourceLabel =
    syncSource === 'youtube-data-api-v3'
      ? 'YouTube Data API v3'
      : syncSource === 'youtube-rss-live'
      ? 'Live YouTube RSS'
      : 'Channel Catalog';

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F9F9] dark:bg-[#0F0F0F] text-[#0F0F0F] dark:text-[#F1F1F1]">
      {/* YouTube-Style Sticky Header */}
      <header className="sticky top-0 z-40 px-3 sm:px-5 py-2.5 sm:py-0 sm:h-16 bg-white/95 dark:bg-[#0F0F0F]/95 backdrop-blur-md border-b border-neutral-200 dark:border-[#242424] flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3">
        <div className="flex items-center justify-between gap-2 w-full sm:w-auto">
          {/* Left: Menu + Brand */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (window.innerWidth < 1024) {
                  setMobileMenuOpen((v) => !v);
                } else {
                  setSidebarOpen((v) => !v);
                }
              }}
              aria-label="Toggle navigation menu"
              className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-[#242424] transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>

            <a href="#home" className="flex items-center gap-2.5 group">
              <div className="relative">
                <ChannelAvatar
                  src={channel.avatarSmallUrl}
                  name={channel.name}
                  className="h-9 w-9 ring-2 ring-red-600/80"
                />
                <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-red-600 flex items-center justify-center ring-2 ring-white dark:ring-[#0F0F0F]">
                  <Play className="w-2 h-2 fill-white text-white ml-[1px]" />
                </span>
              </div>
              <div className="leading-tight">
                <span className="font-display font-bold text-sm sm:text-base tracking-tight text-neutral-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                  Vidya Bhavan
                </span>
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  Tuition Classes
                </span>
              </div>
            </a>
          </div>

          {/* Mobile-only right controls so top row stays spacious */}
          <div className="flex sm:hidden items-center gap-1">
            <button
              type="button"
              onClick={() => setWatchlistOpen(true)}
              aria-label="Open saved watchlist and study progress"
              className="relative p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-[#242424] transition-colors"
            >
              <Bookmark className="w-5 h-5" />
              {bookmarkedIds.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center">
                  {bookmarkedIds.length}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-[#242424] transition-colors"
            >
              {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-neutral-700" />}
            </button>
            <a
              href={channel.subscribeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-red-600 hover:bg-red-700 text-white shadow-sm"
            >
              <Bell className="w-3.5 h-3.5 fill-white" />
              Sub
            </a>
          </div>
        </div>

        {/* Center: YouTube Pill Search (full-width row on mobile, centered on desktop) */}
        <div className="w-full sm:flex-1 sm:max-w-xl">
          <form
            role="search"
            onSubmit={(event) => {
              event.preventDefault();
              document.getElementById('videos')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="relative flex items-center"
          >
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search subject, chapter, or teacher..."
              aria-label="Search videos, subjects, or teachers"
              aria-controls="video-library"
              className="w-full pl-10 pr-9 py-2 rounded-full text-sm bg-neutral-100 dark:bg-[#181818] border border-neutral-200 dark:border-[#303030] focus:outline-none focus:ring-2 focus:ring-red-500/70 focus:border-red-500 placeholder:text-neutral-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 p-0.5 rounded-full hover:bg-neutral-200 dark:hover:bg-[#2a2a2a]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </form>
        </div>

        {/* Desktop Right Controls */}
        <div className="hidden sm:flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setWatchlistOpen(true)}
            aria-label="Open saved watchlist and study progress"
            className="relative p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-[#242424] transition-colors"
          >
            <Bookmark className="w-5 h-5" />
            {bookmarkedIds.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center">
                {bookmarkedIds.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-[#242424] transition-colors"
          >
            {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-neutral-700" />}
          </button>

          <a
            href={channel.subscribeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold bg-red-600 hover:bg-red-700 text-white shadow-sm shadow-red-600/30 transition-colors"
          >
            <Bell className="w-3.5 h-3.5 fill-white" />
            Subscribe
          </a>
        </div>
      </header>

      {/* Main Layout Shell: Left Sidebar + Content */}
      <div className="flex flex-1">
        {/* Desktop Collapsible YouTube Sidebar */}
        <aside
          className={`hidden lg:flex flex-col shrink-0 sticky top-16 h-[calc(100vh-4rem)] border-r border-neutral-200 dark:border-[#222222] bg-white dark:bg-[#0F0F0F] transition-all duration-200 overflow-y-auto ${
            sidebarOpen ? 'w-60 px-3 py-4' : 'w-[74px] px-2 py-4 items-center'
          }`}
        >
          <nav aria-label="Primary sections" className="space-y-1 w-full">
            {navLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3.5 px-3 py-2.5 rounded-xl text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-[#212121] hover:text-neutral-900 dark:hover:text-white transition-colors ${
                    !sidebarOpen ? 'justify-center px-2' : ''
                  }`}
                  title={item.label}
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  {sidebarOpen && <span className="truncate">{item.label}</span>}
                </a>
              );
            })}
          </nav>

          {sidebarOpen ? (
            <button
              type="button"
              onClick={() => void handleSyncChannel()}
              disabled={isSyncing}
              title={`Sync latest uploads (${syncSourceLabel})`}
              className="mt-3 w-full inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold bg-neutral-100 dark:bg-[#222] hover:bg-neutral-200 dark:hover:bg-[#2a2a2a] disabled:opacity-60 transition-colors"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin text-red-500' : 'text-emerald-500'}`}
              />
              {isSyncing ? 'Syncing...' : 'Live Sync'}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => void handleSyncChannel()}
              disabled={isSyncing}
              aria-label="Live Sync"
              title={`Sync latest uploads (${syncSourceLabel})`}
              className="mt-3 p-2.5 rounded-xl hover:bg-neutral-100 dark:hover:bg-[#222] disabled:opacity-60 transition-colors"
            >
              <RefreshCw
                className={`w-5 h-5 ${isSyncing ? 'animate-spin text-red-500' : 'text-emerald-500'}`}
              />
            </button>
          )}

          {sidebarOpen && (
            <>
              <div className="my-4 border-t border-neutral-200 dark:border-[#242424]" />

              {/* Teachers Quick Links */}
              <div className="space-y-1.5">
                <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                  Faculty Quick Filter
                </p>
                {TEACHERS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => handleSelectTeacherFilter(t.id)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-left transition-colors ${
                      selectedTeacher === t.id
                        ? 'bg-red-500/10 text-red-600 dark:text-red-400 font-semibold'
                        : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-[#212121]'
                    }`}
                  >
                    <TeacherQuickAvatar teacher={t} />
                    <span className="truncate">{t.name}</span>
                  </button>
                ))}
              </div>

              {/* Study Progress Card */}
              <div className="mt-auto pt-4">
                <div className="rounded-2xl bg-neutral-100 dark:bg-[#181818] border border-neutral-200 dark:border-[#272727] p-3.5 space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span>Your Study Progress</span>
                    <span className="text-red-600 dark:text-red-400">{totalCompletionPercent}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-neutral-200 dark:bg-[#2c2c2c] overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-red-600 to-rose-500 transition-all duration-300"
                      style={{ width: `${totalCompletionPercent}%` }}
                    />
                  </div>
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
                    {completedIds.length} of {videos.length} classes completed
                  </p>
                </div>
              </div>
            </>
          )}
        </aside>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden bg-black/70 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)}>
            <div
              className="w-72 h-full bg-white dark:bg-[#121212] p-4 flex flex-col gap-4 overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-neutral-200 dark:border-[#242424] pb-3">
                <div className="flex items-center gap-2.5">
                  <ChannelAvatar
                    src={CHANNEL_INFO.avatarSmallUrl}
                    name={CHANNEL_INFO.name}
                    className="h-8 w-8"
                  />
                  <span className="font-display font-bold text-sm">{CHANNEL_INFO.name}</span>
                </div>
                <button type="button" onClick={() => setMobileMenuOpen(false)} aria-label="Close menu">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="space-y-1">
                {navLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-neutral-100 dark:hover:bg-[#222]"
                    >
                      <Icon className="w-4 h-4 text-red-500" />
                      {item.label}
                    </a>
                  );
                })}
              </nav>
              <div className="border-t border-neutral-200 dark:border-[#242424] pt-3 space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    void handleSyncChannel();
                    setMobileMenuOpen(false);
                  }}
                  disabled={isSyncing}
                  className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold bg-neutral-100 dark:bg-[#222] disabled:opacity-60"
                >
                  <RefreshCw
                    className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin text-red-500' : 'text-emerald-500'}`}
                  />
                  {isSyncing ? 'Syncing...' : 'Live Sync'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <main className="flex-1 min-w-0 px-3 sm:px-6 lg:px-8 py-6 pb-24 lg:pb-12 space-y-12 max-w-[1480px] mx-auto">
          {/* HERO / YOUTUBE CHANNEL HEADER */}
          <section id="home" className="scroll-mt-24 space-y-6">
            {/* Channel Banner Card */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#19080A] via-[#171717] to-[#0E1628] text-white border border-white/10 shadow-2xl">
              <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-red-600/20 blur-3xl pointer-events-none" />
              <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />

              <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 p-4 sm:p-6 lg:p-8 items-center">
                {/* Channel Info Column */}
                <div className="min-w-0 lg:col-span-7 space-y-4 sm:space-y-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-bold bg-red-600 text-white">
                      <Youtube className="w-3.5 h-3.5" />
                      Official channel
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold bg-white/10 text-neutral-200 border border-white/10">
                      <GraduationCap className="w-3.5 h-3.5 text-amber-400" />
                      BSE Odisha · Class 10
                    </span>
                  </div>

                  <div className="flex min-w-0 items-center gap-2.5 sm:gap-4">
                    <ChannelAvatar
                      src={channel.avatarUrl}
                      name={channel.name}
                      className="h-12 w-12 sm:h-20 sm:w-20 ring-2 sm:ring-4 ring-red-600/70 shadow-xl"
                    />
                    <div className="min-w-0">
                      <h1 className="font-display text-xl sm:text-3xl lg:text-5xl font-extrabold leading-tight tracking-tight text-white break-words">
                        {channel.name}
                      </h1>
                      <p className="mt-1 truncate text-xs sm:text-sm text-neutral-300">{channel.handle}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 sm:gap-3 max-w-2xl">
                    {[
                      { label: 'Subscribers', shortLabel: 'Subs', value: channel.subscribersText },
                      {
                        label: 'Videos',
                        shortLabel: 'Videos',
                        value: channel.videoCountText || String(videos.length),
                      },
                      { label: 'Views', shortLabel: 'Views', value: channel.totalViewsText },
                    ].map((stat) => (
                      <div
                        key={stat.label}
                        className="min-w-0 rounded-xl border border-white/10 bg-white/[0.06] px-1.5 py-2.5 sm:px-4 sm:py-4"
                      >
                        <p className="truncate text-[10px] leading-4 sm:text-xs text-neutral-400">
                          <span className="sm:hidden">{stat.shortLabel}</span>
                          <span className="hidden sm:inline">{stat.label}</span>
                        </p>
                        <AnimatedStat label={stat.label} value={stat.value} />
                      </div>
                    ))}
                  </div>

                  {/* Stats & CTAs */}
                  <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-2 sm:flex sm:flex-wrap pt-1">
                    <button
                      type="button"
                      onClick={() => latestVideo && setActiveVideo(latestVideo)}
                      aria-label="Watch latest video"
                      className="inline-flex w-full items-center justify-center gap-2 px-4 py-3 rounded-full text-sm font-bold bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-600/30 transition-all sm:w-auto"
                    >
                      <Play className="w-4 h-4 fill-white" />
                      Watch
                    </button>

                    <a
                      href={channel.subscribeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 px-4 py-3 rounded-full text-sm font-bold bg-white text-neutral-950 hover:bg-neutral-200 transition-colors sm:w-auto"
                    >
                      <Bell className="w-4 h-4" />
                      Subscribe
                    </a>
                  </div>

                  {lastSyncedAt && (
                    <p className="text-[11px] text-neutral-400 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                      Synced via {syncSourceLabel} at {lastSyncedAt} (refreshes every 5 min)
                    </p>
                  )}
                  {syncWarning && (
                    <p role="status" className="text-[11px] text-amber-600 dark:text-amber-400">
                      {syncWarning}
                    </p>
                  )}
                </div>

                {/* Featured Latest Upload Card */}
                {latestVideo && (
                  <div className="min-w-0 lg:col-span-5">
                    <div className="rounded-2xl bg-black/50 border border-white/15 p-3 sm:p-4 space-y-3 backdrop-blur-md">
                      <div className="flex items-center justify-between text-[11px] sm:text-xs">
                        <span className="inline-flex items-center gap-1.5 font-bold text-red-400 uppercase tracking-wider">
                          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                          Latest video
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveVideo(latestVideo)}
                        className="group relative block w-full aspect-video rounded-xl overflow-hidden bg-neutral-900 text-left"
                      >
                        <img
                          src={latestVideo.thumbnailUrl}
                          alt={latestVideo.cleanTitle}
                          onError={(e) => {
                            if (e.currentTarget.src !== latestVideo.fallbackThumbnailUrl) {
                              e.currentTarget.src = latestVideo.fallbackThumbnailUrl;
                            }
                          }}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="w-14 h-14 rounded-full bg-red-600/95 text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                            <Play className="w-6 h-6 fill-white ml-0.5" />
                          </span>
                        </div>
                        <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded text-xs font-bold bg-black/85 text-white">
                          {latestVideo.duration}
                        </span>
                      </button>

                      <div>
                        <h2 className="font-bold text-sm sm:text-base text-white line-clamp-2">
                          {latestVideo.cleanTitle}
                        </h2>
                        <p className="mt-1 truncate text-xs text-neutral-400">
                          {latestVideo.teacherName} · {latestVideo.views}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

          </section>

          {/* SUBJECT PLAYLIST LEARNING TRACKS */}
          <section id="playlists" className="scroll-mt-24 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white">
                  Study by subject
                </h2>
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                  Pick a playlist and continue learning.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {SUBJECT_PLAYLISTS.map((track) => {
                const trackVideos = videos.filter((v) => track.subjects.includes(v.subject));
                const doneInTrack = trackVideos.filter((v) => completedIds.includes(v.id)).length;
                const percent =
                  trackVideos.length > 0 ? Math.round((doneInTrack / trackVideos.length) * 100) : 0;
                const firstVideo = trackVideos[0];

                return (
                  <article
                    key={track.id}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200/80 bg-white shadow-yt-card transition duration-200 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-lg dark:border-[#272727] dark:bg-[#181818] dark:shadow-yt-card-dark dark:hover:border-[#414141]"
                  >
                    <div className={`h-1.5 bg-gradient-to-r ${track.accentColor}`} />

                    <button
                      type="button"
                      onClick={() => {
                        if (firstVideo) {
                          handlePlayTrack(track.subject, firstVideo.id);
                        } else {
                          setSelectedSubject(track.subject);
                          document.getElementById('videos')?.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      aria-label={`${firstVideo ? 'Play' : 'Browse'} ${track.title} playlist`}
                      className={`relative block w-full aspect-video overflow-hidden bg-gradient-to-br ${track.accentColor} text-left`}
                    >
                      {firstVideo && (
                        <img
                          src={firstVideo.thumbnailUrl}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          onError={(e) => {
                            if (e.currentTarget.src !== firstVideo.fallbackThumbnailUrl) {
                              e.currentTarget.src = firstVideo.fallbackThumbnailUrl;
                            }
                          }}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                      <span className="absolute left-3 top-3 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                        {trackVideos.length} {trackVideos.length === 1 ? 'video' : 'videos'}
                      </span>
                      <span className="absolute inset-0 flex items-center justify-center">
                        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-white shadow-lg transition-transform group-hover:scale-110">
                          <Play className="ml-0.5 h-5 w-5 fill-white" />
                        </span>
                      </span>
                    </button>

                    <div className="flex flex-1 flex-col gap-3 p-4">
                      <div>
                        <h3 className="font-display text-base font-bold leading-snug text-neutral-900 dark:text-white">
                          {track.title}
                        </h3>
                        <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                          {track.odiaTitle}
                        </p>
                      </div>

                      <p className="line-clamp-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                        {track.description}
                      </p>

                      <div className="mt-auto space-y-2 border-t border-neutral-100 pt-3 dark:border-[#2a2a2a]">
                        <div className="flex items-center justify-between gap-2 text-[11px] text-neutral-500 dark:text-neutral-400">
                          <span className="truncate">{track.teacherName}</span>
                          <span className="shrink-0 tabular-nums">
                            {doneInTrack}/{trackVideos.length} · {percent}%
                          </span>
                        </div>
                        <div
                          className="h-2 overflow-hidden rounded-full bg-neutral-200 dark:bg-[#2a2a2a]"
                          role="progressbar"
                          aria-label={`${track.title} progress`}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-valuenow={percent}
                        >
                          <div
                            className={`h-full rounded-full bg-gradient-to-r ${track.accentColor} transition-[width] duration-500`}
                            style={{ width: `${percent}%` }}
                          />
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            if (firstVideo) {
                              handlePlayTrack(track.subject, firstVideo.id);
                            } else {
                              setSelectedSubject(track.subject);
                              document.getElementById('videos')?.scrollIntoView({ behavior: 'smooth' });
                            }
                          }}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-neutral-100 px-3 py-2.5 text-xs font-semibold text-neutral-900 transition-colors hover:bg-red-600 hover:text-white dark:bg-[#242424] dark:text-white dark:hover:bg-red-600"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                          {firstVideo ? 'Start playlist' : 'Browse videos'}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* FULL VIDEO LIBRARY WITH YOUTUBE FILTER CHIPS */}
          <section id="videos" className="scroll-mt-24 space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                  All YouTube Video Lectures
                </h2>
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                  Showing {filteredVideos.length} of {videos.length} classes • Watch right here or on YouTube
                </p>
              </div>

              {/* Teacher & Sort Controls */}
              <div className="flex flex-wrap items-center gap-2.5">
                <select
                  aria-label="Filter by teacher"
                  value={selectedTeacher}
                  onChange={(e) => setSelectedTeacher(e.target.value)}
                  className="px-3 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-[#181818] border border-neutral-200 dark:border-[#303030] focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  <option value="all">All 5 Teachers</option>
                  {TEACHERS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Sort videos"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'latest' | 'views' | 'saved')}
                  className="px-3 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-[#181818] border border-neutral-200 dark:border-[#303030] focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  <option value="latest">Sort: Latest First</option>
                  <option value="views">Sort: Most Viewed</option>
                  <option value="saved">Saved Watchlist Only</option>
                </select>

                {(selectedSubject !== 'All' || selectedTeacher !== 'all' || searchQuery || sortBy !== 'latest') && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedSubject('All');
                      setSelectedTeacher('all');
                      setSearchQuery('');
                      setSortBy('latest');
                    }}
                    className="px-3 py-2 rounded-xl text-xs font-semibold bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-500/20 transition-colors"
                  >
                    Clear Filters
                  </button>
                )}
              </div>
            </div>

            {/* Subject Filter Chips (YouTube Chip Bar) */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {SUBJECT_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setSelectedSubject(chip)}
                  className={`shrink-0 px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
                    selectedSubject === chip
                      ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 shadow-sm'
                      : 'bg-neutral-200 dark:bg-[#222222] text-neutral-800 dark:text-neutral-200 hover:bg-neutral-300 dark:hover:bg-[#303030]'
                  }`}
                >
                  {chip}
                </button>
              ))}
            </div>

            {filteredVideos.length === 0 ? (
              <div className="rounded-2xl bg-white dark:bg-[#181818] border border-neutral-200 dark:border-[#272727] p-10 text-center space-y-3">
                <BookOpen className="w-10 h-10 text-neutral-400 mx-auto" />
                <h3 className="text-lg font-bold">No matching classes found</h3>
                <p className="text-sm text-neutral-500 max-w-md mx-auto">
                  Try clearing your search filter or choosing another teacher/subject. Note that Naran Sir and Nirbhaya Sir’s upcoming YouTube uploads will appear automatically once posted!
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedSubject('All');
                    setSelectedTeacher('all');
                    setSearchQuery('');
                    setSortBy('latest');
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-red-600 text-white"
                >
                  Show All Classes
                </button>
              </div>
            ) : (
              <div
                id="video-library"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
              >
                {filteredVideos.map((video) => (
                  <VideoCard
                    key={video.id}
                    video={video}
                    isCompleted={completedIds.includes(video.id)}
                    isBookmarked={bookmarkedIds.includes(video.id)}
                    onPlay={setActiveVideo}
                    onToggleBookmark={toggleBookmark}
                    onToggleComplete={toggleComplete}
                    onSelectTeacher={handleSelectTeacherFilter}
                  />
                ))}
              </div>
            )}
          </section>

          {/* YOUTUBE SHORTS SHELF */}
          <ShortsSection shorts={shorts} onPlay={setActiveVideo} />

          {/* 5 TEACHERS SECTION */}
          <TeachersSection onFilterByTeacher={handleSelectTeacherFilter} />

          {/* INTERACTIVE POLLS & QUIZZES */}
          <QuizSection onWatchVideoById={handleWatchVideoById} />

          {/* SCHEDULE & STUDENT INQUIRY */}
          <ScheduleAndInquiry />

          {/* FOOTER */}
          <footer className="border-t border-neutral-200 dark:border-[#242424] pt-8 pb-4 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <ChannelAvatar
                  src={CHANNEL_INFO.avatarSmallUrl}
                  name={CHANNEL_INFO.name}
                  className="h-10 w-10"
                />
                <div>
                  <p className="font-display font-bold text-neutral-900 dark:text-white">
                    {CHANNEL_INFO.name} ({CHANNEL_INFO.alternateSpelling})
                  </p>
                  <p className="text-xs">
                    Faculty: Kahnu Sir • Swapna Sankar Sir • Naran Sir • Abinash Sir • Nirbhaya Sir
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={CHANNEL_INFO.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-red-600 dark:text-red-400 font-semibold hover:underline"
                >
                  <Youtube className="w-4 h-4" />
                  {CHANNEL_INFO.handle}
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href={CHANNEL_INFO.rssFeedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  YouTube RSS Feed
                </a>
              </div>
            </div>
          </footer>
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar (App-like experience) */}
      <nav
        aria-label="Mobile quick navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-[#0F0F0F]/95 backdrop-blur-md border-t border-neutral-200 dark:border-[#242424] grid grid-cols-5 h-16"
      >
        {[
          { label: 'Home', href: '#home', icon: Home },
          { label: 'Videos', href: '#videos', icon: Video },
          { label: 'Shorts', href: '#shorts', icon: Flame },
          { label: 'Teachers', href: '#teachers', icon: Users },
          { label: 'Quiz', href: '#quizzes', icon: HelpCircle },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <a
              key={tab.href}
              href={tab.href}
              className="flex flex-col items-center justify-center gap-1 text-[11px] font-medium text-neutral-600 dark:text-neutral-300 hover:text-red-600 dark:hover:text-red-400"
            >
              <Icon className="w-5 h-5" />
              <span>{tab.label}</span>
            </a>
          );
        })}
      </nav>

      {/* Watchlist & Progress Slide-Over Drawer */}
      {watchlistOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex justify-end"
          onClick={() => setWatchlistOpen(false)}
        >
          <div
            className="w-full max-w-md h-full bg-white dark:bg-[#141414] border-l border-neutral-200 dark:border-[#272727] p-5 flex flex-col gap-4 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-neutral-200 dark:border-[#242424] pb-3">
              <div>
                <h2 className="font-display text-lg font-bold">Saved Watchlist &amp; Progress</h2>
                <p className="text-xs text-neutral-500">
                  {bookmarkedIds.length} saved • {completedIds.length} completed
                </p>
              </div>
              <button
                type="button"
                onClick={() => setWatchlistOpen(false)}
                aria-label="Close watchlist"
                className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-[#242424]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {bookmarkedIds.length === 0 ? (
              <div className="text-center py-12 space-y-2 text-sm text-neutral-500">
                <Bookmark className="w-8 h-8 mx-auto text-neutral-400" />
                <p>No videos saved yet.</p>
                <p className="text-xs">Click &ldquo;Save&rdquo; on any class card to build your revision queue.</p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {videos
                  .filter((v) => bookmarkedIds.includes(v.id))
                  .map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-3 p-2.5 rounded-xl bg-neutral-50 dark:bg-[#1e1e1e] border border-neutral-200 dark:border-[#2a2a2a]"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setActiveVideo(item);
                          setWatchlistOpen(false);
                        }}
                        className="w-28 aspect-video rounded-lg overflow-hidden shrink-0 bg-neutral-900"
                      >
                        <img
                          src={item.fallbackThumbnailUrl}
                          alt={item.cleanTitle}
                          className="w-full h-full object-cover"
                        />
                      </button>
                      <div className="min-w-0 flex-1 space-y-1">
                        <button
                          type="button"
                          onClick={() => {
                            setActiveVideo(item);
                            setWatchlistOpen(false);
                          }}
                          className="text-left text-xs font-bold line-clamp-2 hover:text-red-500"
                        >
                          {item.cleanTitle}
                        </button>
                        <p className="text-[11px] text-neutral-500">{item.teacherName}</p>
                        <button
                          type="button"
                          onClick={() => toggleBookmark(item.id)}
                          className="text-[11px] font-semibold text-red-500 hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Embedded YouTube Player Modal */}
      <VideoPlayerModal
        video={activeVideo}
        relatedVideos={relatedForModal}
        isCompleted={activeVideo ? completedIds.includes(activeVideo.id) : false}
        isBookmarked={activeVideo ? bookmarkedIds.includes(activeVideo.id) : false}
        onClose={() => setActiveVideo(null)}
        onSelectVideo={setActiveVideo}
        onToggleComplete={toggleComplete}
        onToggleBookmark={toggleBookmark}
      />
    </div>
  );
}
