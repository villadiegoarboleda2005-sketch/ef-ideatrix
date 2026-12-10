export type ScreenId =
  | 'welcome'
  | 'intro'
  | 'profile'
  | 'map'
  | 'world'
  | 'mission'
  | 'news'
  | 'imagination'
  | 'battle'
  | 'progress';

export type WorldId = 'science' | 'research' | 'technology';

export type CrystalId = 'blue' | 'purple' | 'yellow';

export type IdexMood = 'happy' | 'explaining' | 'thinking' | 'celebrating' | 'hint';

export type PlayMode = 'individual' | 'team';

export type AvatarStyle = 'explorer' | 'scientist' | 'researcher' | 'technologist';

export interface PlayerProfile {
  id: string;
  name: string;
  center: string;
  mode: PlayMode;
  teamName?: string;
  avatar: AvatarStyle;
  points: number;
  coins: number;
  xp: number;
  level: number;
  completedMissions: string[];
  missionScores: Record<string, number>;
  crystals: CrystalId[];
  badges: string[];
  medals: string[];
  completedNewsIds: string[];
  completedImaginationCount: number;
  battleWins: number;
  createdAt: string;
}

export interface MissionMeta {
  id: string;
  worldId: WorldId;
  order: number;
  title: string;
  subtitle: string;
  mechanicLabel: string;
  pointsReward: number;
  coinsReward: number;
  xpReward: number;
  idexIntro: string;
  idexFact: string;
}

export interface NewsChallenge {
  mainTopicQuestion: string;
  mainTopicOptions: string[];
  mainTopicCorrectIndex: number;
  mainTopicExplanation: string;
  knowledgeQuestion: string;
  knowledgeOptions: string[];
  knowledgeCorrectIndex: number;
  knowledgeExplanation: string;
  impactPrompt: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  date: string;
  source: string;
  category:
    | 'Descubrimientos científicos'
    | 'Inteligencia artificial'
    | 'Avances tecnológicos'
    | 'Inventos innovadores'
    | 'Medioambiente'
    | 'Investigación';
  verificationType: 'verified' | 'fictional';
  summary: string;
  imageUrl?: string;
  linkUrl?: string;
  challenge: NewsChallenge;
  isUserAdded?: boolean;
}

export type ImaginationCategory =
  | 'combine_words'
  | 'disappear_object'
  | 'new_uses'
  | 'lateral_solution'
  | 'humanity_invention';

export interface SharedIdea {
  id: string;
  authorName: string;
  mode: PlayMode;
  category: ImaginationCategory;
  promptTitle: string;
  ideaTitle: string;
  ideaDescription: string;
  createdAt: string;
}

export interface BattleQuestion {
  id: string;
  area: 'Ciencia' | 'Investigación' | 'Tecnología';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface BadgeDefinition {
  id: string;
  title: string;
  kind: 'badge' | 'medal' | 'recognition';
  description: string;
  worldId?: WorldId;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  type: PlayMode;
  center: string;
  points: number;
  crystals: number;
  level: number;
  isCurrentUser?: boolean;
  isSample?: boolean;
}
