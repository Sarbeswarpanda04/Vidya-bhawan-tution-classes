# Vidya Bhavan Tuition Classes — Web Application

Official YouTube-themed educational web application for **Vidya Bhavan Tuition Classes** (`@VidyaBhavanTuitionClasses`).

## Features
- **Live YouTube Sync (`/api/youtube`, 5-min refresh)**:
  - **Zero-config RSS mode**: Automatically fetches live uploads and view counts from `https://www.youtube.com/feeds/videos.xml?channel_id=UCka2t_7IefvXurB8c6M7w1g` every 5 minutes.
  - **Full YouTube Data API v3 mode (Optional)**: Add a server-side `YOUTUBE_API_KEY` (see `.env.example`) to unlock live subscriber counts, exact video durations, and every page of channel uploads.
  - If the API key is missing or the API is unavailable, the app falls back to RSS and displays a sync warning when applicable.
- **Dynamic Subject Playlists & Filter Chips**: Playlists update automatically by subject (`Mathematics`, `Life Science`, `Physical Science`, `Geography`, `History`, `English & Grammar`).
- **Embedded YouTube Theater Player**: Watch full lectures and YouTube Shorts with Up-Next subject playlists, Next/Previous navigation, Watch Later bookmarks, and Completed progress tracking (`localStorage`).
- **5 Faculty Showcase**: Profiles for **Kahnu Sir**, **Swapna Sankar Sir**, **Naran Sir**, **Abinash Sir**, and **Nirbhaya Sir**, with fixed portrait slots configured in `public/teachers/` and `src/data/teachers.ts`.
- **Mobile-First & SEO-Optimized**: Clean mobile header & bottom navigation, swipeable Shorts/Teachers shelves, light/dark theme toggle, OpenGraph metadata, JSON-LD `EducationalOrganization` + `VideoObject` schema, `sitemap.xml`, and `robots.txt`.

## Enabling YouTube Data API v3
1. In Google Cloud Console, create a project, enable **YouTube Data API v3**, and create an API key.
2. Restrict the key to **YouTube Data API v3**. Keep it server-side; never add it to client-side code or commit it.
3. Copy `.env.example` to `.env.local` and set:
   ```env
   YOUTUBE_API_KEY=your_api_key_here
   ```
4. Restart the server. `/api/youtube` will automatically switch to `youtube-data-api-v3`, fetching channel statistics and paginating through the uploads playlist.
5. For deployment, add `YOUTUBE_API_KEY` as a secret environment variable in your hosting provider and redeploy.

Google may apply daily quota limits; if the API quota is exhausted or the key is invalid, the app uses RSS until the API is available again.

## Adding Teacher Photos Permanently
1. Place images inside `public/teachers/` (e.g., `kahnu-sir.jpg`, `swapna-sankar-sir.jpg`, `naran-sir.jpg`, `abinash-sir.jpg`, `nirbhaya-sir.jpg`).
2. Update `photoUrl` for each teacher in `src/data/teachers.ts` (e.g., `photoUrl: '/teachers/kahnu-sir.jpg'`).
3. Teacher portraits are configured in code; there is no image picker or upload control in the frontend.

## Local Development
```bash
npm install
npm run dev
```
