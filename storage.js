// מערכת ניהול פרופילים ושמירת התקדמות נפרדת לכל שחקן ב-localStorage (עם העברה אוטומטית של ההתקדמות הקיימת)
(function () {
  const LEGACY_STORAGE_KEY = "beeri_english_progress_v1";
  const PROFILES_STORAGE_KEY = "beeri_english_profiles_v1";
  const CURRENT_RESET_EPOCH = 1;
  const AVATARS = ["🦁", "🦊", "🦄", "🐼", "🦖", "🐸", "🐱", "🐶", "🚀", "⚽", "👑", "🦋"];

  function getDefaultProgress() {
    return {
      version: 4,
      stars: 0,
      streak: 0,
      bestStreak: 0,
      discoveredWords: [],
      masteredWords: [],
      completedMissions: [],
      missionStageProgress: {},
      missionRounds: {}, // { [missionId]: מספר הפעמים שהמשימה הושלמה — קובע את הסבב הבא (מילים ואתגרים חדשים) }
      currentMissionIndex: 0,
      unlockedAchievements: {},
      maxPhonicsLetter: "Z",
      soundEnabled: true,
      lastTopicId: "animals",
      updatedAt: Date.now()
    };
  }

  function normalizeProgress(parsed) {
    const base = getDefaultProgress();
    if (!parsed || typeof parsed !== "object") return base;
    return {
      ...base,
      ...parsed,
      version: 4,
      discoveredWords: Array.isArray(parsed.discoveredWords) ? parsed.discoveredWords : [],
      masteredWords: Array.isArray(parsed.masteredWords) ? parsed.masteredWords : [],
      completedMissions: Array.isArray(parsed.completedMissions) ? parsed.completedMissions : [],
      missionStageProgress:
        parsed.missionStageProgress && typeof parsed.missionStageProgress === "object"
          ? parsed.missionStageProgress
          : {},
      missionRounds:
        parsed.missionRounds && typeof parsed.missionRounds === "object"
          ? parsed.missionRounds
          : {},
      currentMissionIndex:
        typeof parsed.currentMissionIndex === "number" && parsed.currentMissionIndex >= 0
          ? parsed.currentMissionIndex
          : 0,
      unlockedAchievements:
        parsed.unlockedAchievements && typeof parsed.unlockedAchievements === "object"
          ? parsed.unlockedAchievements
          : {},
      maxPhonicsLetter:
        typeof parsed.maxPhonicsLetter === "string" && /^[B-Z]$/.test(parsed.maxPhonicsLetter)
          ? parsed.maxPhonicsLetter
          : "Z"
    };
  }

  function makeId() {
    return "p_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 6);
  }

  function loadStore() {
    try {
      const raw = window.localStorage.getItem(PROFILES_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.profiles) && parsed.profiles.length > 0) {
          parsed.profiles = parsed.profiles.map((p, idx) => ({
            id: p.id || makeId(),
            name: (p.name || `שחקן ${idx + 1}`).trim(),
            avatar: p.avatar || AVATARS[idx % AVATARS.length],
            createdAt: p.createdAt || Date.now(),
            progress: normalizeProgress(p.progress)
          }));
          if (!parsed.profiles.some((p) => p.id === parsed.activeProfileId)) {
            parsed.activeProfileId = parsed.profiles[0].id;
          }
          return parsed;
        }
      }
    } catch (e) {
      // ממשיך להגירה או ברירת מחדל
    }

    // הגירה אוטומטית מהשמירה הקודמת כדי שאף כוכב או הישג לא יאבד
    let migratedProgress = getDefaultProgress();
    try {
      const legacyRaw = window.localStorage.getItem(LEGACY_STORAGE_KEY);
      if (legacyRaw) {
        migratedProgress = normalizeProgress(JSON.parse(legacyRaw));
      }
    } catch (e) {
      // מתעלם משגיאת פיענוח
    }

    const firstId = makeId();
    const store = {
      version: 1,
      resetEpoch: CURRENT_RESET_EPOCH,
      activeProfileId: firstId,
      profiles: [
        {
          id: firstId,
          name: "שחקן 1",
          avatar: "🦁",
          createdAt: Date.now(),
          progress: getDefaultProgress()
        }
      ]
    };
    saveStore(store);
    return store;
  }

  function applyResetEpochIfNeeded(targetStore) {
    if ((targetStore.resetEpoch || 0) < CURRENT_RESET_EPOCH) {
      targetStore.profiles.forEach((p) => {
        const keepSound = p.progress && typeof p.progress.soundEnabled === "boolean" ? p.progress.soundEnabled : true;
        p.progress = {
          ...getDefaultProgress(),
          soundEnabled: keepSound
        };
      });
      targetStore.resetEpoch = CURRENT_RESET_EPOCH;
      saveStore(targetStore);
    }
    return targetStore;
  }

  function resetAllProgressKeepProfiles() {
    store.profiles.forEach((p) => {
      const keepSound = p.progress && typeof p.progress.soundEnabled === "boolean" ? p.progress.soundEnabled : true;
      const keepMaxLetter =
        p.progress && typeof p.progress.maxPhonicsLetter === "string" ? p.progress.maxPhonicsLetter : "Z";
      p.progress = {
        ...getDefaultProgress(),
        soundEnabled: keepSound,
        maxPhonicsLetter: keepMaxLetter
      };
    });
    store.resetEpoch = CURRENT_RESET_EPOCH;
    saveStore(store);
    return store;
  }

  function saveStore(store) {
    try {
      window.localStorage.setItem(PROFILES_STORAGE_KEY, JSON.stringify(store));
      return true;
    } catch (e) {
      return false;
    }
  }

  let store = applyResetEpochIfNeeded(loadStore());

  function getProfiles() {
    return store.profiles;
  }

  function getActiveProfile() {
    return store.profiles.find((p) => p.id === store.activeProfileId) || store.profiles[0];
  }

  function loadState() {
    return getActiveProfile().progress;
  }

  function saveState(progress) {
    const active = getActiveProfile();
    progress.updatedAt = Date.now();
    active.progress = progress;
    return saveStore(store);
  }

  function isNameTaken(name, excludeProfileId = null) {
    const clean = (name || "").trim().toLowerCase();
    if (!clean) return false;
    return store.profiles.some(
      (p) => p.id !== excludeProfileId && p.name.trim().toLowerCase() === clean
    );
  }

  function createProfile(name, avatar) {
    const cleanName = (name || "").trim();
    if (!cleanName) return { ok: false, reason: "empty" };
    if (isNameTaken(cleanName)) return { ok: false, reason: "duplicate" };

    const currentActive = getActiveProfile();
    const inheritedMaxLetter =
      currentActive && currentActive.progress && typeof currentActive.progress.maxPhonicsLetter === "string"
        ? currentActive.progress.maxPhonicsLetter
        : "Z";

    const newProfile = {
      id: makeId(),
      name: cleanName,
      avatar: avatar || AVATARS[store.profiles.length % AVATARS.length],
      createdAt: Date.now(),
      progress: {
        ...getDefaultProgress(),
        maxPhonicsLetter: inheritedMaxLetter
      }
    };
    store.profiles.push(newProfile);
    store.activeProfileId = newProfile.id;
    saveStore(store);
    return { ok: true, profile: newProfile };
  }

  function updateProfile(profileId, name, avatar) {
    const cleanName = (name || "").trim();
    if (!cleanName) return { ok: false, reason: "empty" };
    if (isNameTaken(cleanName, profileId)) return { ok: false, reason: "duplicate" };

    const target = store.profiles.find((p) => p.id === profileId);
    if (!target) return { ok: false, reason: "not_found" };

    target.name = cleanName;
    if (avatar) target.avatar = avatar;
    saveStore(store);
    return { ok: true, profile: target };
  }

  function switchProfile(profileId) {
    const target = store.profiles.find((p) => p.id === profileId);
    if (!target) return null;
    store.activeProfileId = target.id;
    saveStore(store);
    return target;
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
    AVATARS,
    PROFILES_STORAGE_KEY,
    getProfiles,
    getActiveProfile,
    createProfile,
    updateProfile,
    switchProfile,
    resetAllProgressKeepProfiles,
    isNameTaken,
    loadState,
    saveState,
    checkAndUnlockAchievements,
    getDefaultState: getDefaultProgress
  };
})();
