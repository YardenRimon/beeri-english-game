// שמירת התקדמות, שלבים בכל משימה והישגים מקומיים ב-localStorage (תאימות מלאה אחורה)
(function () {
  const STORAGE_KEY = "beeri_english_progress_v1";

  function getDefaultState() {
    return {
      version: 3,
      stars: 0,
      streak: 0,
      bestStreak: 0,
      discoveredWords: [],
      masteredWords: [],
      completedMissions: [],
      missionStageProgress: {}, // { [missionId]: מספר השלבים שהושלמו במשימה }
      currentMissionIndex: 0,
      unlockedAchievements: {},
      soundEnabled: true,
      lastTopicId: "animals",
      updatedAt: Date.now()
    };
  }

  function loadState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return getDefaultState();
      const parsed = JSON.parse(raw);
      return {
        ...getDefaultState(),
        ...parsed,
        version: 3,
        discoveredWords: Array.isArray(parsed.discoveredWords) ? parsed.discoveredWords : [],
        masteredWords: Array.isArray(parsed.masteredWords) ? parsed.masteredWords : [],
        completedMissions: Array.isArray(parsed.completedMissions) ? parsed.completedMissions : [],
        missionStageProgress:
          parsed.missionStageProgress && typeof parsed.missionStageProgress === "object"
            ? parsed.missionStageProgress
            : {},
        currentMissionIndex:
          typeof parsed.currentMissionIndex === "number" && parsed.currentMissionIndex >= 0
            ? parsed.currentMissionIndex
            : 0,
        unlockedAchievements:
          parsed.unlockedAchievements && typeof parsed.unlockedAchievements === "object"
            ? parsed.unlockedAchievements
            : {}
      };
    } catch (e) {
      return getDefaultState();
    }
  }

  function saveState(state) {
    try {
      state.updatedAt = Date.now();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (e) {
      return false;
    }
  }

  function checkAndUnlockAchievements(state) {
    const newlyUnlocked = [];
    const list = (window.GAME_DATA && window.GAME_DATA.achievements) || [];
    for (const ach of list) {
      if (!state.unlockedAchievements[ach.id] && ach.check(state)) {
        state.unlockedAchievements[ach.id] = Date.now();
        newlyUnlocked.push(ach);
      }
    }
    if (newlyUnlocked.length > 0) {
      saveState(state);
    }
    return newlyUnlocked;
  }

  window.GameStorage = {
    STORAGE_KEY,
    loadState,
    saveState,
    checkAndUnlockAchievements,
    getDefaultState
  };
})();
