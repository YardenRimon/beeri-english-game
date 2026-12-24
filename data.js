// נתוני הנושאים, המילים וההישגים — בסיס מודולרי וקל להרחבה
window.GAME_DATA = {
  topics: [
    {
      id: "animals",
      emoji: "🦁",
      he: "חיות",
      en: "Animals",
      color: "#f59e0b",
      bg: "linear-gradient(135deg, #fef3c7, #fde68a)",
      words: [
        { id: "dog", emoji: "🐶", en: "Dog", he: "כלב", color: "#fbbf24" },
        { id: "cat", emoji: "🐱", en: "Cat", he: "חתול", color: "#fb923c" },
        { id: "lion", emoji: "🦁", en: "Lion", he: "אריה", color: "#f59e0b" },
        { id: "elephant", emoji: "🐘", en: "Elephant", he: "פיל", color: "#94a3b8" },
        { id: "fish", emoji: "🐟", en: "Fish", he: "דג", color: "#38bdf8" },
        { id: "bird", emoji: "🐦", en: "Bird", he: "ציפור", color: "#60a5fa" }
      ]
    },
    {
      id: "colors",
      emoji: "🎨",
      he: "צבעים",
      en: "Colors",
      color: "#ec4899",
      bg: "linear-gradient(135deg, #fce7f3, #fbcfe8)",
      words: [
        { id: "red", emoji: "🔴", en: "Red", he: "אדום", color: "#ef4444", swatch: "#ef4444" },
        { id: "blue", emoji: "🔵", en: "Blue", he: "כחול", color: "#3b82f6", swatch: "#3b82f6" },
        { id: "yellow", emoji: "🟡", en: "Yellow", he: "צהוב", color: "#eab308", swatch: "#facc15" },
        { id: "green", emoji: "🟢", en: "Green", he: "ירוק", color: "#22c55e", swatch: "#22c55e" },
        { id: "orange", emoji: "🟠", en: "Orange", he: "כתום", color: "#f97316", swatch: "#f97316" },
        { id: "purple", emoji: "🟣", en: "Purple", he: "סגול", color: "#a855f7", swatch: "#a855f7" }
      ]
    },
    {
      id: "numbers",
      emoji: "🔢",
      he: "מספרים",
      en: "Numbers",
      color: "#3b82f6",
      bg: "linear-gradient(135deg, #dbeafe, #bfdbfe)",
      words: [
        { id: "one", emoji: "1️⃣", en: "One", he: "אחת", color: "#3b82f6" },
        { id: "two", emoji: "2️⃣", en: "Two", he: "שתיים", color: "#6366f1" },
        { id: "three", emoji: "3️⃣", en: "Three", he: "שלוש", color: "#8b5cf6" },
        { id: "four", emoji: "4️⃣", en: "Four", he: "ארבע", color: "#06b6d4" },
        { id: "five", emoji: "5️⃣", en: "Five", he: "חמש", color: "#10b981" },
        { id: "six", emoji: "6️⃣", en: "Six", he: "שש", color: "#f59e0b" }
      ]
    },
    {
      id: "food",
      emoji: "🍎",
      he: "אוכל",
      en: "Food",
      color: "#10b981",
      bg: "linear-gradient(135deg, #d1fae5, #a7f3d0)",
      words: [
        { id: "apple", emoji: "🍎", en: "Apple", he: "תפוח", color: "#ef4444" },
        { id: "banana", emoji: "🍌", en: "Banana", he: "בננה", color: "#eab308" },
        { id: "pizza", emoji: "🍕", en: "Pizza", he: "פיצה", color: "#f97316" },
        { id: "water", emoji: "💧", en: "Water", he: "מים", color: "#38bdf8" },
        { id: "cake", emoji: "🎂", en: "Cake", he: "עוגה", color: "#ec4899" },
        { id: "icecream", emoji: "🍦", en: "Ice cream", he: "גלידה", color: "#a855f7" }
      ]
    }
  ],

  achievements: [
    {
      id: "first_star",
      emoji: "🌟",
      title: "כוכב ראשון",
      spokenHe: "הישג כוכב ראשון! אספת את הכוכב הראשון שלך!",
      check: (state) => state.stars >= 1
    },
    {
      id: "curious_ears",
      emoji: "👂",
      title: "אוזן חדה",
      spokenHe: "הישג אוזן חדה! הקשבת לחמש מילים באנגלית!",
      check: (state) => state.discoveredWords.length >= 5
    },
    {
      id: "animals_friend",
      emoji: "🦁",
      title: "חבר החיות",
      spokenHe: "הישג חבר החיות! הצלחת לזהות את כל החיות!",
      check: (state) => {
        const ids = ["dog", "cat", "lion", "elephant", "fish", "bird"];
        return ids.every((id) => state.masteredWords.includes(id));
      }
    },
    {
      id: "colors_artist",
      emoji: "🎨",
      title: "אמן הצבעים",
      spokenHe: "הישג אמן הצבעים! הצלחת לזהות את כל הצבעים!",
      check: (state) => {
        const ids = ["red", "blue", "yellow", "green", "orange", "purple"];
        return ids.every((id) => state.masteredWords.includes(id));
      }
    },
    {
      id: "streak_5",
      emoji: "🔥",
      title: "רצף של 5",
      spokenHe: "הישג רצף אש! חמש תשובות נכונות ברצף!",
      check: (state) => state.bestStreak >= 5
    },
    {
      id: "english_champ",
      emoji: "🏆",
      title: "אלוף האנגלית",
      spokenHe: "הישג אלוף האנגלית! למדת כבר עשר מילים באנגלית!",
      check: (state) => state.masteredWords.length >= 10
    }
  ]
};
