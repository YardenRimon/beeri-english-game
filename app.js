// בקר 10 המשימות המדורגות (10 / 15 / 20 שלבים), מעבר אוטומטי למשימה הבאה ושמירה מלאה
(function () {
  const { topics, missions, achievements } = window.GAME_DATA;
  const Storage = window.GameStorage;
  const Speech = window.GameSpeech;

  let state = Storage.loadState();
  if (state.currentMissionIndex >= missions.length) {
    state.currentMissionIndex = 0;
  }

  let activeMissionIdx = state.currentMissionIndex;
  let activeMode = "mission"; // "mission" | "explore"
  let currentStageIndex = 0; // 0 .. totalStages - 1
  let currentQuizTarget = null;
  let quizLocked = false;
  let toastTimer = null;
  let nextMissionTimer = null;

  // אלמנטים בדף
  const homeScreen = document.getElementById("homeScreen");
  const missionScreen = document.getElementById("missionScreen");
  const homeBtn = document.getElementById("homeBtn");
  const welcomeVoiceBtn = document.getElementById("welcomeVoiceBtn");
  const mascotSpeakBtn = document.getElementById("mascotSpeakBtn");
  const continueMissionBtn = document.getElementById("continueMissionBtn");
  const continueMissionEmoji = document.getElementById("continueMissionEmoji");
  const continueMissionMeta = document.getElementById("continueMissionMeta");
  const soundToggleBtn = document.getElementById("soundToggleBtn");
  const starsCount = document.getElementById("starsCount");
  const achievementsBtn = document.getElementById("achievementsBtn");
  const achievementsCount = document.getElementById("achievementsCount");
  const missionsGrid = document.getElementById("missionsGrid");

  const missionBanner = document.getElementById("missionBanner");
  const activeMissionEmoji = document.getElementById("activeMissionEmoji");
  const activeMissionNum = document.getElementById("activeMissionNum");
  const activeMissionDiff = document.getElementById("activeMissionDiff");
  const stageCounterPill = document.getElementById("stageCounterPill");
  const stageProgressFill = document.getElementById("stageProgressFill");

  const modeMissionBtn = document.getElementById("modeMissionBtn");
  const modeExploreBtn = document.getElementById("modeExploreBtn");
  const quizView = document.getElementById("quizView");
  const exploreView = document.getElementById("exploreView");
  const exploreGrid = document.getElementById("exploreGrid");
  const quizReplayBtn = document.getElementById("quizReplayBtn");
  const quizStreakBadge = document.getElementById("quizStreakBadge");
  const quizOptionsGrid = document.getElementById("quizOptionsGrid");

  const missionCompleteOverlay = document.getElementById("missionCompleteOverlay");
  const celebrateEmoji = document.getElementById("celebrateEmoji");
  const celebrateBonus = document.getElementById("celebrateBonus");
  const nextAutoFill = document.getElementById("nextAutoFill");
  const nextMissionPreview = document.getElementById("nextMissionPreview");

  const achievementsModal = document.getElementById("achievementsModal");
  const closeAchievementsBtn = document.getElementById("closeAchievementsBtn");
  const achievementsGrid = document.getElementById("achievementsGrid");
  const achievementToast = document.getElementById("achievementToast");
  const toastEmoji = document.getElementById("toastEmoji");

  function getActiveMission() {
    return missions[activeMissionIdx] || missions[0];
  }

  function getTopicForMission(mission) {
    return topics.find((t) => t.id === mission.topicId) || topics[0];
  }

  function getSavedStages(mission) {
    const val = state.missionStageProgress[mission.id];
    if (typeof val === "number" && val >= 0) {
      return Math.min(val, mission.totalStages);
    }
    if (state.completedMissions.includes(mission.id)) {
      return mission.totalStages;
    }
    return 0;
  }

  function persist() {
    Storage.saveState(state);
    const newlyUnlocked = Storage.checkAndUnlockAchievements(state);
    updateHud();
    if (newlyUnlocked.length > 0) {
      celebrateAchievement(newlyUnlocked[0]);
    }
  }

  function celebrateAchievement(ach) {
    Speech.playTrophy();
    toastEmoji.textContent = ach.emoji;
    achievementToast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      achievementToast.classList.add("hidden");
    }, 3200);
  }

  function updateHud() {
    starsCount.textContent = String(state.stars);
    const unlockedCount = Object.keys(state.unlockedAchievements).length;
    achievementsCount.textContent = `${unlockedCount}/${achievements.length}`;
    soundToggleBtn.textContent = state.soundEnabled ? "🔊" : "🔇";

    const currentM = missions[state.currentMissionIndex] || missions[0];
    const doneStages = getSavedStages(currentM);
    continueMissionEmoji.textContent = currentM.emoji;
    continueMissionMeta.textContent = `#${currentM.number} • ${doneStages}/${currentM.totalStages}`;

    if (state.streak >= 2) {
      quizStreakBadge.textContent = `🔥 ${state.streak}`;
      quizStreakBadge.classList.remove("hidden");
    } else {
      quizStreakBadge.classList.add("hidden");
    }
  }

  function renderVisualWord(word) {
    if (word.swatch) {
      return `<span class="color-swatch" style="background:${word.swatch}" aria-hidden="true"></span>`;
    }
    return `<span class="word-emoji" aria-hidden="true">${word.emoji}</span>`;
  }

  function renderHome() {
    clearTimeout(nextMissionTimer);
    missionCompleteOverlay.classList.add("hidden");
    homeScreen.classList.remove("hidden");
    missionScreen.classList.add("hidden");
    homeBtn.classList.add("hidden");
    updateHud();

    missionsGrid.innerHTML = "";
    missions.forEach((mission, idx) => {
      const doneStages = getSavedStages(mission);
      const isCompleted = state.completedMissions.includes(mission.id);
      const isCurrent = idx === state.currentMissionIndex;
      const pct = Math.round((doneStages / mission.totalStages) * 100);

      const card = document.createElement("button");
      card.type = "button";
      card.className = `mission-card ${isCurrent ? "current" : ""} ${isCompleted ? "completed" : ""}`;
      card.style.background = mission.bg;
      card.setAttribute("aria-label", `משימה ${mission.number}: ${mission.he}`);
      card.innerHTML = `
        <span class="mission-num-badge">${mission.number}</span>
        <span class="mission-state-icon" aria-hidden="true">${isCompleted ? "✅" : isCurrent ? "▶️" : "⭐".repeat(Math.min(3, Math.ceil(mission.difficulty / 2)))}</span>
        <span class="mission-emoji" aria-hidden="true">${mission.emoji}</span>
        <div class="mission-mini-bar">
          <div class="mission-mini-fill" style="width:${pct}%"></div>
        </div>
        <span class="mission-stage-chip">${doneStages}/${mission.totalStages}</span>
      `;
      card.addEventListener("click", () => {
        Speech.playPop();
        openMission(idx, true);
      });
      missionsGrid.appendChild(card);
    });
  }

  function updateMissionBanner() {
    const mission = getActiveMission();
    missionBanner.style.background = mission.bg;
    activeMissionEmoji.textContent = mission.emoji;
    activeMissionNum.textContent = `#${mission.number}`;
    activeMissionDiff.textContent = "⭐".repeat(mission.difficulty);

    const shownStage = Math.min(currentStageIndex + 1, mission.totalStages);
    stageCounterPill.textContent = `${shownStage} / ${mission.totalStages}`;
    const pct = Math.round((currentStageIndex / mission.totalStages) * 100);
    stageProgressFill.style.width = `${pct}%`;
  }

  function openMission(idx, announceIntro = true) {
    clearTimeout(nextMissionTimer);
    missionCompleteOverlay.classList.add("hidden");

    activeMissionIdx = idx % missions.length;
    const mission = getActiveMission();
    state.currentMissionIndex = activeMissionIdx;
    state.lastTopicId = mission.topicId;

    // ממשיך מהשלב האחרון שהשחקן הגיע אליו (ואם המשימה כבר הושלמה — מתחיל מ-0 לאימון חוזר)
    const saved = getSavedStages(mission);
    currentStageIndex = saved >= mission.totalStages ? 0 : saved;
    Storage.saveState(state);

    homeScreen.classList.add("hidden");
    missionScreen.classList.remove("hidden");
    homeBtn.classList.remove("hidden");

    activeMode = "mission";
    modeMissionBtn.classList.add("active");
    modeExploreBtn.classList.remove("active");
    quizView.classList.remove("hidden");
    exploreView.classList.add("hidden");

    updateMissionBanner();
    startStage(announceIntro);
  }

  function setMode(mode) {
    activeMode = mode;
    modeMissionBtn.classList.toggle("active", mode === "mission");
    modeExploreBtn.classList.toggle("active", mode === "explore");
    quizView.classList.toggle("hidden", mode !== "mission");
    exploreView.classList.toggle("hidden", mode !== "explore");

    if (mode === "explore") {
      renderExplore();
      Speech.speakHebrew("מצב הקשבה! לחץ על כל תמונה כדי לשמוע איך אומרים אותה באנגלית.");
    } else {
      startStage(false);
    }
  }

  function renderExplore() {
    const topic = getTopicForMission(getActiveMission());
    exploreGrid.innerHTML = "";
    topic.words.forEach((word) => {
      const isMastered = state.masteredWords.includes(word.id);
      const isDiscovered = state.discoveredWords.includes(word.id);

      const card = document.createElement("button");
      card.type = "button";
      card.className = "word-card";
      card.setAttribute("aria-label", `${word.he} - ${word.en}`);
      card.innerHTML = `
        <span class="card-sound-badge" aria-hidden="true">🔊</span>
        <span class="card-badges" aria-hidden="true">${isMastered ? "⭐" : isDiscovered ? "✨" : ""}</span>
        ${renderVisualWord(word)}
      `;

      card.addEventListener("click", () => {
        Speech.playPop();
        Speech.speakWordPair(word.en, word.he);
        card.classList.add("speaking");
        setTimeout(() => card.classList.remove("speaking"), 950);

        if (!state.discoveredWords.includes(word.id)) {
          state.discoveredWords.push(word.id);
          state.stars += 1;
          persist();
          const badge = card.querySelector(".card-badges");
          if (badge && !isMastered) badge.textContent = "✨";
        }
      });

      exploreGrid.appendChild(card);
    });
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // מחשב כמה תמונות להציג בשלב — עולה בהדרגה ככל שמתקדמים במשימה ובמשימות הבאות
  function getOptionCountForStage(mission, stageIdx) {
    const [minOpt, maxOpt] = mission.optionRange || [3, 4];
    const progressRatio = stageIdx / Math.max(1, mission.totalStages - 1);
    if (progressRatio < 0.45) return minOpt;
    return maxOpt;
  }

  function getWordPoolForMission(mission) {
    const topic = getTopicForMission(mission);
    if (mission.number === 10) {
      // משימת האלופים מערבבת מילים מכל העולמות הקודמים
      const all = [];
      const seen = new Set();
      topics.forEach((t) => {
        t.words.forEach((w) => {
          if (!seen.has(w.id)) {
            seen.add(w.id);
            all.push(w);
          }
        });
      });
      return all;
    }
    // משלבים מ-10 והלאה במשימות מתקדמות: לפעמים מוסיפים גם מילה לחיזוק מהמשימה הקודמת
    if (mission.number >= 5 && currentStageIndex >= 6 && currentStageIndex % 4 === 0) {
      const prevTopic = topics[mission.number - 2];
      if (prevTopic) {
        return [...topic.words, ...prevTopic.words.slice(0, 3)];
      }
    }
    return topic.words;
  }

  function startStage(announceIntro) {
    quizLocked = false;
    const mission = getActiveMission();
    updateMissionBanner();

    const pool = getWordPoolForMission(mission);
    const candidates = pool.filter((w) => !currentQuizTarget || w.id !== currentQuizTarget.id);
    currentQuizTarget = candidates[Math.floor(Math.random() * candidates.length)] || pool[0];

    const optionCount = Math.min(getOptionCountForStage(mission, currentStageIndex), pool.length);
    const distractors = shuffle(pool.filter((w) => w.id !== currentQuizTarget.id)).slice(0, optionCount - 1);
    const options = shuffle([currentQuizTarget, ...distractors]);

    quizOptionsGrid.innerHTML = "";
    quizOptionsGrid.classList.toggle("cols-3", options.length >= 5);

    options.forEach((word) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option";
      btn.setAttribute("aria-label", word.he);
      btn.innerHTML = renderVisualWord(word);

      btn.addEventListener("click", () => handleQuizPick(word, btn));
      quizOptionsGrid.appendChild(btn);
    });

    if (announceIntro) {
      Speech.speakMissionIntro(mission.number, mission.he, mission.isTreasure, currentQuizTarget.en);
    } else {
      setTimeout(() => {
        if (activeMode === "mission" && currentQuizTarget) {
          Speech.speakQuizPrompt(currentQuizTarget.en);
        }
      }, 200);
    }
  }

  function handleQuizPick(pickedWord, btnEl) {
    if (quizLocked) return;

    const mission = getActiveMission();

    if (pickedWord.id === currentQuizTarget.id) {
      quizLocked = true;
      btnEl.classList.add("correct");
      Speech.playSuccess();

      state.stars += 2;
      state.streak += 1;
      if (state.streak > state.bestStreak) {
        state.bestStreak = state.streak;
      }
      if (!state.masteredWords.includes(pickedWord.id)) {
        state.masteredWords.push(pickedWord.id);
      }

      currentStageIndex += 1;
      const prevSaved = state.missionStageProgress[mission.id] || 0;
      state.missionStageProgress[mission.id] = Math.max(prevSaved, currentStageIndex);
      updateMissionBanner();

      const missionFinished = currentStageIndex >= mission.totalStages;
      if (missionFinished) {
        stageProgressFill.style.width = "100%";
        if (!state.completedMissions.includes(mission.id)) {
          state.completedMissions.push(mission.id);
        }
        state.stars += mission.bonusStars;
        const nextIdx = (activeMissionIdx + 1) % missions.length;
        state.currentMissionIndex = nextIdx;
        persist();

        setTimeout(() => showMissionCompleteAndAutoAdvance(mission, nextIdx), 550);
      } else {
        persist();
        Speech.speakQuizSuccess(pickedWord.en, pickedWord.he, () => {
          if (activeMode === "mission" && !missionScreen.classList.contains("hidden")) {
            startStage(false);
          }
        });
      }
    } else {
      btnEl.classList.add("wrong");
      Speech.playTryAgain();
      state.streak = 0;
      persist();
      setTimeout(() => {
        btnEl.classList.remove("wrong");
        if (activeMode === "mission" && currentQuizTarget) {
          Speech.speakQuizRetry(currentQuizTarget.en);
        }
      }, 500);
    }
  }

  // חגיגת סיום משימה ומעבר אוטומטי למשימה הבאה בלי צורך ללחוץ על כלום
  function showMissionCompleteAndAutoAdvance(finishedMission, nextIdx) {
    const nextMission = missions[nextIdx];
    const hasNext = activeMissionIdx + 1 < missions.length;

    Speech.playTrophy();
    celebrateEmoji.textContent = finishedMission.emoji;
    celebrateBonus.textContent = `+${finishedMission.bonusStars} ⭐`;
    nextMissionPreview.textContent = `⏭️ ${nextMission.emoji} #${nextMission.number}`;
    nextAutoFill.style.transition = "none";
    nextAutoFill.style.width = "0%";
    missionCompleteOverlay.classList.remove("hidden");

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        nextAutoFill.style.transition = "width 2.9s linear";
        nextAutoFill.style.width = "100%";
      });
    });

    let advanced = false;
    const goNext = () => {
      if (advanced) return;
      advanced = true;
      clearTimeout(nextMissionTimer);
      missionCompleteOverlay.classList.add("hidden");
      if (!missionScreen.classList.contains("hidden")) {
        openMission(nextIdx, true);
      }
    };

    Speech.speakMissionComplete(finishedMission.number, hasNext, () => {
      setTimeout(goNext, 450);
    });

    // גיבוי אוטומטי כדי שתמיד יעבור גם אם הדיבור מושתק
    nextMissionTimer = setTimeout(goNext, state.soundEnabled ? 5200 : 3000);
  }

  function openAchievements() {
    Speech.playPop();
    achievementsGrid.innerHTML = "";
    achievements.forEach((ach) => {
      const unlocked = Boolean(state.unlockedAchievements[ach.id]);
      const card = document.createElement("button");
      card.type = "button";
      card.className = `ach-card ${unlocked ? "unlocked" : "locked"}`;
      card.setAttribute("aria-label", ach.title);
      card.innerHTML = `
        <span class="ach-emoji" aria-hidden="true">${ach.emoji}</span>
        <span class="ach-status" aria-hidden="true">${unlocked ? "✅" : "🔒"}</span>
      `;
      card.addEventListener("click", () => {
        Speech.playPop();
        if (unlocked) {
          Speech.speakHebrew(ach.spokenHe);
        } else {
          Speech.speakHebrew(`הישג ${ach.title}. המשך לעבור משימות כדי לפתוח אותו!`);
        }
      });
      achievementsGrid.appendChild(card);
    });
    achievementsModal.classList.remove("hidden");
  }

  function closeAchievements() {
    Speech.playPop();
    achievementsModal.classList.add("hidden");
  }

  function speakCurrentHelp() {
    Speech.playPop();
    if (!homeScreen.classList.contains("hidden")) {
      const cur = missions[state.currentMissionIndex] || missions[0];
      Speech.speakHebrew(`שלום! יש כאן עשר משימות מדורגות באנגלית. לחץ על הכפתור הירוק כדי להמשיך במשימה מספר ${cur.number}, בנושא ${cur.he}.`);
    } else if (activeMode === "explore") {
      Speech.speakHebrew("לחץ על כל תמונה כדי לשמוע איך אומרים אותה באנגלית.");
    } else if (currentQuizTarget) {
      Speech.speakQuizPrompt(currentQuizTarget.en);
    }
  }

  // חיבור אירועים
  homeBtn.addEventListener("click", () => {
    Speech.cancel();
    Speech.playPop();
    renderHome();
  });

  welcomeVoiceBtn.addEventListener("click", speakCurrentHelp);
  mascotSpeakBtn.addEventListener("click", speakCurrentHelp);

  continueMissionBtn.addEventListener("click", () => {
    Speech.playPop();
    openMission(state.currentMissionIndex, true);
  });

  soundToggleBtn.addEventListener("click", () => {
    state.soundEnabled = !state.soundEnabled;
    Speech.setEnabled(state.soundEnabled);
    if (state.soundEnabled) Speech.playPop();
    persist();
  });

  modeMissionBtn.addEventListener("click", () => {
    Speech.playPop();
    setMode("mission");
  });

  modeExploreBtn.addEventListener("click", () => {
    Speech.playPop();
    setMode("explore");
  });

  quizReplayBtn.addEventListener("click", () => {
    Speech.playPop();
    if (currentQuizTarget) {
      Speech.speakQuizPrompt(currentQuizTarget.en);
    }
  });

  achievementsBtn.addEventListener("click", openAchievements);
  closeAchievementsBtn.addEventListener("click", closeAchievements);
  achievementsModal.addEventListener("click", (e) => {
    if (e.target === achievementsModal) closeAchievements();
  });

  // שמירה אוטומטית בסגירת המשחק
  window.addEventListener("pagehide", () => Storage.saveState(state));
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") Storage.saveState(state);
  });

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  // אתחול
  Speech.setEnabled(state.soundEnabled);
  updateHud();
  renderHome();
})();
