// Coach - A golf instructor/content creator
export interface Coach {
  id: string;
  name: string;
  channelId: string;
  channelUrl: string;
  subscribers: number;
  avatar: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

// Topic - A golf instruction topic (e.g., "early extension", "grip pressure")
export interface Topic {
  id: string;
  name: string;
  slug: string;
  category: string; // e.g., "full-swing", "short-game", "putting"
  description?: string;
  trendingScore: number;
  createdAt: string;
  updatedAt: string;
}

// Stance - A coach's position on a topic
export interface Stance {
  id: string;
  coachId: string;
  topicId: string;
  position: StancePosition;
  confidence: number; // 0-100, how confident the AI is in this classification
  summary: string; // AI-generated summary of their stance
  videoIds: string[]; // Videos where they discuss this topic
  aiUpdatedAt: string;
  createdAt: string;
}

export type StancePosition = 
  | 'strongly-advocates' 
  | 'advocates' 
  | 'neutral' 
  | 'discourages' 
  | 'strongly-discourages'
  | 'depends'; // For nuanced positions

// Video - A YouTube video from a coach
export interface Video {
  id: string;
  coachId: string;
  youtubeId: string;
  title: string;
  description?: string;
  thumbnailUrl: string;
  publishedAt: string;
  viewCount?: number;
  transcriptUrl?: string;
  analyzed: boolean;
  analyzedAt?: string;
  createdAt: string;
}

// Vote - User vote on a stance accuracy
export interface Vote {
  id: string;
  stanceId: string;
  visitorId: string; // Anonymous visitor ID or user ID
  vote: 'agree' | 'disagree';
  createdAt: string;
}

// Aggregated stance stats for display
export interface StanceStats {
  stanceId: string;
  agreeCount: number;
  disagreeCount: number;
  userConsensus: number; // -100 to 100 (like Rotten Tomatoes)
}

// Topic with stance distribution
export interface TopicWithStances {
  topic: Topic;
  stanceDistribution: {
    position: StancePosition;
    count: number;
    percentage: number;
    coaches: Array<{
      coach: Coach;
      stance: Stance;
    }>;
  }[];
}
