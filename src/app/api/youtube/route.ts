import { NextResponse } from 'next/server';
import { CHANNEL_INFO, ChannelInfo, INITIAL_VIDEOS, VideoItem } from '@/data/channel';
import { TEACHERS } from '@/data/teachers';

export const dynamic = 'force-dynamic';

const REVALIDATE_SECONDS = 300; // 5-minute cache refresh

function decodeXmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function formatIsoDuration(iso: string): string {
  const match = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return 'Class';
  const hours = Number(match[1] ?? 0);
  const minutes = Number(match[2] ?? 0);
  const seconds = Number(match[3] ?? 0);

  const paddedSec = String(seconds).padStart(2, '0');
  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${paddedSec}`;
  }
  return `${minutes}:${paddedSec}`;
}

function durationToSeconds(iso: string): number {
  const match = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return 0;
  return Number(match[1] ?? 0) * 3600 + Number(match[2] ?? 0) * 60 + Number(match[3] ?? 0);
}

function formatPublishedDate(publishedAt: string): string {
  return new Date(publishedAt).toLocaleDateString('en-IN', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function inferMetadataFromTitle(title: string): {
  subject: VideoItem['subject'];
  teacherId: string;
  teacherName: string;
  chapter: string;
} {
  const lower = title.toLowerCase();

  let subject: VideoItem['subject'] = 'Mathematics';
  if (lower.includes('life science') || lower.includes('posana') || lower.includes('biology')) {
    subject = 'Life Science';
  } else if (
    lower.includes('physical science') ||
    lower.includes('rasayanika') ||
    lower.includes('chemistry') ||
    lower.includes('physics')
  ) {
    subject = 'Physical Science';
  } else if (lower.includes('geography') || lower.includes('sambala')) {
    subject = 'Geography';
  } else if (lower.includes('history')) {
    subject = 'History';
  } else if (
    lower.includes('english') ||
    lower.includes('grammar') ||
    lower.includes('odia') ||
    lower.includes('sahitya')
  ) {
    subject = 'English & Grammar';
  }

  let matchedTeacher = TEACHERS[0];
  for (const t of TEACHERS) {
    if (t.aliases.some((alias) => lower.includes(alias))) {
      matchedTeacher = t;
      break;
    }
  }

  return {
    subject,
    teacherId: matchedTeacher.id,
    teacherName: matchedTeacher.name,
    chapter: 'Latest Channel Upload',
  };
}

function mergeWithKnownVideo(
  id: string,
  rawTitle: string,
  publishedAt: string,
  viewsCount: number | undefined,
  duration: string,
  isShort: boolean,
  description?: string,
  thumbnailUrl?: string
): VideoItem {
  const known = INITIAL_VIDEOS.find((v) => v.id === id);
  if (known) {
    return {
      ...known,
      views: viewsCount !== undefined ? `${viewsCount.toLocaleString()} views` : known.views,
      viewCountNumeric: viewsCount !== undefined ? viewsCount : known.viewCountNumeric,
      duration: duration || known.duration,
      publishedAt,
    };
  }

  const inferred = inferMetadataFromTitle(rawTitle);
  return {
    id,
    title: rawTitle,
    cleanTitle: rawTitle,
    description:
      description?.trim() || `${rawTitle} — Synced live from ${CHANNEL_INFO.name} YouTube channel.`,
    url: isShort ? `https://www.youtube.com/shorts/${id}` : `https://www.youtube.com/watch?v=${id}`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${id}`,
    thumbnailUrl: thumbnailUrl || `https://i.ytimg.com/vi/${id}/hq720.jpg`,
    fallbackThumbnailUrl: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    views: viewsCount !== undefined ? `${viewsCount.toLocaleString()} views` : 'New upload',
    viewCountNumeric: viewsCount ?? 0,
    uploadedText: formatPublishedDate(publishedAt),
    publishedAt,
    duration,
    subject: inferred.subject,
    chapter: inferred.chapter,
    teacherId: inferred.teacherId,
    teacherName: inferred.teacherName,
    classLevel: 'Class 10',
    board: 'BSE Odisha',
    language: 'Odia / English',
    isShort,
  };
}

