import {INITIAL_NEWS, INITIAL_SHARED_IDEAS} from '../data/modulesData';
import {LeaderboardEntry, NewsArticle, PlayerProfile, SharedIdea} from '../types/game';

const KEYS = {
  players: 'ideatrix_players_v1',
  activePlayerId: 'ideatrix_active_player_v1',
  news: 'ideatrix_news_v1',
  ideas: 'ideatrix_ideas_v1',
  teamScores: 'ideatrix_team_scores_v1',
};

export function loadPlayers(): PlayerProfile[] {
  try {
    const raw = localStorage.getItem(KEYS.players);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function savePlayers(players: PlayerProfile[]) {
  try {
    localStorage.setItem(KEYS.players, JSON.stringify(players));
  } catch {
    // ignore storage quota errors
  }
}

export function loadActivePlayerId(): string | null {
  try {
    return localStorage.getItem(KEYS.activePlayerId);
  } catch {
    return null;
  }
}

export function saveActivePlayerId(id: string | null) {
  try {
    if (id) {
      localStorage.setItem(KEYS.activePlayerId, id);
    } else {
      localStorage.removeItem(KEYS.activePlayerId);
    }
  } catch {
    // ignore
  }
}

export function loadNews(): NewsArticle[] {
  try {
    const raw = localStorage.getItem(KEYS.news);
    if (!raw) return INITIAL_NEWS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_NEWS;
  } catch {
    return INITIAL_NEWS;
  }
}

export function saveNews(news: NewsArticle[]) {
  try {
    localStorage.setItem(KEYS.news, JSON.stringify(news));
  } catch {
    // ignore
  }
}

export function loadIdeas(): SharedIdea[] {
  try {
    const raw = localStorage.getItem(KEYS.ideas);
    if (!raw) return INITIAL_SHARED_IDEAS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_SHARED_IDEAS;
  } catch {
    return INITIAL_SHARED_IDEAS;
  }
}

export function saveIdeas(ideas: SharedIdea[]) {
  try {
    localStorage.setItem(KEYS.ideas, JSON.stringify(ideas));
  } catch {
    // ignore
  }
}

export function loadBattleTeams(): LeaderboardEntry[] {
  try {
    const raw = localStorage.getItem(KEYS.teamScores);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveBattleTeam(entry: LeaderboardEntry) {
  try {
    const existing = loadBattleTeams();
    const updated = [entry, ...existing].slice(0, 20);
    localStorage.setItem(KEYS.teamScores, JSON.stringify(updated));
  } catch {
    // ignore
  }
}
