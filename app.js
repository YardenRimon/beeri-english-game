// בקר 6 משימות שונות ומותאמות לכיתה א' + פרופילי שחקנים + נחש תמונות + מסך מלא + סבבים חדשים
(function () {
  const {
    topics,
    missions,
    achievements,
    listeningSentencesWaves,
    phonicsWaves,
    comboListeningWaves,
    getTopicWave,
    getAllWordsForRound
  } = window.GAME_DATA;
  const Storage = window.GameStorage;
  const Speech = window.GameSpeech;

  let state = Storage.loadState();
  if (state.currentMissionIndex >= missions.length) {
    state.currentMissionIndex = 0;
  }

  let activeMissionIdx = state.currentMissionIndex;
  let activeMode = "mission";
  let activeExploreTopicIdx = 0;
  let currentStageIndex = 0;
  let currentQuizTarget = null;
  let currentChallenge = null;
  let quizLocked = false;
  let toastTimer = null;
  let nextMissionTimer = null;
  let stageSpeakTimer = null;
  let lastReplayClickAt = 0;

  let editingProfileId = null;
  let selectedAvatar = Storage.AVATARS[0];
  let resetConfirmArmed = false;
  let resetConfirmTimer = null;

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
  const fullscreenBtn = document.getElementById("fullscreenBtn");
  const starsCount = document.getElementById("starsCount");
  const topLetterRangeBtn = document.getElementById("topLetterRangeBtn");
  const topLetterRangeText = document.getElementById("topLetterRangeText");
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
  const exploreTopicTabs = document.getElementById("exploreTopicTabs");
  const exploreGrid = document.getElementById("exploreGrid");
  const quizReplayBtn = document.getElementById("quizReplayBtn");
  const phonicsRangeBtn = document.getElementById("phonicsRangeBtn");
  const challengeModeBadge = document.getElementById("challengeModeBadge");
  const quizStreakBadge = document.getElementById("quizStreakBadge");
  const yesNoSpotlight = document.getElementById("yesNoSpotlight");
  const quizOptionsGrid = document.getElementById("quizOptionsGrid");

  const letterRangeModal = document.getElementById("letterRangeModal");
  const letterRangeTitle = document.getElementById("letterRangeTitle");
  const letterRangeHelpBtn = document.getElementById("letterRangeHelpBtn");
  const closeLetterRangeBtn = document.getElementById("closeLetterRangeBtn");
  const letterPickerGrid = document.getElementById("letterPickerGrid");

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
  const resetProgressBtn = document.getElementById("resetProgressBtn");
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

  function getMissionRound(mission) {
    const val = state.missionRounds && state.missionRounds[mission.id];
    if (typeof val === "number" && val >= 1) return val;
    return 1;
  }

  function getTopicForUnifiedStage(stageIdx) {
    return topics[stageIdx % topics.length] || topics[0];
  }

  function getSavedStages(mission) {
    const val = state.missionStageProgress[mission.id];
    if (typeof val === "number" && val >= 0) {
      return Math.min(val, mission.totalStages);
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
    updatePhonicsRangeLabel();

    const currentM = missions[state.currentMissionIndex] || missions[0];
    const doneStages = getSavedStages(currentM);
    const roundNum = getMissionRound(currentM);
    continueMissionEmoji.textContent = currentM.emoji;
    continueMissionMeta.textContent =
      roundNum > 1
        ? `#${currentM.number} 🔄${roundNum} • ${doneStages}/${currentM.totalStages}`
        : `#${currentM.number} • ${doneStages}/${currentM.totalStages}`;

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
    if (word.numBadge) {
      return `<span class="num-visual-badge" aria-hidden="true">${word.emoji}</span>`;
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
        const edgeOffset = curr.x < wrapRect.width / 2 ? -55 : 55;
        const ctrlX = Math.max(18, Math.min(wrapRect.width - 18, prev.x + edgeOffset));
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
    clearTimeout(stageSpeakTimer);
    missionCompleteOverlay.classList.add("hidden");
    homeScreen.classList.remove("hidden");
    missionScreen.classList.add("hidden");
    homeBtn.classList.add("hidden");
    updateHud();

    const activeProfile = Storage.getActiveProfile();
    missionsGrid.innerHTML = "";

    // נחש מתפתל של 6 המשימות השונות: שורה 1 (1->2->3) ושורה 2 הפוכה (4->5->6)
    const rowGroups = [
      { items: [0, 1, 2], reverse: false },
      { items: [3, 4, 5], reverse: true }
    ];

    rowGroups.forEach((group) => {
      const rowEl = document.createElement("div");
      rowEl.className = `snake-row ${group.reverse ? "reverse" : ""}`;

      group.items.forEach((idx) => {
        const mission = missions[idx];
        if (!mission) return;
        const roundNum = getMissionRound(mission);
        const doneStages = getSavedStages(mission);
        const isCompletedOnce = state.completedMissions.includes(mission.id);
        const isCurrent = idx === state.currentMissionIndex;
        const pct = Math.round((doneStages / mission.totalStages) * 100);
        const previewPics =
          mission.type === "phonics"
            ? getStrictPhonicsPool(roundNum).slice(0, 3).map((w) => w.emoji).join(" ")
            : (mission.previewPics || [mission.emoji]).join(" ");

        const card = document.createElement("button");
        card.type = "button";
        card.dataset.missionIdx = String(idx);
        card.className = `mission-node ${isCurrent ? "current" : ""} ${isCompletedOnce ? "completed" : ""}`;
        card.style.background = mission.bg;
        card.setAttribute("aria-label", `משימה ${mission.number}: ${mission.he} סבב ${roundNum}`);
        card.innerHTML = `
          ${isCurrent ? `<span class="node-player-pin" aria-hidden="true">${activeProfile.avatar}</span>` : ""}
          <span class="mission-num-badge">${mission.number}</span>
          <span class="mission-state-icon" aria-hidden="true">${isCompletedOnce ? "✅" : isCurrent ? "▶️" : "⭐".repeat(Math.min(3, Math.ceil(mission.difficulty / 2)))}</span>
          <span class="mission-emoji" aria-hidden="true">${mission.emoji}</span>
          <span class="mission-picture-strip" aria-hidden="true">${mission.type === "phonics" ? `A–${getMaxPhonicsLetter()} • ${previewPics}` : previewPics}</span>
          ${roundNum > 1 ? `<span class="mission-round-pill">🔄${roundNum}</span>` : ""}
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
      const stepPic = mission.isUnified
        ? getTopicForUnifiedStage(i).emoji
        : mission.type === "phonics"
          ? (() => {
              const p = getStrictPhonicsPool(getMissionRound(mission));
              return p.length ? p[i % p.length].letter : mission.emoji;
            })()
          : (mission.previewPics && mission.previewPics[i % mission.previewPics.length]) || mission.emoji;

      const dot = document.createElement("span");
      dot.className = `stage-dot ${i % 2 === 0 ? "wave-up" : "wave-down"} ${isDone ? "done" : ""} ${isCurrent ? "current" : ""} ${isLast && !isDone && !isCurrent ? "goal" : ""}`;
      dot.textContent = isCurrent ? activeProfile.avatar : isDone ? "⭐" : isLast ? "🎁" : stepPic;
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
    const roundNum = getMissionRound(mission);
    if (mission.isUnified) {
      const stageTopic = getTopicForUnifiedStage(currentStageIndex);
      missionBanner.style.background = stageTopic.bg;
      activeMissionEmoji.textContent = `${mission.emoji} ${stageTopic.emoji}`;
    } else {
      missionBanner.style.background = mission.bg;
      activeMissionEmoji.textContent = mission.emoji;
    }
    activeMissionNum.textContent = roundNum > 1 ? `#${mission.number} 🔄${roundNum}` : `#${mission.number}`;
    activeMissionDiff.textContent = "⭐".repeat(mission.difficulty);

    const shownStage = Math.min(currentStageIndex + 1, mission.totalStages);
    stageCounterPill.textContent = `${shownStage} / ${mission.totalStages}`;
    const pct = Math.round((currentStageIndex / mission.totalStages) * 100);
    stageProgressFill.style.width = `${pct}%`;
    renderStageSnake(mission);
  }

  function openMission(idx, announceIntro = true) {
    clearTimeout(nextMissionTimer);
    clearTimeout(stageSpeakTimer);
    missionCompleteOverlay.classList.add("hidden");

    activeMissionIdx = idx % missions.length;
    const mission = getActiveMission();
    state.currentMissionIndex = activeMissionIdx;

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
      Speech.speakHebrew("מצב הקשבה! בחר נושא ולחץ על כל תמונה כדי לשמוע איך אומרים אותה באנגלית.");
    } else {
      startStage(false);
    }
  }

  function renderExplore() {
    const mission = getActiveMission();
    const roundNum = getMissionRound(mission);

    // בתוך משימת הצלילים (משימה 3): מציגים להקשבה אך ורק את האותיות שנבחרו (למשל A–D)!
    if (mission.type === "phonics") {
      if (exploreTopicTabs) {
        exploreTopicTabs.innerHTML = "";
        exploreTopicTabs.classList.add("hidden");
      }
      const allowedPhonics = getStrictPhonicsPool(roundNum);
      exploreGrid.innerHTML = "";
      allowedPhonics.forEach((word) => {
        const isMastered = state.masteredWords.includes(word.id);
        const isDiscovered = state.discoveredWords.includes(word.id);

        const card = document.createElement("button");
        card.type = "button";
        card.className = "word-card";
        card.setAttribute("aria-label", `${word.letter} - ${word.he}`);
        card.innerHTML = `
          <span class="card-sound-badge" aria-hidden="true">🔊</span>
          <span class="card-badges" aria-hidden="true">${isMastered ? "⭐" : isDiscovered ? "✨" : ""}</span>
          ${renderVisualWord(word)}
          <span class="word-letter-tag" aria-hidden="true">${word.letter}</span>
        `;

        card.addEventListener("click", () => {
          Speech.playPop();
          Speech.speakPhonicsExplore(word.letter, word.en, word.he);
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
      return;
    }

    if (exploreTopicTabs) {
      exploreTopicTabs.innerHTML = "";
      exploreTopicTabs.classList.remove("hidden");
      topics.forEach((t, idx) => {
        const tab = document.createElement("button");
        tab.type = "button";
        tab.className = `explore-tab-btn ${idx === activeExploreTopicIdx ? "active" : ""}`;
        tab.setAttribute("aria-label", t.he);
        tab.textContent = t.emoji;
        tab.addEventListener("click", () => {
          Speech.playPop();
          activeExploreTopicIdx = idx;
          renderExplore();
          Speech.speakHebrew(`נושא ${t.he}`);
        });
        exploreTopicTabs.appendChild(tab);
      });
    }

    const topicForExplore = topics[activeExploreTopicIdx] || topics[0];
    const waveWords = getTopicWave(topicForExplore, roundNum - 1);
    exploreGrid.innerHTML = "";
    waveWords.forEach((word) => {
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

  function speakCurrentChallenge(announceIntro) {
    const mission = getActiveMission();
    const roundNum = getMissionRound(mission);
    if (!currentChallenge) return;

    const introHe =
      roundNum > 1
        ? `סבב חדש מספר ${roundNum}! ${mission.introHe}`
        : mission.introHe;

    if (currentChallenge.type === "listening" || currentChallenge.type === "combo") {
      if (announceIntro) {
        Speech.speakCustomIntroAndPrompt(introHe, [
          { text: currentChallenge.enSentence, lang: "en-US", rate: 0.8, pauseAfter: 160 }
        ]);
      } else {
        Speech.speakListeningSentence(currentChallenge.enSentence);
      }
      return;
    }

    if (currentChallenge.type === "phonics") {
      if (announceIntro) {
        Speech.speakCustomIntroAndPrompt(introHe, [
          { text: "איזו תמונה מתחילה באות", lang: "he-IL", rate: 0.95, pauseAfter: 280 },
          { text: currentChallenge.letter, lang: "en-US", rate: 0.88, pauseAfter: 160 }
        ]);
      } else {
        Speech.speakPhonicsPrompt(currentChallenge.letter);
      }
      return;
    }

    if (currentChallenge.type === "yesno") {
      const t = currentChallenge.targets[0];
      if (announceIntro) {
        Speech.speakCustomIntroAndPrompt(introHe, [
          { text: "האם זה", lang: "he-IL", rate: 0.94, pauseAfter: 280 },
          { text: t.en, lang: "en-US", rate: 0.82, pauseAfter: 160 }
        ]);
      } else {
        Speech.speakYesNoEnglish(t.en);
      }
      return;
    }

    if (currentChallenge.type === "double") {
      const [t1, t2] = currentChallenge.targets;
      if (announceIntro) {
        Speech.speakCustomIntroAndPrompt(introHe, [
          { text: t1.en, lang: "en-US", rate: 0.82, pauseAfter: 260 },
          { text: "וגם", lang: "he-IL", rate: 0.94, pauseAfter: 220 },
          { text: t2.en, lang: "en-US", rate: 0.82, pauseAfter: 140 }
        ]);
      } else {
        Speech.speakDoublePrompt(t1.en, t2.en);
      }
      return;
    }

    // find_word (משימה 1 — כל הנושאים מאוחדים)
    const t = currentChallenge.targets[0];
    if (announceIntro) {
      Speech.speakCustomIntroAndPrompt(introHe, [
        { text: "איפה התמונה של", lang: "he-IL", rate: 0.94, pauseAfter: 300 },
        { text: t.en, lang: "en-US", rate: 0.82, pauseAfter: 160 }
      ]);
    } else {
      Speech.speakQuizPrompt(t.en);
    }
  }

  function getMaxPhonicsLetter() {
    const val = state.maxPhonicsLetter;
    return typeof val === "string" && /^[B-Z]$/.test(val) ? val : "Z";
  }

  // מחזיר אך ורק אותיות ומילים שבתוך הטווח המסומן (מ-A ועד האות המקסימלית שנבחרה — ללא אף אות אחרת!)
  function getStrictPhonicsPool(roundNum = 1) {
    const fullWave = phonicsWaves[(Math.max(1, roundNum) - 1) % phonicsWaves.length];
    const maxCode = getMaxPhonicsLetter().charCodeAt(0);
    return fullWave.filter((w) => {
      const code = w.letter.charCodeAt(0);
      return code >= 65 && code <= maxCode;
    });
  }

  function updatePhonicsRangeLabel() {
    const maxL = getMaxPhonicsLetter();
    if (phonicsRangeBtn) phonicsRangeBtn.textContent = `🔤 A–${maxL}`;
    if (topLetterRangeText) topLetterRangeText.textContent = `A–${maxL}`;
    if (letterRangeTitle) letterRangeTitle.textContent = `A – ${maxL}`;
  }

  function openLetterRangeModal() {
    Speech.playPop();
    const maxL = getMaxPhonicsLetter();
    const maxCode = maxL.charCodeAt(0);
    updatePhonicsRangeLabel();
    letterPickerGrid.innerHTML = "";

    for (let code = 65; code <= 90; code++) {
      const ch = String.fromCharCode(code);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `letter-pick-btn ${code <= maxCode ? "in-range" : ""} ${ch === maxL ? "max-selected" : ""}`;
      btn.textContent = ch;
      btn.setAttribute("aria-label", `עד האות ${ch}`);

      // A תמיד כלולה אוטומטית (מינימום A–B כדי שיהיו לפחות 2 אותיות שונות במשחק)
      if (code < 66) {
        btn.disabled = true;
      } else {
        btn.addEventListener("click", () => {
          Speech.playPop();
          state.maxPhonicsLetter = ch;
          Storage.saveState(state);
          updatePhonicsRangeLabel();
          letterRangeModal.classList.add("hidden");

          if (!homeScreen.classList.contains("hidden")) {
            renderHome();
            Speech.speakLetterRange("מעולה! מעכשיו יופיעו רק האותיות מהאות", ch);
            return;
          }

          const activeM = getActiveMission();
          if (activeM.type === "phonics") {
            currentQuizTarget = null;
            if (activeMode === "explore") {
              renderExplore();
              Speech.speakLetterRange("מעולה! עכשיו מופיעות רק האותיות מהאות", ch);
            } else {
              // מרענן מיד את השלב כך שאף אות מחוץ לטווח לא נשארת על המסך אפילו לרגע!
              startStage(false);
            }
          } else {
            Speech.speakLetterRange("מעולה! במשימת האותיות יופיעו רק האותיות מהאות", ch);
          }
        });
      }

      letterPickerGrid.appendChild(btn);
    }

    letterRangeModal.classList.remove("hidden");
  }

  function closeLetterRangeModal() {
    Speech.playPop();
    letterRangeModal.classList.add("hidden");
  }

  function startStage(announceIntro) {
    quizLocked = false;
    const mission = getActiveMission();
    const roundNum = getMissionRound(mission);
    updateMissionBanner();
    updatePhonicsRangeLabel();

    yesNoSpotlight.classList.add("hidden");
    yesNoSpotlight.innerHTML = "";
    challengeModeBadge.classList.add("hidden");
    if (phonicsRangeBtn) phonicsRangeBtn.classList.toggle("hidden", mission.type !== "phonics");
    quizOptionsGrid.innerHTML = "";
    quizOptionsGrid.classList.remove("cols-3");

    if (mission.type === "listening") {
      const wave = listeningSentencesWaves[(roundNum - 1) % listeningSentencesWaves.length];
      const item = wave[currentStageIndex % wave.length];
      const options = shuffle([item.target, ...item.distractors]);

      currentQuizTarget = item.target;
      currentChallenge = {
        type: "listening",
        enSentence: item.enSentence,
        targets: [item.target],
        foundIds: []
      };

      challengeModeBadge.textContent = "👂 EN";
      challengeModeBadge.classList.remove("hidden");

      options.forEach((word) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-option";
        btn.setAttribute("aria-label", word.he);
        btn.innerHTML = renderVisualWord(word);
        btn.addEventListener("click", () => handleSinglePick(word, btn));
        quizOptionsGrid.appendChild(btn);
      });
    } else if (mission.type === "phonics") {
      // סינון קשיח: אך ורק אותיות מ-A ועד האות שנבחרה — לעולם לא מוסיף אותיות שלא סומנו!
      const pool = getStrictPhonicsPool(roundNum);
      const candidates = pool.filter((w) => !currentQuizTarget || w.letter !== currentQuizTarget.letter);
      const item =
        candidates[Math.floor(Math.random() * candidates.length)] ||
        pool[currentStageIndex % pool.length];

      // מסיחים אך ורק מתוך pool (אותיות A..maxLetter) ובלי להתנגש באות או בצליל פותח!
      const safeDistractors = pool.filter(
        (w) => w.letter !== item.letter && w.soundGroup !== item.soundGroup
      );
      const optionCount = Math.min(4, safeDistractors.length + 1);
      const distractors = shuffle(safeDistractors).slice(0, optionCount - 1);
      const options = shuffle([item, ...distractors]);

      currentQuizTarget = item;
      currentChallenge = {
        type: "phonics",
        letter: item.letter,
        heSound: item.heSound,
        targets: [item],
        foundIds: []
      };

      challengeModeBadge.textContent = `🔤 ${item.letter}`;
      challengeModeBadge.classList.remove("hidden");
      yesNoSpotlight.innerHTML = `<span class="phonics-letter-badge" aria-hidden="true">${item.letter}</span>`;
      yesNoSpotlight.classList.remove("hidden");

      options.forEach((word) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-option";
        btn.setAttribute("aria-label", word.he);
        btn.innerHTML = renderVisualWord(word);
        btn.addEventListener("click", () => handleSinglePick(word, btn));
        quizOptionsGrid.appendChild(btn);
      });
    } else if (mission.type === "yesno") {
      const pool = getAllWordsForRound(roundNum - 1);
      const spokenWord = pool[Math.floor(Math.random() * pool.length)];
      const isMatch = Math.random() < 0.55;
      const others = pool.filter((w) => w.id !== spokenWord.id);
      const shownWord = isMatch ? spokenWord : others[Math.floor(Math.random() * others.length)];

      currentQuizTarget = spokenWord;
      currentChallenge = {
        type: "yesno",
        targets: [spokenWord],
        foundIds: [],
        shownWord,
        isMatch
      };

      challengeModeBadge.textContent = "✅ / ❌";
      challengeModeBadge.classList.remove("hidden");
      yesNoSpotlight.innerHTML = renderVisualWord(shownWord);
      yesNoSpotlight.classList.remove("hidden");

      const yesBtn = document.createElement("button");
      yesBtn.type = "button";
      yesBtn.className = "quiz-option yes-btn";
      yesBtn.setAttribute("aria-label", "נכון");
      yesBtn.textContent = "✅";
      yesBtn.addEventListener("click", () => handleYesNoPick(true, yesBtn));

      const noBtn = document.createElement("button");
      noBtn.type = "button";
      noBtn.className = "quiz-option no-btn";
      noBtn.setAttribute("aria-label", "לא נכון");
      noBtn.textContent = "❌";
      noBtn.addEventListener("click", () => handleYesNoPick(false, noBtn));

      quizOptionsGrid.appendChild(yesBtn);
      quizOptionsGrid.appendChild(noBtn);
    } else if (mission.type === "double") {
      const pool = shuffle(getAllWordsForRound(roundNum - 1));
      const t1 = pool[0];
      const t2 = pool[1];
      const optionCount = currentStageIndex >= 5 ? 6 : 4;
      const distractors = pool.slice(2, optionCount);
      const options = shuffle([t1, t2, ...distractors]);

      currentQuizTarget = t1;
      currentChallenge = {
        type: "double",
        targets: [t1, t2],
        foundIds: []
      };

      challengeModeBadge.textContent = "✌️ 0/2";
      challengeModeBadge.classList.remove("hidden");
      quizOptionsGrid.classList.toggle("cols-3", options.length >= 5);

      options.forEach((word) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-option";
        btn.setAttribute("aria-label", word.he);
        btn.innerHTML = renderVisualWord(word);
        btn.addEventListener("click", () => handleDoublePick(word, btn));
        quizOptionsGrid.appendChild(btn);
      });
    } else if (mission.type === "combo") {
      const wave = comboListeningWaves[(roundNum - 1) % comboListeningWaves.length];
      const item = wave[currentStageIndex % wave.length];
      const options = shuffle([item.target, ...item.distractors]);

      currentQuizTarget = item.target;
      currentChallenge = {
        type: "combo",
        enSentence: item.enPhrase,
        targets: [item.target],
        foundIds: []
      };

      challengeModeBadge.textContent = "👑 EN";
      challengeModeBadge.classList.remove("hidden");

      options.forEach((word) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-option";
        btn.setAttribute("aria-label", word.he);
        btn.innerHTML = renderVisualWord(word);
        btn.addEventListener("click", () => handleSinglePick(word, btn));
        quizOptionsGrid.appendChild(btn);
      });
    } else {
      // משימה 1 המאוחדת: "מצא את המילה" מכל הנושאים, בקושי עולה מ-2 עד 6 תמונות
      const stageTopic = getTopicForUnifiedStage(currentStageIndex);
      const pool = getTopicWave(stageTopic, roundNum - 1);
      const candidates = pool.filter((w) => !currentQuizTarget || w.id !== currentQuizTarget.id);
      const target = candidates[Math.floor(Math.random() * candidates.length)] || pool[0];

      let optionCount = 2;
      if (currentStageIndex >= 3) optionCount = 3;
      if (currentStageIndex >= 7) optionCount = 4;
      if (currentStageIndex >= 12) optionCount = 6;
      optionCount = Math.min(optionCount, pool.length);

      const distractors = shuffle(pool.filter((w) => w.id !== target.id)).slice(0, optionCount - 1);
      const options = shuffle([target, ...distractors]);

      currentQuizTarget = target;
      currentChallenge = {
        type: "find",
        targets: [target],
        foundIds: []
      };

      quizOptionsGrid.classList.toggle("cols-3", options.length >= 5);
      options.forEach((word) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-option";
        btn.setAttribute("aria-label", word.he);
        btn.innerHTML = renderVisualWord(word);
        btn.addEventListener("click", () => handleSinglePick(word, btn));
        quizOptionsGrid.appendChild(btn);
      });
    }

    clearTimeout(stageSpeakTimer);
    if (announceIntro) {
      speakCurrentChallenge(true);
    } else {
      stageSpeakTimer = setTimeout(() => {
        if (activeMode === "mission" && !missionScreen.classList.contains("hidden")) {
          speakCurrentChallenge(false);
        }
      }, 200);
    }
  }

  function completeCurrentStage(masteredWordList, spokenEn, spokenHe) {
    const mission = getActiveMission();
    quizLocked = true;
    Speech.playSuccess();

    state.stars += 2;
    state.streak += 1;
    if (state.streak > state.bestStreak) {
      state.bestStreak = state.streak;
    }
    masteredWordList.forEach((w) => {
      if (w && w.id && !state.masteredWords.includes(w.id)) {
        state.masteredWords.push(w.id);
      }
    });

    currentStageIndex += 1;
    state.missionStageProgress[mission.id] = currentStageIndex;
    updateMissionBanner();

    const missionFinished = currentStageIndex >= mission.totalStages;
    if (missionFinished) {
      stageProgressFill.style.width = "100%";
      if (!state.completedMissions.includes(mission.id)) {
        state.completedMissions.push(mission.id);
      }
      const prevRound = getMissionRound(mission);
      if (!state.missionRounds) state.missionRounds = {};
      state.missionRounds[mission.id] = prevRound + 1;
      state.missionStageProgress[mission.id] = 0;

      state.stars += mission.bonusStars;
      const nextIdx = (activeMissionIdx + 1) % missions.length;
      state.currentMissionIndex = nextIdx;
      persist();

      setTimeout(() => showMissionCompleteAndAutoAdvance(mission, nextIdx), 550);
    } else {
      persist();
      if (currentChallenge && currentChallenge.type === "phonics") {
        Speech.speakPhonicsSuccess(currentChallenge.letter, spokenEn, spokenHe, () => {
          if (activeMode === "mission" && !missionScreen.classList.contains("hidden")) {
            startStage(false);
          }
        });
      } else {
        Speech.speakQuizSuccess(spokenEn, spokenHe, () => {
          if (activeMode === "mission" && !missionScreen.classList.contains("hidden")) {
            startStage(false);
          }
        });
      }
    }
  }

  function handleSinglePick(pickedWord, btnEl) {
    if (quizLocked || !currentChallenge) return;
    const target = currentChallenge.targets[0];
    if (pickedWord.id === target.id) {
      btnEl.classList.add("correct");
      const sayEn = currentChallenge.enSentence || pickedWord.en;
      completeCurrentStage([pickedWord], sayEn, pickedWord.he);
    } else {
      btnEl.classList.add("wrong");
      Speech.playTryAgain();
      state.streak = 0;
      persist();
      setTimeout(() => {
        btnEl.classList.remove("wrong");
        if (activeMode === "mission" && !missionScreen.classList.contains("hidden")) {
          speakCurrentChallenge(false);
        }
      }, 500);
    }
  }

  function handleDoublePick(pickedWord, btnEl) {
    if (quizLocked || !currentChallenge) return;
    const isTarget = currentChallenge.targets.some((t) => t.id === pickedWord.id);
    if (isTarget) {
      if (currentChallenge.foundIds.includes(pickedWord.id)) return;
      currentChallenge.foundIds.push(pickedWord.id);
      btnEl.classList.add("picked-one");
      challengeModeBadge.textContent = `✌️ ${currentChallenge.foundIds.length}/2`;

      if (currentChallenge.foundIds.length >= 2) {
        btnEl.classList.add("correct");
        completeCurrentStage(currentChallenge.targets, pickedWord.en, pickedWord.he);
      } else {
        Speech.playPop();
        const remaining = currentChallenge.targets.find((t) => !currentChallenge.foundIds.includes(t.id));
        if (remaining) {
          Speech.speakDoubleNext(remaining.en);
        }
      }
    } else {
      btnEl.classList.add("wrong");
      Speech.playTryAgain();
      state.streak = 0;
      persist();
      setTimeout(() => {
        btnEl.classList.remove("wrong");
        if (activeMode === "mission" && !missionScreen.classList.contains("hidden")) {
          speakCurrentChallenge(false);
        }
      }, 500);
    }
  }

  function handleYesNoPick(pickedYes, btnEl) {
    if (quizLocked || !currentChallenge) return;
    const isRight = pickedYes === currentChallenge.isMatch;
    if (isRight) {
      btnEl.classList.add("correct");
      const w = currentChallenge.shownWord;
      completeCurrentStage([w], w.en, w.he);
    } else {
      btnEl.classList.add("wrong");
      Speech.playTryAgain();
      state.streak = 0;
      persist();
      setTimeout(() => {
        btnEl.classList.remove("wrong");
        if (activeMode === "mission" && !missionScreen.classList.contains("hidden")) {
          speakCurrentChallenge(false);
        }
      }, 500);
    }
  }

  function showMissionCompleteAndAutoAdvance(finishedMission, nextIdx) {
    const nextMission = missions[nextIdx];
    const nextRound = getMissionRound(nextMission);
    const hasNext = activeMissionIdx + 1 < missions.length;

    Speech.playTrophy();
    celebrateEmoji.textContent = finishedMission.emoji;
    celebrateBonus.textContent = `+${finishedMission.bonusStars} ⭐`;
    nextMissionPreview.textContent =
      nextRound > 1
        ? `⏭️ ${nextMission.emoji} #${nextMission.number} 🔄${nextRound}`
        : `⏭️ ${nextMission.emoji} #${nextMission.number}`;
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

  // ===== פרופילים =====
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

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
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

  function disarmResetButton() {
    resetConfirmArmed = false;
    clearTimeout(resetConfirmTimer);
    if (resetProgressBtn) {
      resetProgressBtn.classList.remove("confirming");
      resetProgressBtn.innerHTML = "<span>🔄</span><span>איפוס הישגים (הפרופילים נשארים)</span>";
    }
  }

  function openProfilesModal() {
    Speech.playPop();
    profileForm.classList.add("hidden");
    openNewProfileFormBtn.classList.remove("hidden");
    profileFormError.classList.add("hidden");
    disarmResetButton();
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
        rec.onend = () => { voiceNameBtn.textContent = "🎤"; };
        rec.onerror = () => { voiceNameBtn.textContent = "🎤"; };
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
      Speech.speakHebrew(`שלום ${profile.name}! יש כאן שש משימות שונות באנגלית לכיתה אָלֶף: מצא את המילה מכל הנושאים, הקשבה למשפטים, צלילי אותיות, נכון או לא נכון, משימה כפולה, ואלוף ההקשבה! לחץ על הכפתור הירוק כדי להתחיל במשימה מספר ${cur.number}.`);
    } else if (activeMode === "explore") {
      Speech.speakHebrew("בחר נושא ולחץ על כל תמונה כדי לשמוע איך אומרים אותה באנגלית.");
    } else if (currentChallenge) {
      speakCurrentChallenge(false);
    }
  }

  // מסך מלא
  function isFullscreen() {
    return Boolean(document.fullscreenElement || document.webkitFullscreenElement);
  }

  function updateFullscreenIcon() {
    if (!fullscreenBtn) return;
    fullscreenBtn.textContent = isFullscreen() ? "🗗" : "⛶";
  }

  function tryEnterFullscreen() {
    if (isFullscreen()) return;
    const el = document.documentElement;
    const req = el.requestFullscreen || el.webkitRequestFullscreen;
    if (typeof req === "function") {
      try {
        const res = req.call(el);
        if (res && typeof res.catch === "function") res.catch(() => {});
      } catch (e) {}
    }
  }

  function toggleFullscreen() {
    Speech.playPop();
    if (isFullscreen()) {
      const exit = document.exitFullscreen || document.webkitExitFullscreen;
      if (typeof exit === "function") {
        try {
          const res = exit.call(document);
          if (res && typeof res.catch === "function") res.catch(() => {});
        } catch (e) {}
      }
    } else {
      tryEnterFullscreen();
    }
  }

  if (fullscreenBtn) {
    fullscreenBtn.addEventListener("click", toggleFullscreen);
    document.addEventListener("fullscreenchange", () => {
      updateFullscreenIcon();
      if (!homeScreen.classList.contains("hidden")) {
        requestAnimationFrame(() => drawMissionsSnakeSvg());
      }
    });
    document.addEventListener("webkitfullscreenchange", () => {
      updateFullscreenIcon();
      if (!homeScreen.classList.contains("hidden")) {
        requestAnimationFrame(() => drawMissionsSnakeSvg());
      }
    });
    updateFullscreenIcon();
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
    disarmResetButton();
    openProfileForm(null);
  });

  if (resetProgressBtn) {
    resetProgressBtn.addEventListener("click", () => {
      Speech.playPop();
      if (!resetConfirmArmed) {
        resetConfirmArmed = true;
        resetProgressBtn.classList.add("confirming");
        resetProgressBtn.innerHTML = "<span>⚠️</span><span>לחץ שוב לאישור איפוס ההישגים</span>";
        Speech.speakHebrew("לחץ שוב אם אתה בטוח שתרצה לאפס את ההישגים לכל השחקנים. הפרופילים והשמות יישארו.");
        clearTimeout(resetConfirmTimer);
        resetConfirmTimer = setTimeout(disarmResetButton, 5000);
        return;
      }

      disarmResetButton();
      Storage.resetAllProgressKeepProfiles();
      state = Storage.loadState();
      activeMissionIdx = 0;
      currentStageIndex = 0;
      profilesModal.classList.add("hidden");
      renderHome();
      Speech.playSuccess();
      Speech.speakHebrew("ההישגים אופסו בהצלחה! כל הפרופילים נשארו, ומתחילים מחדש ממשימה מספר אחת.");
    });
  }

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
    tryEnterFullscreen();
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
    const now = Date.now();
    const isQuickSecondTap = now - lastReplayClickAt < 3500;
    lastReplayClickAt = now;

    // בלחיצה שנייה מהירה על הרמקול במשימות מילה בודדת — משמיע אך ורק את המילה המבודדת באנגלית בצורה הכי ברורה!
    if (
      isQuickSecondTap &&
      currentChallenge &&
      (currentChallenge.type === "find" || currentChallenge.type === "yesno") &&
      currentChallenge.targets[0]
    ) {
      Speech.speakEnglish(currentChallenge.targets[0].en);
    } else {
      speakCurrentChallenge(false);
    }
  });

  if (phonicsRangeBtn) phonicsRangeBtn.addEventListener("click", openLetterRangeModal);
  if (topLetterRangeBtn) topLetterRangeBtn.addEventListener("click", openLetterRangeModal);
  if (closeLetterRangeBtn) closeLetterRangeBtn.addEventListener("click", closeLetterRangeModal);
  if (letterRangeModal) {
    letterRangeModal.addEventListener("click", (e) => {
      if (e.target === letterRangeModal) closeLetterRangeModal();
    });
  }
  if (letterRangeHelpBtn) {
    letterRangeHelpBtn.addEventListener("click", () => {
      Speech.playPop();
      Speech.speakLetterRange("בחר עד איזו אות באנגלית תרצה לשחק במשימת הצלילים. עכשיו הטווח הוא מהאות", getMaxPhonicsLetter());
    });
  }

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

  Speech.setEnabled(state.soundEnabled);
  updateHud();
  renderHome();
})();
