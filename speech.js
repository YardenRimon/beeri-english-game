// מנוע קול חד, ברור וטבעי (עברית + אנגלית) — הגייה נקייה ומבודדת של כל מילה ללא חיתוכים, חפיפות או תוספות מיותרות
(function () {
  let audioCtx = null;
  let enabled = true;
  let voices = [];
  let speakSessionId = 0;
  let activeUtterance = null; // מונע מאיסוף הזיכרון בדפדפן לקטוע משפטים באמצע
  let activeFallbackTimer = null;
  let activePauseTimer = null;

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

  // בוחר את הקול הכי ברור וטבעי הזמין במכשיר (עדיפות לקולות Natural / Online / Google / Carmit)
  function scoreVoice(voice, langPrefix) {
    const lang = (voice.lang || "").toLowerCase();
    const name = (voice.name || "").toLowerCase();
    if (!lang.startsWith(langPrefix)) return -1;

    let score = 10;
    if (langPrefix === "he" && (lang === "he-il" || lang === "iw-il")) score += 25;
    if (langPrefix === "en" && lang === "en-us") score += 25;

    if (name.includes("natural") || name.includes("neural") || name.includes("online")) score += 55;
    if (name.includes("google")) score += 45;
    if (name.includes("hila") || name.includes("avri") || name.includes("carmit")) score += 35;
    if (name.includes("aria") || name.includes("jenny") || name.includes("samantha") || name.includes("guy")) score += 35;
    if (name.includes("zira")) score += 32;
    if (name.includes("mark")) score += 28;
    if (name.includes("microsoft")) score += 15;
    if (name.includes("espeak") || name.includes("compact")) score -= 40;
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

  // מנקה מילה בודדת באנגלית כך שתיאמר בצורה נקייה, מדויקת ומבודדת — בלי מספרים, סימני קריאה או תוספות
  function cleanIsolatedWord(word) {
    return String(word || "")
      .replace(/[0-9]+/g, "")
      .replace(/[!?:;.,]+/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  // מנקה משפט באנגלית תוך שמירה על סימני פיסוק טבעיים בלבד
  function cleanSentence(text) {
    return String(text || "")
      .replace(/[0-9]+/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function cancel() {
    speakSessionId += 1;
    clearTimeout(activeFallbackTimer);
    clearTimeout(activePauseTimer);
    activeFallbackTimer = null;
    activePauseTimer = null;
    activeUtterance = null;
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  // משמיע פריטים בזה אחר זה בלי שום חפיפה או חיתוך, עם השהיה נקייה במעבר בין עברית לאנגלית
  function speakQueue(items, onComplete) {
    if (!enabled || !("speechSynthesis" in window)) {
      if (typeof onComplete === "function") onComplete();
      return;
    }

    cancel();
    const mySession = speakSessionId;
    const list = items.filter((item) => item && item.text && String(item.text).trim().length > 0);

    function speakAt(idx) {
      if (mySession !== speakSessionId) return;
      if (idx >= list.length) {
        activeUtterance = null;
        if (typeof onComplete === "function") onComplete();
        return;
      }

      const item = list[idx];
      const text = String(item.text).trim();
      const utt = new SpeechSynthesisUtterance(text);
      const isEnglish = (item.lang || "he-IL").toLowerCase().startsWith("en");
      utt.lang = item.lang || "he-IL";
      // קצב 0.88 לאנגלית ו-0.95 לעברית שומר על בהירות והגייה חדה של מילים קצרות כמו Dog ו-Ball
      utt.rate = item.rate || (isEnglish ? 0.88 : 0.95);
      utt.pitch = 1.0;
      utt.volume = 1.0;

      const chosen = pickBestVoice(utt.lang);
      if (chosen) utt.voice = chosen;

      activeUtterance = utt;
      let finished = false;

      const done = () => {
        if (finished || mySession !== speakSessionId) return;
        finished = true;
        clearTimeout(activeFallbackTimer);
        activeFallbackTimer = null;
        const pauseMs = item.pauseAfter !== undefined ? item.pauseAfter : 280;
        activePauseTimer = setTimeout(() => speakAt(idx + 1), pauseMs);
      };

      utt.onend = done;
      utt.onerror = done;

      // גיבוי בטיחות נדיב שפועל רק אם הדפדפן נתקע ולא סיים לדבר — לעולם לא חופף על מילה חיה
      const fallbackMs = Math.max(4500, text.length * 220 + 2500);
      activeFallbackTimer = setTimeout(() => {
        if (!finished && mySession === speakSessionId && !window.speechSynthesis.speaking) {
          done();
        }
      }, fallbackMs);

      window.speechSynthesis.speak(utt);
    }

    // השהיה קלה אחרי cancel מבטיחה שהדפדפן לא יבלע את האות הראשונה
    activePauseTimer = setTimeout(() => speakAt(0), 90);
  }

  function speakEnglish(word, onComplete) {
    const clean = cleanIsolatedWord(word);
    if (!clean) {
      if (typeof onComplete === "function") onComplete();
      return;
    }
    speakQueue([{ text: clean, lang: "en-US", rate: 0.88, pauseAfter: 180 }], onComplete);
  }

  function speakHebrew(text, onComplete) {
    speakQueue([{ text: text, lang: "he-IL", rate: 0.95, pauseAfter: 180 }], onComplete);
  }

  // בונה הקראה נקייה לאות אנגלית: האות A נאמרת כ-"אֵי" מנוקד בעברית (לעולם לא נשמע כמו I או uh!), ושאר האותיות באנגלית חדה
  function makeLetterItems(prefixHe, letter, finalPause = 160) {
    const cleanLetter = cleanIsolatedWord(letter).toUpperCase();
    if (cleanLetter === "A") {
      return [{ text: `${prefixHe} אֵי`, lang: "he-IL", rate: 0.95, pauseAfter: finalPause }];
    }
    return [
      { text: prefixHe, lang: "he-IL", rate: 0.95, pauseAfter: 240 },
      { text: cleanLetter, lang: "en-US", rate: 0.88, pauseAfter: finalPause }
    ];
  }

  // מקריא טווח אותיות כשהאות A נאמרת כ-"אֵי" ברור ונקי (לעולם לא "האות I"!)
  function speakLetterRange(prefixHe, maxLetter) {
    const cleanMax = cleanIsolatedWord(maxLetter || "Z").toUpperCase();
    const queue = [
      { text: `${prefixHe} אֵי`, lang: "he-IL", rate: 0.95, pauseAfter: 220 },
      ...makeLetterItems("עד האות", cleanMax, 160)
    ];
    speakQueue(queue);
  }

  function speakPhonicsExplore(letter, enWord, heWord) {
    const cleanEn = cleanIsolatedWord(enWord);
    speakQueue([
      { text: `${heWord}, באנגלית אומרים`, lang: "he-IL", rate: 0.95, pauseAfter: 280 },
      { text: cleanEn, lang: "en-US", rate: 0.88, pauseAfter: 240 },
      ...makeLetterItems("מתחיל באות", letter, 160)
    ]);
  }

  function speakWordPair(enWord, heWord) {
    const cleanEn = cleanIsolatedWord(enWord);
    speakQueue([
      { text: `${heWord}, באנגלית אומרים`, lang: "he-IL", rate: 0.95, pauseAfter: 320 },
      { text: cleanEn, lang: "en-US", rate: 0.88, pauseAfter: 180 }
    ]);
  }

  function speakQuizPrompt(enWord) {
    const cleanEn = cleanIsolatedWord(enWord);
    speakQueue([
      { text: "איפה התמונה של", lang: "he-IL", rate: 0.95, pauseAfter: 300 },
      { text: cleanEn, lang: "en-US", rate: 0.88, pauseAfter: 180 }
    ]);
  }

  function speakDoublePrompt(enWord1, enWord2) {
    const c1 = cleanIsolatedWord(enWord1);
    const c2 = cleanIsolatedWord(enWord2);
    speakQueue([
      { text: "מצא את שתי התמונות", lang: "he-IL", rate: 0.95, pauseAfter: 280 },
      { text: c1, lang: "en-US", rate: 0.88, pauseAfter: 280 },
      { text: "וגם", lang: "he-IL", rate: 0.95, pauseAfter: 240 },
      { text: c2, lang: "en-US", rate: 0.88, pauseAfter: 160 }
    ]);
  }

  function speakDoubleNext(enWord) {
    const cleanEn = cleanIsolatedWord(enWord);
    speakQueue([
      { text: "יפה! עכשיו מצא גם את", lang: "he-IL", rate: 0.95, pauseAfter: 280 },
      { text: cleanEn, lang: "en-US", rate: 0.88, pauseAfter: 160 }
    ]);
  }

  function speakListeningSentence(enSentence) {
    const clean = cleanSentence(enSentence);
    speakQueue([
      { text: "הקשב באנגלית", lang: "he-IL", rate: 0.95, pauseAfter: 300 },
      { text: clean, lang: "en-US", rate: 0.86, pauseAfter: 180 }
    ]);
  }

  // מקריא אך ורק את שם האות בצורה חדה וברורה (A = "אֵי" נקי) — בלי לגלות את התשובה!
  function speakPhonicsPrompt(letter) {
    speakQueue(makeLetterItems("איזו תמונה מתחילה באות", letter, 160));
  }

  function speakPhonicsIntro(introHe, letter) {
    speakQueue([
      { text: introHe, lang: "he-IL", rate: 0.95, pauseAfter: 320 },
      ...makeLetterItems("איזו תמונה מתחילה באות", letter, 160)
    ]);
  }

  function speakPhonicsSuccess(letter, enWord, heWord, onComplete) {
    const cleanEn = cleanIsolatedWord(enWord);
    speakQueue(
      [
        { text: `כל הכבוד! זה ${heWord}`, lang: "he-IL", rate: 0.95, pauseAfter: 240 },
        { text: cleanEn, lang: "en-US", rate: 0.88, pauseAfter: 240 },
        ...makeLetterItems("מתחיל באות", letter, 180)
      ],
      onComplete
    );
  }

  function speakYesNoEnglish(enWord) {
    const cleanEn = cleanIsolatedWord(enWord);
    speakQueue([
      { text: "נכון או לא נכון? האם זה", lang: "he-IL", rate: 0.95, pauseAfter: 300 },
      { text: cleanEn, lang: "en-US", rate: 0.88, pauseAfter: 180 }
    ]);
  }

  function speakCustomIntroAndPrompt(introHe, promptItems) {
    const cleaned = (promptItems || []).map((item) => {
      const isEn = (item.lang || "").toLowerCase().startsWith("en");
      return {
        ...item,
        text: isEn ? cleanSentence(item.text) : item.text,
        rate: item.rate || (isEn ? 0.88 : 0.95)
      };
    });
    const queue = [{ text: introHe, lang: "he-IL", rate: 0.95, pauseAfter: 340 }].concat(cleaned);
    speakQueue(queue);
  }

  function speakQuizSuccess(enWord, heWord, onComplete) {
    const cleanEn = cleanSentence(enWord);
    speakQueue(
      [
        { text: `כל הכבוד! זה ${heWord}`, lang: "he-IL", rate: 0.95, pauseAfter: 260 },
        { text: cleanEn, lang: "en-US", rate: 0.88, pauseAfter: 180 }
      ],
      onComplete
    );
  }

  function speakQuizRetry(enWord) {
    const cleanEn = cleanIsolatedWord(enWord);
    speakQueue([
      { text: "כמעט! נסה שוב, איפה", lang: "he-IL", rate: 0.95, pauseAfter: 280 },
      { text: cleanEn, lang: "en-US", rate: 0.88, pauseAfter: 160 }
    ]);
  }

  function speakMissionComplete(missionNum, hasNext, onComplete) {
    const msg = hasNext
      ? `איזה אלוף! סיימת את משימה מספר ${missionNum}! עוברים עכשיו אוטומטית למשימה הבאה!`
      : `וואו! סיימת את כל המשימות! בוא נתחיל סיבוב אלופים חדש!`;
    speakQueue([{ text: msg, lang: "he-IL", rate: 0.94, pauseAfter: 180 }], onComplete);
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
    cleanIsolatedWord,
    playPop,
    playSuccess,
    playTryAgain,
    playTrophy,
    speakEnglish,
    speakHebrew,
    speakLetterRange,
    speakPhonicsExplore,
    speakWordPair,
    speakQuizPrompt,
    speakDoublePrompt,
    speakDoubleNext,
    speakYesNoPrompt: speakYesNoEnglish,
    speakListeningSentence,
    speakPhonicsPrompt,
    speakPhonicsIntro,
    speakPhonicsSuccess,
    speakYesNoEnglish,
    speakCustomIntroAndPrompt,
    speakQuizSuccess,
    speakQuizRetry,
    speakMissionComplete
  };
})();
