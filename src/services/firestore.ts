import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  query, 
  where, 
  orderBy, 
  limit,
  addDoc,
  updateDoc,
  Timestamp 
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Coach, Topic, Stance, Video, Vote, TopicWithStances } from '@/types';

// ============ COACHES ============

export async function getCoaches(): Promise<Coach[]> {
  const snapshot = await getDocs(
    query(collection(db, 'coaches'), orderBy('subscribers', 'desc'))
  );
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Coach));
}

export async function getCoach(id: string): Promise<Coach | null> {
  const docSnap = await getDoc(doc(db, 'coaches', id));
  return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } as Coach : null;
}

// ============ TOPICS ============

export async function getTopics(): Promise<Topic[]> {
  const snapshot = await getDocs(
    query(collection(db, 'topics'), orderBy('trendingScore', 'desc'))
  );
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Topic));
}

export async function getTopicsByCategory(category: string): Promise<Topic[]> {
  const snapshot = await getDocs(
    query(
      collection(db, 'topics'), 
      where('category', '==', category),
      orderBy('trendingScore', 'desc')
    )
  );
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Topic));
}

export async function getTopic(id: string): Promise<Topic | null> {
  const docSnap = await getDoc(doc(db, 'topics', id));
  return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } as Topic : null;
}

export async function getTopicBySlug(slug: string): Promise<Topic | null> {
  const snapshot = await getDocs(
    query(collection(db, 'topics'), where('slug', '==', slug), limit(1))
  );
  return snapshot.empty ? null : { id: snapshot.docs[0].id, ...snapshot.docs[0].data() } as Topic;
}

// ============ STANCES ============

export async function getStancesForTopic(topicId: string): Promise<Stance[]> {
  const snapshot = await getDocs(
    query(collection(db, 'stances'), where('topicId', '==', topicId))
  );
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Stance));
}

export async function getStancesForCoach(coachId: string): Promise<Stance[]> {
  const snapshot = await getDocs(
    query(collection(db, 'stances'), where('coachId', '==', coachId))
  );
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Stance));
}

export async function getTopicWithStances(topicId: string): Promise<TopicWithStances | null> {
  const topic = await getTopic(topicId);
  if (!topic) return null;

  const stances = await getStancesForTopic(topicId);
  const coaches = await getCoaches();
  
  const coachMap = new Map(coaches.map(c => [c.id, c]));
  
  // Group stances by position
  const distribution = stances.reduce((acc, stance) => {
    const position = stance.position;
    if (!acc[position]) {
      acc[position] = { position, count: 0, coaches: [] };
    }
    acc[position].count++;
    const coach = coachMap.get(stance.coachId);
    if (coach) {
      acc[position].coaches.push({ coach, stance });
    }
    return acc;
  }, {} as Record<string, { position: string; count: number; coaches: Array<{ coach: Coach; stance: Stance }> }>);

  const total = stances.length || 1;
  const stanceDistribution = Object.values(distribution).map(d => ({
    ...d,
    percentage: Math.round((d.count / total) * 100),
  }));

  return {
    topic,
    stanceDistribution: stanceDistribution as TopicWithStances['stanceDistribution'],
  };
}

// ============ VIDEOS ============

export async function getVideosForCoach(coachId: string, max = 20): Promise<Video[]> {
  const snapshot = await getDocs(
    query(
      collection(db, 'videos'), 
      where('coachId', '==', coachId),
      orderBy('publishedAt', 'desc'),
      limit(max)
    )
  );
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Video));
}

// ============ VOTES ============

export async function addVote(stanceId: string, visitorId: string, vote: 'agree' | 'disagree'): Promise<void> {
  await addDoc(collection(db, 'votes'), {
    stanceId,
    visitorId,
    vote,
    createdAt: new Date().toISOString(),
  });
}

export async function getVotesForStance(stanceId: string): Promise<{ agree: number; disagree: number }> {
  const snapshot = await getDocs(
    query(collection(db, 'votes'), where('stanceId', '==', stanceId))
  );
  
  return snapshot.docs.reduce(
    (acc, doc) => {
      const vote = doc.data().vote;
      if (vote === 'agree') acc.agree++;
      else if (vote === 'disagree') acc.disagree++;
      return acc;
    },
    { agree: 0, disagree: 0 }
  );
}
