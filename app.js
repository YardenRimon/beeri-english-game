// בקר 10 המשימות המדורגות + פרופילי שחקנים ושמות משתמש אישיים + שמירה מלאה לכל שחקן בנפרד
(function () {
  const { topics, missions, achievements } = window.GAME_DATA;
  const Storage = window.GameStorage;
  const Speech = window.GameSpeech;

  let state = Storage.loadState();
  if (state.currentMissionIndex >= missions.length) {
    state.currentMissionIndex = 0;
  }

  let activeMissionIdx = state.currentMissionIndex;
  let activeMode = "mission";
  let currentStageIndex = 0;
  let currentQuizTarget = null;
  let quizLocked = false;
  let toastTimer = null;
  let nextMissionTimer = null;

  // מצב טופס פרופיל
  let editingProfileId = null;
  let selectedAvatar = Storage.AVATARS[0];

  // אלמנטים בדף
  const homeScreen = document.getElementById("homeScreen");
  const missionScreen = document.getElementById("missionScreen");
  const homeBtn = document.getElementById("homeBtn");
  const profileSwitcherBtn = document.getElementById("profileSwitcherBtn");
  const activeAvatarBadge = document.getElementById("activeAvatarBadge");
  const activePlayerName = document.getElementById("activePlayerName");
  const welcomeVoiceBtn = document.getElementById("welcomeVoiceBtn");
  const mascotSpeakBtn = document.getElementById("mascotSpeakBtn");
  const continueMissionBtn = document.getElementById("continueMissionBtn");
  const continueMissionEmoji = document.getElementById("continueMissionEmoji");
  const continueMissionMeta = document.getElementById("continueMissionMeta");
  const soundToggleBtn = document.getElementById("soundToggleBtn");
  const starsCount = document.getElementById("starsCount");
  const achievementsBtn = document.getElementById("achievementsBtn");
  const achievementsCount = document.getElementById("achievementsCount");
  const missionsSnakeWrap = document.getElementById("missionsSnakeWrap");
  const missionsPathSvg = document.getElementById("missionsPathSvg");
  const missionsGrid = document.getElementById("missionsGrid");

  const missionBanner = document.getElementById("missionBanner");
  const activeMissionEmoji = document.getElementById("activeMissionEmoji");
  const activeMissionNum = document.getElementById("activeMissionNum");
  const activeMissionDiff = document.getElementById("activeMissionDiff");
  const stageCounterPill = document.getElementById("stageCounterPill");
  const stageSnakeScroll = document.getElementById("stageSnakeScroll");
  const stageSnakeTrack = document.getElementById("stageSnakeTrack");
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

  const profilesModal = document.getElementById("profilesModal");
  const profilesHelpBtn = document.getElementById("profilesHelpBtn");
  const closeProfilesBtn = document.getElementById("closeProfilesBtn");
  const profilesList = document.getElementById("profilesList");
  const openNewProfileFormBtn = document.getElementById("openNewProfileFormBtn");
  const profileForm = document.getElementById("profileForm");
  const avatarPickerGrid = document.getElementById("avatarPickerGrid");
  const profileNameInput = document.getElementById("profileNameInput");
  const voiceNameBtn = document.getElementById("voiceNameBtn");
  const profileFormError = document.getElementById("profileFormError");
  const cancelProfileFormBtn = document.getElementById("cancelProfileFormBtn");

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
    const profile = Storage.getActiveProfile();
    activeAvatarBadge.textContent = profile.avatar;
    activePlayerName.textContent = profile.name;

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

  function drawMissionsSnakeSvg() {
    if (!missionsSnakeWrap || !missionsPathSvg) return;
    const wrapRect = missionsSnakeWrap.getBoundingClientRect();
    if (!wrapRect.width || !wrapRect.height) return;

    const nodes = Array.from(missionsGrid.querySelectorAll(".mission-node"))
      .sort((a, b) => Number(a.dataset.missionIdx) - Number(b.dataset.missionIdx));
    if (nodes.length < 2) return;

    const pts = nodes.map((el) => {
      const r = el.getBoundingClientRect();
      return {
        x: r.left - wrapRect.left + r.width / 2,
        y: r.top - wrapRect.top + r.height / 2
      };
    });

    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length; i++) {
      const prev = pts[i - 1];
      const curr = pts[i];
      const sameRow = Math.abs(curr.y - prev.y) < 35;
      if (sameRow) {
        const midX = (prev.x + curr.x) / 2;
        const bend = i % 2 === 0 ? -16 : 16;
        d += ` Q ${midX} ${prev.y + bend} ${curr.x} ${curr.y}`;
      } else {
        // עיקול נחש חלק בין השורות
        const edgeOffset = curr.x < wrapRect.width / 2 ? -55 : 55;
        const ctrlX = Math.max(18, Math.min(wrapRect.width - 18, prev.x + edgeOffset));
        const midY = (prev.y + curr.y) / 2;
        d += ` C ${ctrlX} ${prev.y + 30}, ${ctrlX} ${curr.y - 30}, ${curr.x} ${curr.y}`;
      }
    }

    missionsPathSvg.setAttribute("viewBox", `0 0 ${wrapRect.width} ${wrapRect.height}`);
    missionsPathSvg.innerHTML = `
      <path d="${d}" fill="none" stroke="#ffffff" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" opacity="0.92" />
      <path d="${d}" fill="none" stroke="#818cf8" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="16 14" />
    `;
  }

  function renderHome() {
    clearTimeout(nextMissionTimer);
    missionCompleteOverlay.classList.add("hidden");
    homeScreen.classList.remove("hidden");
    missionScreen.classList.add("hidden");
    homeBtn.classList.add("hidden");
    updateHud();

    const activeProfile = Storage.getActiveProfile();
    missionsGrid.innerHTML = "";

    // בונה נחש מתפתל של תמונות: 3 בשורה 1, 3 בשורה 2 (הפוכה), 3 בשורה 3, ו-10 ככתר בסוף
    const rowGroups = [
      { items: [0, 1, 2], reverse: false, final: false },
      { items: [3, 4, 5], reverse: true, final: false },
      { items: [6, 7, 8], reverse: false, final: false },
      { items: [9], reverse: false, final: true }
    ];

    rowGroups.forEach((group) => {
      const rowEl = document.createElement("div");
      rowEl.className = `snake-row ${group.reverse ? "reverse" : ""} ${group.final ? "final-row" : ""}`;

      group.items.forEach((idx) => {
        const mission = missions[idx];
        if (!mission) return;
        const topic = getTopicForMission(mission);
        const doneStages = getSavedStages(mission);
        const isCompleted = state.completedMissions.includes(mission.id);
        const isCurrent = idx === state.currentMissionIndex;
        const pct = Math.round((doneStages / mission.totalStages) * 100);
        const previewPics = topic.words.slice(0, 3).map((w) => w.emoji).join(" ");

        const card = document.createElement("button");
        card.type = "button";
        card.dataset.missionIdx = String(idx);
        card.className = `mission-node ${isCurrent ? "current" : ""} ${isCompleted ? "completed" : ""} ${group.final ? "champion-node" : ""}`;
        card.style.background = mission.bg;
        card.setAttribute("aria-label", `משימה ${mission.number}: ${mission.he}`);
        card.innerHTML = `
          ${isCurrent ? `<span class="node-player-pin" aria-hidden="true">${activeProfile.avatar}</span>` : ""}
          <span class="mission-num-badge">${mission.number}</span>
          <span class="mission-state-icon" aria-hidden="true">${isCompleted ? "✅" : isCurrent ? "▶️" : "⭐".repeat(Math.min(3, Math.ceil(mission.difficulty / 2)))}</span>
          <span class="mission-emoji" aria-hidden="true">${mission.emoji}</span>
          <span class="mission-picture-strip" aria-hidden="true">${previewPics}</span>
          <div class="mission-mini-bar">
            <div class="mission-mini-fill" style="width:${pct}%"></div>
          </div>
          <span class="mission-stage-chip">${doneStages}/${mission.totalStages}</span>
        `;
        card.addEventListener("click", () => {
          Speech.playPop();
          openMission(idx, true);
        });
        rowEl.appendChild(card);
      });

      missionsGrid.appendChild(rowEl);
    });

    requestAnimationFrame(() => drawMissionsSnakeSvg());
  }

  window.addEventListener("resize", () => {
    if (!homeScreen.classList.contains("hidden")) {
      drawMissionsSnakeSvg();
    }
  });

  function renderStageSnake(mission) {
    if (!stageSnakeTrack) return;
    const topic = getTopicForMission(mission);
    const activeProfile = Storage.getActiveProfile();
    stageSnakeTrack.innerHTML = "";

    for (let i = 0; i < mission.totalStages; i++) {
      if (i > 0) {
        const link = document.createElement("span");
        link.className = `stage-link ${i <= currentStageIndex ? "done" : ""}`;
        stageSnakeTrack.appendChild(link);
      }

      const isDone = i < currentStageIndex;
      const isCurrent = i === currentStageIndex;
      const isLast = i === mission.totalStages - 1;
      const wordPic = topic.words[i % topic.words.length].emoji;

      const dot = document.createElement("span");
      dot.className = `stage-dot ${i % 2 === 0 ? "wave-up" : "wave-down"} ${isDone ? "done" : ""} ${isCurrent ? "current" : ""} ${isLast && !isDone && !isCurrent ? "goal" : ""}`;
      dot.textContent = isCurrent ? activeProfile.avatar : isDone ? "⭐" : isLast ? "🎁" : wordPic;
      dot.setAttribute("aria-label", `שלב ${i + 1}`);
      stageSnakeTrack.appendChild(dot);

      if (isCurrent && stageSnakeScroll) {
        requestAnimationFrame(() => {
          dot.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        });
      }
    }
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
    renderStageSnake(mission);
  }

  function openMission(idx, announceIntro = true) {
    clearTimeout(nextMissionTimer);
    missionCompleteOverlay.classList.add("hidden");

    activeMissionIdx = idx % missions.length;
    const mission = getActiveMission();
    state.currentMissionIndex = activeMissionIdx;
    state.lastTopicId = mission.topicId;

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

  function getOptionCountForStage(mission, stageIdx) {
    const [minOpt, maxOpt] = mission.optionRange || [3, 4];
    const progressRatio = stageIdx / Math.max(1, mission.totalStages - 1);
    if (progressRatio < 0.45) return minOpt;
    return maxOpt;
  }

  function getWordPoolForMission(mission) {
    const topic = getTopicForMission(mission);
    if (mission.number === 10) {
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

    nextMissionTimer = setTimeout(goNext, state.soundEnabled ? 5200 : 3000);
  }

  // ===== מערכת פרופילי שחקנים ושמות משתמש =====
  function renderAvatarPicker() {
    avatarPickerGrid.innerHTML = "";
    Storage.AVATARS.forEach((av) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `avatar-choice ${av === selectedAvatar ? "selected" : ""}`;
      btn.textContent = av;
      btn.addEventListener("click", () => {
        Speech.playPop();
        selectedAvatar = av;
        renderAvatarPicker();
      });
      avatarPickerGrid.appendChild(btn);
    });
  }

  function renderProfilesList() {
    const profiles = Storage.getProfiles();
    const active = Storage.getActiveProfile();
    profilesList.innerHTML = "";

    profiles.forEach((p) => {
      const isActive = p.id === active.id;
      const row = document.createElement("div");
      row.className = `player-row ${isActive ? "active" : ""}`;

      const selectBtn = document.createElement("button");
      selectBtn.type = "button";
      selectBtn.className = "player-select-btn";
      selectBtn.innerHTML = `
        <span class="player-avatar-big" aria-hidden="true">${p.avatar}</span>
        <span class="player-info">
          <span class="player-name">${escapeHtml(p.name)} ${isActive ? "✅" : ""}</span>
          <span class="player-stats-line">
            <span>⭐ ${p.progress.stars || 0}</span>
            <span>🎯 ${(p.progress.completedMissions || []).length}/${missions.length}</span>
          </span>
        </span>
      `;
      selectBtn.addEventListener("click", () => {
        Speech.playPop();
        selectProfile(p.id);
      });

      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "player-edit-btn";
      editBtn.setAttribute("aria-label", `ערוך את ${p.name}`);
      editBtn.textContent = "✏️";
      editBtn.addEventListener("click", () => {
        Speech.playPop();
        openProfileForm(p);
      });

      row.appendChild(selectBtn);
      row.appendChild(editBtn);
      profilesList.appendChild(row);
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function openProfilesModal() {
    Speech.playPop();
    profileForm.classList.add("hidden");
    openNewProfileFormBtn.classList.remove("hidden");
    profileFormError.classList.add("hidden");
    renderProfilesList();
    profilesModal.classList.remove("hidden");
  }

  function closeProfilesModal() {
    Speech.playPop();
    profilesModal.classList.add("hidden");
  }

  function openProfileForm(profileToEdit = null) {
    editingProfileId = profileToEdit ? profileToEdit.id : null;
    selectedAvatar = profileToEdit
      ? profileToEdit.avatar
      : Storage.AVATARS[Storage.getProfiles().length % Storage.AVATARS.length];
    profileNameInput.value = profileToEdit ? profileToEdit.name : "";
    profileFormError.classList.add("hidden");
    renderAvatarPicker();

    openNewProfileFormBtn.classList.add("hidden");
    profileForm.classList.remove("hidden");
    setTimeout(() => profileNameInput.focus(), 50);

    if (profileToEdit) {
      Speech.speakHebrew("בחר דמות חדשה או שנה את שם המשתמש שלך, ואז לחץ על שמור.");
    } else {
      Speech.speakHebrew("בחר דמות וכתוב שם משתמש חדש, כדי לשמור את הכוכבים שלך בנפרד.");
    }
  }

  function selectProfile(profileId) {
    const switched = Storage.switchProfile(profileId);
    if (!switched) return;
    state = Storage.loadState();
    if (state.currentMissionIndex >= missions.length) {
      state.currentMissionIndex = 0;
    }
    activeMissionIdx = state.currentMissionIndex;
    Speech.setEnabled(state.soundEnabled);
    profilesModal.classList.add("hidden");
    renderHome();
    Speech.speakHebrew(`שלום ${switched.name}! ממשיכים בדיוק מהמקום שבו עצרת!`);
  }

  function showProfileFormError(heMsg) {
    profileFormError.textContent = heMsg;
    profileFormError.classList.remove("hidden");
    Speech.playTryAgain();
    Speech.speakHebrew(heMsg);
  }

  profileForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = profileNameInput.value.trim();
    if (!name) {
      showProfileFormError("צריך לכתוב שם משתמש קודם!");
      return;
    }

    const res = editingProfileId
      ? Storage.updateProfile(editingProfileId, name, selectedAvatar)
      : Storage.createProfile(name, selectedAvatar);

    if (!res.ok) {
      if (res.reason === "duplicate") {
        showProfileFormError("שם המשתמש הזה כבר קיים, בחר שם אחר!");
      } else {
        showProfileFormError("לא הצלחנו לשמור את השם, נסה שוב.");
      }
      return;
    }

    Speech.playSuccess();
    state = Storage.loadState();
    activeMissionIdx = state.currentMissionIndex || 0;
    Speech.setEnabled(state.soundEnabled);
    profilesModal.classList.add("hidden");
    renderHome();
    Speech.speakHebrew(`ברוך הבא ${res.profile.name}! כל ההישגים והכוכבים שלך יישמרו תחת השם שלך.`);
  });

  // תמיכה אופציונלית בהכתבת השם בקול אם הדפדפן תומך
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SpeechRec) {
    voiceNameBtn.classList.remove("hidden");
    voiceNameBtn.addEventListener("click", () => {
      Speech.playPop();
      try {
        const rec = new SpeechRec();
        rec.lang = "he-IL";
        rec.interimResults = false;
        rec.maxAlternatives = 1;
        voiceNameBtn.textContent = "🔴";
        rec.onresult = (ev) => {
          const spoken = ev.results && ev.results[0] && ev.results[0][0] ? ev.results[0][0].transcript : "";
          if (spoken) profileNameInput.value = spoken.trim().slice(0, 18);
        };
        rec.onend = () => {
          voiceNameBtn.textContent = "🎤";
        };
        rec.onerror = () => {
          voiceNameBtn.textContent = "🎤";
        };
        rec.start();
      } catch (e) {
        voiceNameBtn.textContent = "🎤";
      }
    });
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
    const profile = Storage.getActiveProfile();
    if (!homeScreen.classList.contains("hidden")) {
      const cur = missions[state.currentMissionIndex] || missions[0];
      Speech.speakHebrew(`שלום ${profile.name}! יש כאן עשר משימות מדורגות באנגלית. לחץ על הכפתור הירוק כדי להמשיך במשימה מספר ${cur.number}, בנושא ${cur.he}.`);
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

  profileSwitcherBtn.addEventListener("click", openProfilesModal);
  closeProfilesBtn.addEventListener("click", closeProfilesModal);
  profilesModal.addEventListener("click", (e) => {
    if (e.target === profilesModal) closeProfilesModal();
  });
  profilesHelpBtn.addEventListener("click", () => {
    Speech.playPop();
    Speech.speakHebrew("כאן אפשר לבחור שחקן, לערוך את השם שלך, או להוסיף שחקן חדש עם שם משתמש משלו.");
  });
  openNewProfileFormBtn.addEventListener("click", () => {
    Speech.playPop();
    openProfileForm(null);
  });
  cancelProfileFormBtn.addEventListener("click", () => {
    Speech.playPop();
    profileForm.classList.add("hidden");
    openNewProfileFormBtn.classList.remove("hidden");
    profileFormError.classList.add("hidden");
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
