# Golf Stance 🏌️

**Rotten Tomatoes for Golf Instruction** — Discover where top coaches stand on the topics that matter.

## Features

- 📊 **Topic Explorer** — Search any golf topic and see coach stance distribution
- 🎯 **Coach Profiles** — Browse coaches and their positions across topics
- 📈 **Trending Feed** — See what's hot in golf instruction
- 🗳️ **Community Voting** — Rate AI stance accuracy (like RT expert vs audience)

## Tech Stack

- **Next.js 15** (App Router)
- **Firebase** (Firestore + Auth + Hosting)
- **Tailwind CSS**
- **TypeScript**

## Getting Started

1. Clone the repo
2. Copy `.env.example` to `.env.local` and fill in your Firebase config
3. `npm install`
4. `npm run dev`

## Data Pipeline

The `/scripts` folder contains utilities for:
- Scraping top golf coaches from YouTube
- Extracting video transcripts
- AI-powered stance classification
- Database seeding

## Project Structure

```
src/
├── app/           # Next.js pages
├── components/    # React components
├── lib/           # Firebase setup, utilities
├── services/      # Firestore queries
├── types/         # TypeScript interfaces
scripts/           # Data pipeline scripts
```

## License

MIT
