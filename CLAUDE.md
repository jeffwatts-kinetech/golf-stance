# CLAUDE.md - Golf Stance Project

## Overview
Golf Stance is a "Rotten Tomatoes for golf instruction" — an interactive platform to explore where top golf coaches stand on various swing topics.

## Architecture
- **Frontend:** Next.js 15 (App Router) + Tailwind CSS
- **Backend:** Firebase (Firestore, Auth, Hosting)
- **Data Pipeline:** Node.js scripts for YouTube scraping + AI analysis

## Firestore Collections

### coaches
Golf instructors/content creators
- `name`, `channelId`, `channelUrl`, `subscribers`, `avatar`, `description`
- `createdAt`, `updatedAt`

### topics  
Golf instruction topics (e.g., "early extension")
- `name`, `slug`, `category`, `description`, `trendingScore`
- Categories: full-swing, short-game, putting, driver, irons, mental-game, equipment, fitness, course-management

### stances
A coach's position on a topic
- `coachId`, `topicId`, `position`, `confidence`, `summary`, `videoIds[]`
- Positions: strongly-advocates, advocates, neutral, discourages, strongly-discourages, depends

### videos
YouTube videos from coaches
- `coachId`, `youtubeId`, `title`, `thumbnailUrl`, `publishedAt`, `viewCount`
- `transcriptUrl`, `analyzed`, `analyzedAt`

### votes
User votes on stance accuracy
- `stanceId`, `visitorId`, `vote` (agree/disagree)

## Key Files
- `src/lib/firebase.ts` — Firebase initialization
- `src/services/firestore.ts` — All Firestore queries
- `src/types/index.ts` — TypeScript interfaces
- `scripts/` — Data pipeline utilities

## Commands
- `npm run dev` — Start dev server
- `npm run build` — Production build
- `npm run lint` — Run ESLint

## Notes
- Uses ISO8601 strings for dates (not Firestore Timestamps)
- Visitor ID stored in localStorage for anonymous voting
- AI stance confidence is 0-100 scale
