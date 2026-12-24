// מנוע קול דו-לשוני (עברית + אנגלית) וצלילי משחק שמחים — ללא צורך בקריאה
(function () {
  let audioCtx = null;
  let enabled = true;
  let voices = [];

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

  function playTone(freq, duration, type = "sine", startDelay = 0, volume = 0.16) {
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
    playTone(520, 0.08, "triangle", 0, 0.12);
    playTone(680, 0.07, "triangle", 0.04, 0.09);
  }

  function playSuccess() {
    playTone(523.25, 0.12, "triangle", 0, 0.16);
    playTone(659.25, 0.12, "triangle", 0.1, 0.16);
    playTone(783.99, 0.22, "triangle", 0.2, 0.18);
  }

  function playTryAgain() {
    playTone(300, 0.14, "sine", 0, 0.12);
    playTone(240, 0.18, "sine", 0.12, 0.1);
  }

  function playTrophy() {
    playTone(523.25, 0.12, "triangle", 0, 0.18);
    playTone(659.25, 0.12, "triangle", 0.1, 0.18);
    playTone(783.99, 0.14, "triangle", 0.2, 0.18);
    playTone(1046.5, 0.32, "triangle", 0.32, 0.2);
  }

  function pickVoice(langPrefix) {
    if (!voices.length) loadVoices();
    const prefix = langPrefix.toLowerCase();
    return (
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix)) ||
      null
    );
  }

  function speakQueue(items) {
    if (!enabled || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();

    items.forEach((item) => {
      if (!item || !item.text) return;
      const utt = new SpeechSynthesisUtterance(item.text);
      utt.lang = item.lang || "he-IL";
      utt.rate = item.rate || (utt.lang.startsWith("en") ? 0.82 : 0.95);
      utt.pitch = item.pitch || 1.05;
      const v = pickVoice(utt.lang.split("-")[0]);
      if (v) utt.voice = v;
      window.speechSynthesis.speak(utt);
    });
  }

  function speakEnglish(word) {
    speakQueue([{ text: word, lang: "en-US", rate: 0.8 }]);
  }

  function speakHebrew(text) {
    speakQueue([{ text: text, lang: "he-IL", rate: 0.96 }]);
  }

  function speakWordPair(enWord, heWord) {
    speakQueue([
      { text: `${heWord} באנגלית אומרים`, lang: "he-IL", rate: 0.96 },
      { text: enWord, lang: "en-US", rate: 0.78 }
    ]);
  }

  function speakQuizPrompt(enWord) {
    speakQueue([
      { text: "המשימה שלך! מצא את התמונה של", lang: "he-IL", rate: 0.96 },
      { text: enWord, lang: "en-US", rate: 0.76 }
    ]);
  }

  function speakQuizSuccess(enWord, heWord) {
    speakQueue([
      { text: `כל הכבוד! זה באמת ${heWord}, באנגלית`, lang: "he-IL", rate: 0.98 },
      { text: enWord, lang: "en-US", rate: 0.78 }
    ]);
  }

  function speakQuizRetry(enWord) {
    speakQueue([
      { text: "כמעט! נסה שוב, איפה", lang: "he-IL", rate: 0.96 },
      { text: enWord, lang: "en-US", rate: 0.76 }
    ]);
  }

  function setEnabled(val) {
    enabled = Boolean(val);
    if (!enabled && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  function isEnabled() {
    return enabled;
  }

  window.GameSpeech = {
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
    speakQuizSuccess,
    speakQuizRetry
  };
})();
