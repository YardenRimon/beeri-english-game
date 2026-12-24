// מנוע קול ברור וטבעי (עברית + אנגלית) עם בחירת הקול האיכותי ביותר והשהיה נקייה בין משפטים
(function () {
  let audioCtx = null;
  let enabled = true;
  let voices = [];
  let speakSessionId = 0;

  function loadVoices() {
    if ("speechSynthesis" in window) {
      voices = window.speechSynthesis.getVoices() || [];
    }
  }

  if ("speechSynthesis" in window) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  function getAudioCtx() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration, type = "sine", startDelay = 0, volume = 0.14) {
    if (!enabled) return;
    const ctx = getAudioCtx();
    if (!ctx) return;

    const now = ctx.currentTime + startDelay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playPop() {
    playTone(540, 0.07, "triangle", 0, 0.11);
    playTone(720, 0.06, "triangle", 0.04, 0.08);
  }

  function playSuccess() {
    playTone(523.25, 0.11, "triangle", 0, 0.15);
    playTone(659.25, 0.11, "triangle", 0.09, 0.15);
    playTone(783.99, 0.2, "triangle", 0.18, 0.17);
  }

  function playTryAgain() {
    playTone(310, 0.13, "sine", 0, 0.11);
    playTone(245, 0.16, "sine", 0.11, 0.09);
  }

  function playTrophy() {
    playTone(523.25, 0.12, "triangle", 0, 0.16);
    playTone(659.25, 0.12, "triangle", 0.1, 0.16);
    playTone(783.99, 0.14, "triangle", 0.2, 0.16);
    playTone(1046.5, 0.34, "triangle", 0.32, 0.18);
  }

  // בוחר את הקול הכי ברור וטבעי הזמין בדפדפן (עדיפות לקולות Natural / Online / Google / Carmit)
  function scoreVoice(voice, langPrefix) {
    const lang = (voice.lang || "").toLowerCase();
    const name = (voice.name || "").toLowerCase();
    if (!lang.startsWith(langPrefix)) return -1;

    let score = 10;
    if (langPrefix === "he" && (lang === "he-il" || lang === "iw-il")) score += 20;
    if (langPrefix === "en" && lang === "en-us") score += 20;

    if (name.includes("natural") || name.includes("neural") || name.includes("online")) score += 50;
    if (name.includes("google")) score += 40;
    if (name.includes("hila") || name.includes("avri") || name.includes("carmit")) score += 35;
    if (name.includes("aria") || name.includes("jenny") || name.includes("samantha") || name.includes("guy")) score += 35;
    if (name.includes("microsoft")) score += 15;
    if (name.includes("espeak") || name.includes("compact")) score -= 30;
    if (voice.localService === false) score += 10;
    return score;
  }

  function pickBestVoice(langCode) {
    if (!voices.length) loadVoices();
    const prefix = langCode.toLowerCase().split("-")[0];
    let best = null;
    let bestScore = -1;

    for (const v of voices) {
      const s = scoreVoice(v, prefix);
      if (s > bestScore) {
        bestScore = s;
        best = v;
      }
    }
    return best;
  }

  function cancel() {
    speakSessionId += 1;
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  // משמיע פריטים בזה אחר זה עם השהיה קצרה ונקייה בין עברית לאנגלית כדי שכל מילה תישמע ברור בלי להיחתך
  function speakQueue(items, onComplete) {
    if (!enabled || !("speechSynthesis" in window)) {
      if (typeof onComplete === "function") onComplete();
      return;
    }

    cancel();
    const mySession = speakSessionId;
    const list = items.filter((item) => item && item.text);

    function speakAt(idx) {
      if (mySession !== speakSessionId) return;
      if (idx >= list.length) {
        if (typeof onComplete === "function") onComplete();
        return;
      }

      const item = list[idx];
      const utt = new SpeechSynthesisUtterance(item.text);
      const isEnglish = (item.lang || "he-IL").toLowerCase().startsWith("en");
      utt.lang = item.lang || "he-IL";
      utt.rate = item.rate || (isEnglish ? 0.74 : 0.9);
      utt.pitch = item.pitch !== undefined ? item.pitch : 1.0;
      utt.volume = 1.0;

      const chosen = pickBestVoice(utt.lang);
      if (chosen) utt.voice = chosen;

      let finished = false;
      const done = () => {
        if (finished || mySession !== speakSessionId) return;
        finished = true;
        const pauseMs = item.pauseAfter !== undefined ? item.pauseAfter : 220;
        setTimeout(() => speakAt(idx + 1), pauseMs);
      };

      utt.onend = done;
      utt.onerror = done;

      // הגנה למקרה שדפדפן לא משגר onend
      const fallbackMs = Math.max(2200, item.text.length * 140 + 1200);
      setTimeout(done, fallbackMs);

      window.speechSynthesis.speak(utt);
    }

    // השהיה זעירה אחרי cancel פותרת חיתוך של תחילת המילה ב-Chrome/Edge
    setTimeout(() => speakAt(0), 60);
  }

  function speakEnglish(word, onComplete) {
    speakQueue([{ text: word, lang: "en-US", rate: 0.72, pauseAfter: 120 }], onComplete);
  }

  function speakHebrew(text, onComplete) {
    speakQueue([{ text: text, lang: "he-IL", rate: 0.9, pauseAfter: 120 }], onComplete);
  }

  function speakWordPair(enWord, heWord) {
    speakQueue([
      { text: `${heWord}, באנגלית אומרים:`, lang: "he-IL", rate: 0.9, pauseAfter: 260 },
      { text: enWord, lang: "en-US", rate: 0.72, pauseAfter: 280 },
      { text: enWord, lang: "en-US", rate: 0.76, pauseAfter: 100 }
    ]);
  }

  function speakQuizPrompt(enWord) {
    speakQueue([
      { text: "איפה התמונה של:", lang: "he-IL", rate: 0.92, pauseAfter: 240 },
      { text: enWord, lang: "en-US", rate: 0.72, pauseAfter: 120 }
    ]);
  }

  function speakMissionIntro(missionNum, topicHe, isTreasure, firstWordEn, roundNum = 1, challengeType = "find", extraWordEn = null) {
    let intro = "";
    if (roundNum > 1) {
      intro = `משימה חדשה מספר ${missionNum}! סבב ${roundNum} בנושא ${topicHe}, עם מילים חדשות!`;
    } else if (isTreasure) {
      intro = `משימת אוצר מספר ${missionNum}! נושא ${topicHe}!`;
    } else {
      intro = `משימה מספר ${missionNum}! נושא ${topicHe}!`;
    }

    const queue = [{ text: intro, lang: "he-IL", rate: 0.92, pauseAfter: 300 }];
    if (firstWordEn) {
      if (challengeType === "double" && extraWordEn) {
        queue.push({ text: "משימה כפולה! מצא שתי תמונות:", lang: "he-IL", rate: 0.92, pauseAfter: 220 });
        queue.push({ text: firstWordEn, lang: "en-US", rate: 0.72, pauseAfter: 220 });
        queue.push({ text: "וגם", lang: "he-IL", rate: 0.94, pauseAfter: 200 });
        queue.push({ text: extraWordEn, lang: "en-US", rate: 0.72, pauseAfter: 100 });
      } else if (challengeType === "yesno") {
        queue.push({ text: "נכון או לא נכון? האם זאת התמונה של:", lang: "he-IL", rate: 0.92, pauseAfter: 240 });
        queue.push({ text: firstWordEn, lang: "en-US", rate: 0.72, pauseAfter: 100 });
      } else {
        queue.push({ text: "איפה התמונה של:", lang: "he-IL", rate: 0.92, pauseAfter: 240 });
        queue.push({ text: firstWordEn, lang: "en-US", rate: 0.72, pauseAfter: 100 });
      }
    }
    speakQueue(queue);
  }

  function speakDoublePrompt(enWord1, enWord2) {
    speakQueue([
      { text: "מצא את שתי התמונות:", lang: "he-IL", rate: 0.92, pauseAfter: 220 },
      { text: enWord1, lang: "en-US", rate: 0.72, pauseAfter: 220 },
      { text: "וגם", lang: "he-IL", rate: 0.94, pauseAfter: 200 },
      { text: enWord2, lang: "en-US", rate: 0.72, pauseAfter: 100 }
    ]);
  }

  function speakListeningSentence(enSentence) {
    speakQueue([
      { text: "הקשב באנגלית:", lang: "he-IL", rate: 0.92, pauseAfter: 260 },
      { text: enSentence, lang: "en-US", rate: 0.72, pauseAfter: 240 },
      { text: enSentence, lang: "en-US", rate: 0.76, pauseAfter: 100 }
    ]);
  }

  // מקריא רק את האות והצליל הפותח שלה — בלי לגלות את המילה שהיא התשובה!
  function speakPhonicsPrompt(letter, heSound) {
    const queue = [
      { text: "איזו תמונה מתחילה באות:", lang: "he-IL", rate: 0.92, pauseAfter: 220 },
      { text: letter, lang: "en-US", rate: 0.72, pauseAfter: 200 }
    ];
    if (heSound) {
      queue.push({ text: heSound, lang: "he-IL", rate: 0.9, pauseAfter: 120 });
    }
    speakQueue(queue);
  }

  function speakPhonicsSuccess(letter, enWord, heWord, onComplete) {
    speakQueue(
      [
        { text: `כל הכבוד! זה ${heWord}!`, lang: "he-IL", rate: 0.95, pauseAfter: 200 },
        { text: `${enWord}!`, lang: "en-US", rate: 0.74, pauseAfter: 180 },
        { text: "מתחיל באות", lang: "he-IL", rate: 0.94, pauseAfter: 160 },
        { text: letter, lang: "en-US", rate: 0.74, pauseAfter: 140 }
      ],
      onComplete
    );
  }

  function speakYesNoEnglish(enWord) {
    speakQueue([
      { text: "הקשב! נכון או לא נכון?", lang: "he-IL", rate: 0.92, pauseAfter: 240 },
      { text: `This is ${enWord}!`, lang: "en-US", rate: 0.74, pauseAfter: 120 }
    ]);
  }

  function speakCustomIntroAndPrompt(introHe, promptItems) {
    const queue = [{ text: introHe, lang: "he-IL", rate: 0.92, pauseAfter: 320 }].concat(promptItems || []);
    speakQueue(queue);
  }

  function speakYesNoPrompt(enWord) {
    speakYesNoEnglish(enWord);
  }

  function speakQuizSuccess(enWord, heWord, onComplete) {
    speakQueue(
      [
        { text: `כל הכבוד! זה ${heWord}!`, lang: "he-IL", rate: 0.95, pauseAfter: 200 },
        { text: enWord, lang: "en-US", rate: 0.74, pauseAfter: 150 }
      ],
      onComplete
    );
  }

  function speakQuizRetry(enWord) {
    speakQueue([
      { text: "כמעט! נסה שוב. איפה:", lang: "he-IL", rate: 0.92, pauseAfter: 240 },
      { text: enWord, lang: "en-US", rate: 0.72, pauseAfter: 100 }
    ]);
  }

  function speakMissionComplete(missionNum, hasNext, onComplete) {
    const msg = hasNext
      ? `איזה אלוף! סיימת את משימה מספר ${missionNum}! עוברים עכשיו אוטומטית למשימה הבאה!`
      : `וואו! סיימת את כל המשימות! בוא נתחיל סיבוב אלופים חדש!`;
    speakQueue([{ text: msg, lang: "he-IL", rate: 0.93, pauseAfter: 150 }], onComplete);
  }

  function setEnabled(val) {
    enabled = Boolean(val);
    if (!enabled) cancel();
  }

  function isEnabled() {
    return enabled;
  }

  window.GameSpeech = {
    cancel,
    setEnabled,
    isEnabled,
    playPop,
    playSuccess,
    playTryAgain,
    playTrophy,
    speakEnglish,
    speakHebrew,
    speakWordPair,
    speakQuizPrompt,
    speakDoublePrompt,
    speakYesNoPrompt,
    speakListeningSentence,
    speakPhonicsPrompt,
    speakPhonicsSuccess,
    speakYesNoEnglish,
    speakCustomIntroAndPrompt,
    speakMissionIntro,
    speakQuizSuccess,
    speakQuizRetry,
    speakMissionComplete
  };
})();