async function fetchViaYouTubeDataApi(apiKey: string): Promise<{
  channel: ChannelInfo;
  videos: VideoItem[];
}> {
  // 1. Fetch live channel stats & uploads playlist ID
  const channelUrl = new URL('https://www.googleapis.com/youtube/v3/channels');
  channelUrl.searchParams.set('part', 'snippet,statistics,contentDetails');
  channelUrl.searchParams.set('id', CHANNEL_INFO.channelId);
  channelUrl.searchParams.set('key', apiKey);

  const channelRes = await fetch(channelUrl.toString(), {
    next: { revalidate: REVALIDATE_SECONDS },
  });
  if (!channelRes.ok) {
    throw new Error(`YouTube Data API channels error: ${channelRes.status}`);
  }
  const channelData = await channelRes.json();
  const channelItem = channelData.items?.[0];
  if (!channelItem) {
    throw new Error('Channel not found in YouTube Data API');
  }

  const stats = channelItem.statistics ?? {};
  const uploadsPlaylistId: string | undefined =
    channelItem.contentDetails?.relatedPlaylists?.uploads;

  const liveChannel: ChannelInfo = {
    ...CHANNEL_INFO,
    subscribersText:
      stats.subscriberCount !== undefined
        ? Number(stats.subscriberCount).toLocaleString()
        : CHANNEL_INFO.subscribersText,
    videoCountText:
      stats.videoCount !== undefined
        ? Number(stats.videoCount).toLocaleString()
        : CHANNEL_INFO.videoCountText,
    totalViewsText:
      stats.viewCount !== undefined
        ? Number(stats.viewCount).toLocaleString()
        : CHANNEL_INFO.totalViewsText,
    avatarUrl: channelItem.snippet?.thumbnails?.high?.url ?? CHANNEL_INFO.avatarUrl,
    avatarSmallUrl: channelItem.snippet?.thumbnails?.medium?.url ?? CHANNEL_INFO.avatarSmallUrl,
  };

  if (!uploadsPlaylistId) {
    throw new Error('YouTube Data API did not return the channel uploads playlist');
  }

  // 2. Paginate through every page of the channel's uploads playlist
  const videoIds: string[] = [];
  let pageToken: string | undefined;

  do {
    const playlistUrl = new URL('https://www.googleapis.com/youtube/v3/playlistItems');
    playlistUrl.searchParams.set('part', 'contentDetails');
    playlistUrl.searchParams.set('playlistId', uploadsPlaylistId);
    playlistUrl.searchParams.set('maxResults', '50');
    if (pageToken) playlistUrl.searchParams.set('pageToken', pageToken);
    playlistUrl.searchParams.set('key', apiKey);

    const plRes = await fetch(playlistUrl.toString(), {
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!plRes.ok) {
      throw new Error(`YouTube Data API playlistItems error: ${plRes.status}`);
    }
    const plData = await plRes.json();

    for (const item of plData.items ?? []) {
      const vidId = item.contentDetails?.videoId;
      if (vidId) videoIds.push(vidId);
    }

    pageToken = plData.nextPageToken;
  } while (pageToken);

  // 3. Fetch exact durations, view counts, titles, and thumbnails in batches of 50
  const apiVideos: VideoItem[] = [];
  for (let i = 0; i < videoIds.length; i += 50) {
    const chunk = videoIds.slice(i, i + 50);
    const videosUrl = new URL('https://www.googleapis.com/youtube/v3/videos');
    videosUrl.searchParams.set('part', 'snippet,contentDetails,statistics');
    videosUrl.searchParams.set('id', chunk.join(','));
    videosUrl.searchParams.set('key', apiKey);

    const vRes = await fetch(videosUrl.toString(), {
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!vRes.ok) {
      throw new Error(`YouTube Data API videos error: ${vRes.status}`);
    }
    const vData = await vRes.json();

    for (const v of vData.items ?? []) {
      const id = v.id as string;
      const title = v.snippet?.title ?? 'Untitled Class';
      const publishedAt = v.snippet?.publishedAt ?? new Date().toISOString();
      const isoDuration = v.contentDetails?.duration ?? '';
      const seconds = durationToSeconds(isoDuration);
      const isShort = seconds > 0 && seconds <= 62;
      const duration = isoDuration ? formatIsoDuration(isoDuration) : isShort ? 'Short' : 'Class';
      const viewsCount = v.statistics?.viewCount ? Number(v.statistics.viewCount) : undefined;
      const thumb =
        v.snippet?.thumbnails?.maxres?.url ??
        v.snippet?.thumbnails?.high?.url ??
        `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

      apiVideos.push(
        mergeWithKnownVideo(
          id,
          title,
          publishedAt,
          viewsCount,
          duration,
          isShort,
          v.snippet?.description,
          thumb
        )
      );
    }
  }

  return {
    channel: liveChannel,
    videos: apiVideos,
  };
}

function parseYouTubeRss(xml: string): VideoItem[] {
  const entryMatches = xml.match(/<entry>[\s\S]*?<\/entry>/g) ?? [];
  const syncedVideos: VideoItem[] = [];

  for (const entry of entryMatches) {
    const idMatch = entry.match(/<yt:videoId>([^<]+)<\/yt:videoId>/);
    const titleMatch = entry.match(/<title>([^<]+)<\/title>/);
    const publishedMatch = entry.match(/<published>([^<]+)<\/published>/);
    const viewsMatch = entry.match(/<media:statistics\s+views="(\d+)"/);
    const linkMatch = entry.match(/<link[^>]+href="([^"]+)"/);

    if (!idMatch || !titleMatch) continue;

    const id = idMatch[1].trim();
    const rawTitle = decodeXmlEntities(titleMatch[1].trim());
    const publishedAt = publishedMatch ? publishedMatch[1].trim() : new Date().toISOString();
    const viewsCount = viewsMatch ? Number(viewsMatch[1]) : undefined;
    const url = linkMatch ? linkMatch[1] : `https://www.youtube.com/watch?v=${id}`;
    const isShort = url.includes('/shorts/');

    syncedVideos.push(
      mergeWithKnownVideo(
        id,
        rawTitle,
        publishedAt,
        viewsCount,
        isShort ? 'Short' : 'Class',
        isShort
      )
    );
  }

  return syncedVideos;
}

export async function GET() {
  const apiKey = process.env.YOUTUBE_API_KEY?.trim();
  let apiWarning: string | undefined;

  // Preferred path: Full YouTube Data API v3 sync when YOUTUBE_API_KEY is configured
  if (apiKey) {
    try {
      const { channel, videos } = await fetchViaYouTubeDataApi(apiKey);
      return NextResponse.json({
        source: 'youtube-data-api-v3',
        revalidateSeconds: REVALIDATE_SECONDS,
        syncedAt: new Date().toISOString(),
        channel,
        videos,
      });
    } catch (error) {
      console.error('YouTube Data API sync failed; falling back to RSS.', error);
      apiWarning =
        'YouTube Data API is unavailable; showing RSS results instead. Check YOUTUBE_API_KEY and the server logs.';
    }
  }

  // Zero-config path: Live YouTube RSS sync (refreshes every 5 minutes)
  try {
    const response = await fetch(CHANNEL_INFO.rssFeedUrl, {
      next: { revalidate: REVALIDATE_SECONDS },
      headers: {
        'User-Agent': 'VidyaBhavanTuitionClassesWeb/1.0',
      },
    });

    if (!response.ok) {
      throw new Error(`YouTube RSS returned ${response.status}`);
    }

    const xml = await response.text();
    const rssVideos = parseYouTubeRss(xml);
    const seenIds = new Set(rssVideos.map((v) => v.id));
    const merged = [...rssVideos, ...INITIAL_VIDEOS.filter((v) => !seenIds.has(v.id))];

    return NextResponse.json({
      source: 'youtube-rss-live',
      revalidateSeconds: REVALIDATE_SECONDS,
      syncedAt: new Date().toISOString(),
      channel: CHANNEL_INFO,
      videos: merged,
      ...(apiWarning ? { warning: apiWarning } : {}),
    });
  } catch (error) {
    console.error('YouTube RSS sync failed; using the saved channel catalog.', error);
    return NextResponse.json({
      source: 'verified-channel-catalog',
      revalidateSeconds: REVALIDATE_SECONDS,
      syncedAt: new Date().toISOString(),
      channel: CHANNEL_INFO,
      videos: INITIAL_VIDEOS,
      warning: apiWarning
        ? `${apiWarning} YouTube RSS is also unavailable; showing the saved channel catalog.`
        : 'YouTube RSS is unavailable; showing the saved channel catalog.',
    });
  }
}
