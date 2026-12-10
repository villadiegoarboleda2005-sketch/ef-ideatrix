import {useEffect, useState} from 'react';
import {CrystalGraphic} from './components/SharedUI';
import {Navbar} from './components/Navbar';
import {WelcomeScreen} from './components/WelcomeScreen';
import {IntroStoryScreen} from './components/IntroStoryScreen';
import {ProfileScreen} from './components/ProfileScreen';
import {WorldMapScreen} from './components/WorldMapScreen';
import {WorldDetailScreen} from './components/WorldDetailScreen';
import {ScienceMissionPlayer} from './components/missions/ScienceMissions';
import {ResearchMissionPlayer} from './components/missions/ResearchMissions';
import {TechnologyMissionPlayer} from './components/missions/TechnologyMissions';
import {NewsScreen} from './components/NewsScreen';
import {ImaginationLabScreen} from './components/ImaginationLabScreen';
import {BattleScreen} from './components/BattleScreen';
import {ProgressScreen} from './components/ProgressScreen';
import {MISSIONS, WORLDS, calculateLevelFromXp} from './data/worldsData';
import {
  AvatarStyle,
  CrystalId,
  LeaderboardEntry,
  NewsArticle,
  PlayMode,
  PlayerProfile,
  ScreenId,
  SharedIdea,
  WorldId,
} from './types/game';
import {
  loadActivePlayerId,
  loadBattleTeams,
  loadIdeas,
  loadNews,
  loadPlayers,
  saveActivePlayerId,
  saveBattleTeam,
  saveIdeas,
  saveNews,
  savePlayers,
} from './utils/storage';
import {soundEngine} from './utils/sound';

