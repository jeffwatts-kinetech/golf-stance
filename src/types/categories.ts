// Topic categories for organizing golf instruction topics
export const TOPIC_CATEGORIES = [
  { id: 'full-swing', name: 'Full Swing', icon: '🏌️' },
  { id: 'short-game', name: 'Short Game', icon: '⛳' },
  { id: 'putting', name: 'Putting', icon: '🕳️' },
  { id: 'driver', name: 'Driver', icon: '🚀' },
  { id: 'irons', name: 'Irons', icon: '🎯' },
  { id: 'mental-game', name: 'Mental Game', icon: '🧠' },
  { id: 'equipment', name: 'Equipment', icon: '🛠️' },
  { id: 'fitness', name: 'Fitness & Mobility', icon: '💪' },
  { id: 'course-management', name: 'Course Management', icon: '🗺️' },
] as const;

export type TopicCategory = typeof TOPIC_CATEGORIES[number]['id'];

// Stance position labels for display
export const STANCE_LABELS: Record<string, { label: string; color: string; emoji: string }> = {
  'strongly-advocates': { label: 'Strongly Advocates', color: 'green', emoji: '✅✅' },
  'advocates': { label: 'Advocates', color: 'lime', emoji: '✅' },
  'neutral': { label: 'Neutral', color: 'gray', emoji: '➖' },
  'discourages': { label: 'Discourages', color: 'orange', emoji: '⚠️' },
  'strongly-discourages': { label: 'Strongly Discourages', color: 'red', emoji: '❌' },
  'depends': { label: 'It Depends', color: 'blue', emoji: '🤔' },
};
