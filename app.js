// בקר המשחק הראשי — מותאם לילדי כיתה א' ללא צורך בקריאה, עם שמירה מתמשכת של הישגים
(function () {
  const { topics, achievements } = window.GAME_DATA;
  const Storage = window.GameStorage;
  const Speech = window.GameSpeech;

  let state = Storage.loadState();
  let activeTopic = topics.find((t) => t.id === state.lastTopicId) || topics[0];
  let activeMode = "explore"; // "explore" | "quiz"
  let currentQuizTarget = null;
  let quizLocked = false;
  let toastTimer = null;

  // אלמנטים בדף
  const homeScreen = document.getElementById("homeScreen");
  const topicScreen = document.getElementById("topicScreen");
  const homeBtn = document.getElementById("homeBtn");
  const welcomeVoiceBtn = document.getElementById("welcomeVoiceBtn");
  const mascotSpeakBtn = document.getElementById("mascotSpeakBtn");
  const soundToggleBtn = document.getElementById("soundToggleBtn");
  const starsCount = document.getElementById("starsCount");
  const achievementsBtn = document.getElementById("achievementsBtn");
  const achievementsCount = document.getElementById("achievementsCount");
  const homeMasteredBadge = document.getElementById("homeMasteredBadge");
  const topicsGrid = document.getElementById("topicsGrid");

  const modeExploreBtn = document.getElementById("modeExploreBtn");
  const modeQuizBtn = document.getElementById("modeQuizBtn");
  const exploreView = document.getElementById("exploreView");
  const quizView = document.getElementById("quizView");
  const exploreGrid = document.getElementById("exploreGrid");
  const quizReplayBtn = document.getElementById("quizReplayBtn");
  const quizStreakBadge = document.getElementById("quizStreakBadge");
  const quizOptionsGrid = document.getElementById("quizOptionsGrid");

  const achievementsModal = document.getElementById("achievementsModal");
  const closeAchievementsBtn = document.getElementById("closeAchievementsBtn");
  const achievementsGrid = document.getElementById("achievementsGrid");
  const achievementToast = document.getElementById("achievementToast");
  const toastEmoji = document.getElementById("toastEmoji");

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
    setTimeout(() => Speech.speakHebrew(ach.spokenHe), 350);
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
    const totalWords = topics.reduce((sum, t) => sum + t.words.length, 0);
    homeMasteredBadge.textContent = `✨ ${state.masteredWords.length}/${totalWords}`;
    soundToggleBtn.textContent = state.soundEnabled ? "🔊" : "🔇";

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
    homeScreen.classList.remove("hidden");
    topicScreen.classList.add("hidden");
    homeBtn.classList.add("hidden");
    topicsGrid.innerHTML = "";

    topics.forEach((topic) => {
      const masteredInTopic = topic.words.filter((w) => state.masteredWords.includes(w.id)).length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "topic-card";
      btn.style.background = topic.bg;
      btn.setAttribute("aria-label", topic.he);
      btn.innerHTML = `
        <span class="topic-emoji" aria-hidden="true">${topic.emoji}</span>
        <span class="topic-stars-bar">⭐ ${masteredInTopic}/${topic.words.length}</span>
      `;
      btn.addEventListener("click", () => {
        Speech.playPop();
        openTopic(topic.id);
      });
      topicsGrid.appendChild(btn);
    });
  }

  function openTopic(topicId) {
    activeTopic = topics.find((t) => t.id === topicId) || topics[0];
    state.lastTopicId = activeTopic.id;
    Storage.saveState(state);

    homeScreen.classList.add("hidden");
    topicScreen.classList.remove("hidden");
    homeBtn.classList.remove("hidden");

    setMode("explore");
    Speech.speakHebrew(`בואו נלמד ${activeTopic.he}! לחצו על תמונה כדי לשמוע באנגלית`);
  }

  function setMode(mode) {
    activeMode = mode;
    modeExploreBtn.classList.toggle("active", mode === "explore");
    modeQuizBtn.classList.toggle("active", mode === "quiz");
    exploreView.classList.toggle("hidden", mode !== "explore");
    quizView.classList.toggle("hidden", mode !== "quiz");

    if (mode === "explore") {
      renderExplore();
    } else {
      startQuizRound();
    }
  }

  function renderExplore() {
    exploreGrid.innerHTML = "";
    activeTopic.words.forEach((word) => {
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
        setTimeout(() => card.classList.remove("speaking"), 900);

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

  function startQuizRound() {
    quizLocked = false;
    const pool = activeTopic.words;
    const candidates = pool.filter((w) => !currentQuizTarget || w.id !== currentQuizTarget.id);
    currentQuizTarget = candidates[Math.floor(Math.random() * candidates.length)] || pool[0];

    const distractors = shuffle(pool.filter((w) => w.id !== currentQuizTarget.id)).slice(0, 3);
    const options = shuffle([currentQuizTarget, ...distractors]);

    quizOptionsGrid.innerHTML = "";
    options.forEach((word) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option";
      btn.setAttribute("aria-label", word.he);
      btn.innerHTML = renderVisualWord(word);

      btn.addEventListener("click", () => handleQuizPick(word, btn));
      quizOptionsGrid.appendChild(btn);
    });

    setTimeout(() => {
      if (activeMode === "quiz" && currentQuizTarget) {
        Speech.speakQuizPrompt(currentQuizTarget.en);
      }
    }, 250);
  }

  function handleQuizPick(pickedWord, btnEl) {
    if (quizLocked) return;

    if (pickedWord.id === currentQuizTarget.id) {
      quizLocked = true;
      btnEl.classList.add("correct");
      Speech.playSuccess();
      setTimeout(() => Speech.speakQuizSuccess(pickedWord.en, pickedWord.he), 240);

      state.stars += 2;
      state.streak += 1;
      if (state.streak > state.bestStreak) {
        state.bestStreak = state.streak;
      }
      if (!state.masteredWords.includes(pickedWord.id)) {
        state.masteredWords.push(pickedWord.id);
      }
      persist();

      setTimeout(() => {
        if (activeMode === "quiz") startQuizRound();
      }, 2200);
    } else {
      btnEl.classList.add("wrong");
      Speech.playTryAgain();
      state.streak = 0;
      persist();
      setTimeout(() => {
        btnEl.classList.remove("wrong");
        if (activeMode === "quiz" && currentQuizTarget) {
          Speech.speakQuizRetry(currentQuizTarget.en);
        }
      }, 550);
    }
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
          Speech.speakHebrew(`הישג ${ach.title}. המשיכו לשחק כדי לפתוח אותו!`);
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
      Speech.speakHebrew("שלום! בואו נלמד אנגלית! בחרו תמונה כדי להתחיל לשחק.");
    } else if (activeMode === "explore") {
      Speech.speakHebrew("לחצו על כל תמונה כדי לשמוע איך אומרים אותה באנגלית.");
    } else if (currentQuizTarget) {
      Speech.speakQuizPrompt(currentQuizTarget.en);
    }
  }

  // חיבור אירועים
  homeBtn.addEventListener("click", () => {
    Speech.playPop();
    renderHome();
  });

  welcomeVoiceBtn.addEventListener("click", speakCurrentHelp);
  mascotSpeakBtn.addEventListener("click", speakCurrentHelp);

  soundToggleBtn.addEventListener("click", () => {
    state.soundEnabled = !state.soundEnabled;
    Speech.setEnabled(state.soundEnabled);
    if (state.soundEnabled) Speech.playPop();
    persist();
  });

  modeExploreBtn.addEventListener("click", () => {
    Speech.playPop();
    setMode("explore");
    Speech.speakHebrew("מצב הקשבה! לחצו על תמונה כדי לשמוע איך אומרים אותה באנגלית.");
  });

  modeQuizBtn.addEventListener("click", () => {
    Speech.playPop();
    setMode("quiz");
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

  // שמירת ביטחון אוטומטית בסגירת המשחק או מעבר אפליקציה
  window.addEventListener("pagehide", () => Storage.saveState(state));
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") Storage.saveState(state);
  });

  // רישום Service Worker להתקנה כאפליקציה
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