export default function App() {
  const [players, setPlayers] = useState<PlayerProfile[]>(() => loadPlayers());
  const [activePlayerId, setActivePlayerId] = useState<string | null>(() => loadActivePlayerId());
  const [screen, setScreen] = useState<ScreenId>('welcome');
  const [activeWorldId, setActiveWorldId] = useState<WorldId>('science');
  const [activeMissionId, setActiveMissionId] = useState<string>('science-1');

  const [newsArticles, setNewsArticles] = useState<NewsArticle[]>(() => loadNews());
  const [sharedIdeas, setSharedIdeas] = useState<SharedIdea[]>(() => loadIdeas());
  const [battleTeams, setBattleTeams] = useState<LeaderboardEntry[]>(() => loadBattleTeams());

  const [teacherFreeMode, setTeacherFreeMode] = useState(false);
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const [musicEnabled, setMusicEnabled] = useState(false);
  const [unlockedCrystalBanner, setUnlockedCrystalBanner] = useState<{
    crystal: CrystalId;
    title: string;
  } | null>(null);

  const activePlayer = players.find((p) => p.id === activePlayerId) || players[0] || null;

  useEffect(() => {
    savePlayers(players);
  }, [players]);

  useEffect(() => {
    saveActivePlayerId(activePlayer?.id || null);
  }, [activePlayer]);

  useEffect(() => {
    saveNews(newsArticles);
  }, [newsArticles]);

  useEffect(() => {
    saveIdeas(sharedIdeas);
  }, [sharedIdeas]);

  useEffect(() => {
    return () => {
      soundEngine.toggleMusic(false);
    };
  }, []);

  const updateActivePlayer = (updater: (current: PlayerProfile) => PlayerProfile) => {
    if (!activePlayer) return;
    setPlayers((prev) => prev.map((p) => (p.id === activePlayer.id ? updater(p) : p)));
  };

  const handleCreatePlayer = (data: {
    name: string;
    center: string;
    mode: PlayMode;
    teamName?: string;
    avatar: AvatarStyle;
  }) => {
    const newPlayer: PlayerProfile = {
      id: `player-${Date.now()}`,
      name: data.name,
      center: data.center,
      mode: data.mode,
      teamName: data.teamName,
      avatar: data.avatar,
      points: 0,
      coins: 50,
      xp: 0,
      level: 1,
      completedMissions: [],
      missionScores: {},
      crystals: [],
      badges: [],
      medals: [],
      completedNewsIds: [],
      completedImaginationCount: 0,
      battleWins: 0,
      createdAt: new Date().toISOString(),
    };
    setPlayers((prev) => [newPlayer, ...prev]);
    setActivePlayerId(newPlayer.id);
    setScreen('map');
  };

  const handleSelectPlayer = (id: string) => {
    setActivePlayerId(id);
    setScreen('map');
  };

  const handleDeletePlayer = (id: string) => {
    setPlayers((prev) => prev.filter((p) => p.id !== id));
    if (activePlayerId === id) {
      setActivePlayerId(null);
    }
  };

  const handleMissionComplete = (missionId: string, score: number) => {
    const meta = MISSIONS.find((m) => m.id === missionId);
    if (!meta || !activePlayer) return;

    const firstTime = !activePlayer.completedMissions.includes(missionId);
    const updatedCompleted = firstTime
      ? [...activePlayer.completedMissions, missionId]
      : activePlayer.completedMissions;

    const worldConfig = WORLDS.find((w) => w.id === meta.worldId)!;
    const worldMissionIds = MISSIONS.filter((m) => m.worldId === meta.worldId).map((m) => m.id);
    const worldCompletedNow = worldMissionIds.every((id) => updatedCompleted.includes(id));

    const prevBest = activePlayer.missionScores[missionId] || 0;
    const pointsGain = firstTime ? score : Math.max(0, score - prevBest) + 25;
    const coinsGain = firstTime ? meta.coinsReward : 10;
    const xpGain = firstTime ? meta.xpReward : 30;

    const nextCrystals =
      worldCompletedNow && !activePlayer.crystals.includes(worldConfig.crystalId)
        ? [...activePlayer.crystals, worldConfig.crystalId]
        : activePlayer.crystals;

    const nextBadges = [...activePlayer.badges];
    if (worldCompletedNow && !nextBadges.includes(worldConfig.badgeId)) {
      nextBadges.push(worldConfig.badgeId);
    }
    if (nextCrystals.length === 3 && !nextBadges.includes('recognition-tri-crystal')) {
      nextBadges.push('recognition-tri-crystal');
    }

    const newlyUnlockedCrystal =
      worldCompletedNow && !activePlayer.crystals.includes(worldConfig.crystalId);

    if (newlyUnlockedCrystal) {
      soundEngine.playCrystalUnlock();
      setUnlockedCrystalBanner({
        crystal: worldConfig.crystalId,
        title: worldConfig.crystalName,
      });
    }

    updateActivePlayer((curr) => {
      const nextXp = curr.xp + xpGain;
      return {
        ...curr,
        points: curr.points + pointsGain,
        coins: curr.coins + coinsGain,
        xp: nextXp,
        level: calculateLevelFromXp(nextXp).level,
        completedMissions: updatedCompleted,
        missionScores: {
          ...curr.missionScores,
          [missionId]: Math.max(prevBest, score),
        },
        crystals: nextCrystals,
        badges: nextBadges,
      };
    });
  };

  const handleCompleteNews = (articleId: string) => {
    if (!activePlayer || activePlayer.completedNewsIds.includes(articleId)) return;
    updateActivePlayer((curr) => {
      const nextXp = curr.xp + 70;
      const nextBadges = curr.badges.includes('recognition-analyst')
        ? curr.badges
        : [...curr.badges, 'recognition-analyst'];
      return {
        ...curr,
        points: curr.points + 90,
        coins: curr.coins + 30,
        xp: nextXp,
        level: calculateLevelFromXp(nextXp).level,
        completedNewsIds: [...curr.completedNewsIds, articleId],
        badges: nextBadges,
      };
    });
  };

  const handlePublishIdea = (idea: SharedIdea) => {
    setSharedIdeas((prev) => [idea, ...prev]);
    if (!activePlayer) return;
    updateActivePlayer((curr) => {
      const nextXp = curr.xp + 100;
      const nextMedals = curr.medals.includes('medal-creativity')
        ? curr.medals
        : [...curr.medals, 'medal-creativity'];
      return {
        ...curr,
        points: curr.points + 120,
        coins: curr.coins + 40,
        xp: nextXp,
        level: calculateLevelFromXp(nextXp).level,
        completedImaginationCount: curr.completedImaginationCount + 1,
        medals: nextMedals,
      };
    });
  };

  const handleRecordBattleResult = (winnerEntry: LeaderboardEntry) => {
    saveBattleTeam(winnerEntry);
    setBattleTeams(loadBattleTeams());
    if (!activePlayer) return;
    updateActivePlayer((curr) => {
      const nextXp = curr.xp + 90;
      const nextMedals = curr.medals.includes('medal-team-champion')
        ? curr.medals
        : [...curr.medals, 'medal-team-champion'];
      return {
        ...curr,
        points: curr.points + 110,
        coins: curr.coins + 35,
        xp: nextXp,
        level: calculateLevelFromXp(nextXp).level,
        battleWins: curr.battleWins + 1,
        medals: nextMedals,
      };
    });
  };

  const handleCompleteCollaborative = () => {
    if (!activePlayer) return;
    updateActivePlayer((curr) => {
      const nextXp = curr.xp + 120;
      return {
        ...curr,
        points: curr.points + 150,
        coins: curr.coins + 50,
        xp: nextXp,
        level: calculateLevelFromXp(nextXp).level,
      };
    });
  };

  const toggleSfx = () => {
    const next = !sfxEnabled;
    setSfxEnabled(next);
    soundEngine.setSfxEnabled(next);
    if (next) soundEngine.playClick();
  };

  const toggleMusic = () => {
    const next = !musicEnabled;
    setMusicEnabled(next);
    soundEngine.toggleMusic(next);
  };

  const currentMissionMeta = MISSIONS.find((m) => m.id === activeMissionId) || MISSIONS[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#0B1120] text-slate-100">
      <Navbar
        currentScreen={screen}
        activePlayer={activePlayer}
        onNavigate={(nextScreen) => {
          setUnlockedCrystalBanner(null);
          setScreen(nextScreen);
        }}
      />

      {unlockedCrystalBanner && (
        <div className="bg-[#16243D] border-b border-amber-400/50 py-3 px-4">
          <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <CrystalGraphic crystal={unlockedCrystalBanner.crystal} active size="sm" />
              <div>
                <p className="text-xs font-semibold text-amber-300">¡Cristal restaurado!</p>
                <p className="text-sm font-bold text-white">
                  Obtuviste el {unlockedCrystalBanner.title}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setUnlockedCrystalBanner(null)}
              className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white cursor-pointer"
            >
              Cerrar aviso
            </button>
          </div>
        </div>
      )}

      <main className="flex-1">
        {screen === 'welcome' && (
          <WelcomeScreen
            existingPlayer={activePlayer}
            onStartNew={() => setScreen('intro')}
            onContinue={() => setScreen('map')}
          />
        )}

        {screen === 'intro' && <IntroStoryScreen onFinish={() => setScreen('profile')} />}

        {screen === 'profile' && (
          <ProfileScreen
            players={players}
            activePlayerId={activePlayer?.id || null}
            onSelectPlayer={handleSelectPlayer}
            onCreatePlayer={handleCreatePlayer}
            onDeletePlayer={handleDeletePlayer}
          />
        )}

        {screen === 'map' && activePlayer && (
          <WorldMapScreen
            player={activePlayer}
            teacherFreeMode={teacherFreeMode}
            sfxEnabled={sfxEnabled}
            musicEnabled={musicEnabled}
            onToggleFreeMode={() => setTeacherFreeMode((f) => !f)}
            onToggleSfx={toggleSfx}
            onToggleMusic={toggleMusic}
            onOpenWorld={(worldId) => {
              setActiveWorldId(worldId);
              setScreen('world');
            }}
            onNavigate={(next) => setScreen(next)}
          />
        )}

        {screen === 'world' && activePlayer && (
          <WorldDetailScreen
            worldId={activeWorldId}
            player={activePlayer}
            onBackToMap={() => setScreen('map')}
            onSelectMission={(missionId) => {
              setActiveMissionId(missionId);
              setScreen('mission');
            }}
          />
        )}

        {screen === 'mission' && activePlayer && (
          <>
            {currentMissionMeta.worldId === 'science' && (
              <ScienceMissionPlayer
                mission={currentMissionMeta}
                onBack={() => setScreen('world')}
                onComplete={handleMissionComplete}
              />
            )}
            {currentMissionMeta.worldId === 'research' && (
              <ResearchMissionPlayer
                mission={currentMissionMeta}
                onBack={() => setScreen('world')}
                onComplete={handleMissionComplete}
              />
            )}
            {currentMissionMeta.worldId === 'technology' && (
              <TechnologyMissionPlayer
                mission={currentMissionMeta}
                onBack={() => setScreen('world')}
                onComplete={handleMissionComplete}
              />
            )}
          </>
        )}

        {screen === 'news' && activePlayer && (
          <NewsScreen
            player={activePlayer}
            articles={newsArticles}
            onAddArticle={(article) => setNewsArticles((prev) => [article, ...prev])}
            onCompleteArticle={handleCompleteNews}
          />
        )}

        {screen === 'imagination' && activePlayer && (
          <ImaginationLabScreen
            player={activePlayer}
            sharedIdeas={sharedIdeas}
            onPublishIdea={handlePublishIdea}
          />
        )}

        {screen === 'battle' && activePlayer && (
          <BattleScreen
            player={activePlayer}
            onRecordBattleResult={(entry) => handleRecordBattleResult(entry)}
            onCompleteCollaborative={handleCompleteCollaborative}
          />
        )}

        {screen === 'progress' && activePlayer && (
          <ProgressScreen
            player={activePlayer}
            allPlayers={players}
            battleTeams={battleTeams}
            onGoToMission={(worldId, missionId) => {
              setActiveWorldId(worldId);
              setActiveMissionId(missionId);
              setScreen('mission');
            }}
          />
        )}
      </main>

      <footer className="border-t border-slate-800/70 py-5 px-4 text-center text-xs text-slate-500">
        IDEATRIX · Explora, descubre, aprende e imagina · El conocimiento es tu mayor poder
      </footer>
    </div>
  );
}
