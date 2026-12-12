# Vidya Bhavan Tuition Classes — Web Application

Official YouTube-themed educational web application for **Vidya Bhavan Tuition Classes** (`@VidyaBhavanTuitionClasses`).

## Features
- **Live YouTube Sync (`/api/youtube`, 5-min refresh)**:
  - **Zero-config RSS mode**: Automatically fetches live uploads and view counts from `https://www.youtube.com/feeds/videos.xml?channel_id=UCka2t_7IefvXurB8c6M7w1g` every 5 minutes.
  - **Full YouTube Data API v3 mode (Optional, Free)**: Add `YOUTUBE_API_KEY` to `.env.local` (see `.env.example`) to unlock live subscriber counts, exact video durations, and *all* uploads beyond 15 videos.
- **Dynamic Subject Playlists & Filter Chips**: Playlists update automatically by subject (`Mathematics`, `Life Science`, `Physical Science`, `Geography`, `History`, `English & Grammar`).
- **Embedded YouTube Theater Player**: Watch full lectures and YouTube Shorts with Up-Next subject playlists, Next/Previous navigation, Watch Later bookmarks, and Completed progress tracking (`localStorage`).
- **5 Faculty Showcase**: Profiles for **Kahnu Sir**, **Swapna Sankar Sir**, **Naran Sir**, **Abinash Sir**, and **Nirbhaya Sir**, with ready-to-replace portrait slots (`public/teachers/` + `src/data/teachers.ts`) and instant browser photo preview.
- **Mobile-First & SEO-Optimized**: Clean mobile header & bottom navigation, swipeable Shorts/Teachers shelves, light/dark theme toggle, OpenGraph metadata, JSON-LD `EducationalOrganization` + `VideoObject` schema, `sitemap.xml`, and `robots.txt`.

## Adding YouTube Data API v3 (Free)
1. Create a free API key in Google Cloud Console with **YouTube Data API v3** enabled.
2. Copy `.env.example` to `.env.local` and set:
   ```env
   YOUTUBE_API_KEY=your_api_key_here
   ```
3. Restart the server. `/api/youtube` will automatically switch to `youtube-data-api-v3`.

## Adding Teacher Photos Permanently
1. Place images inside `public/teachers/` (e.g., `kahnu-sir.jpg`, `swapna-sankar-sir.jpg`, `naran-sir.jpg`, `abinash-sir.jpg`, `nirbhaya-sir.jpg`).
2. Update `photoUrl` for each teacher in `src/data/teachers.ts` (e.g., `photoUrl: '/teachers/kahnu-sir.jpg'`).

## Local Development
```bash
npm install
npm run dev
```
