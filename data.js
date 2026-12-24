// 10 משימות מדורגות (10, 15 ו-20 שלבים) עם רמת קושי עולה, אוצר מילים עשיר ו-12 הישגים
(function () {
  const topics = [
    {
      id: "animals",
      missionNumber: 1,
      emoji: "🦁",
      he: "חיות",
      en: "Animals",
      bg: "linear-gradient(135deg, #fef3c7, #fde68a)",
      totalStages: 10,
      difficulty: 1,
      optionRange: [2, 3],
      bonusStars: 5,
      words: [
        { id: "dog", emoji: "🐶", en: "Dog", he: "כלב" },
        { id: "cat", emoji: "🐱", en: "Cat", he: "חתול" },
        { id: "lion", emoji: "🦁", en: "Lion", he: "אריה" },
        { id: "elephant", emoji: "🐘", en: "Elephant", he: "פיל" },
        { id: "fish", emoji: "🐟", en: "Fish", he: "דג" },
        { id: "bird", emoji: "🐦", en: "Bird", he: "ציפור" },
        { id: "cow", emoji: "🐮", en: "Cow", he: "פרה" },
        { id: "frog", emoji: "🐸", en: "Frog", he: "צפרדע" }
      ]
    },
    {
      id: "colors",
      missionNumber: 2,
      emoji: "🎨",
      he: "צבעים",
      en: "Colors",
      bg: "linear-gradient(135deg, #fce7f3, #fbcfe8)",
      totalStages: 10,
      difficulty: 1,
      optionRange: [3, 3],
      bonusStars: 5,
      words: [
        { id: "red", emoji: "🔴", en: "Red", he: "אדום", swatch: "#ef4444" },
        { id: "blue", emoji: "🔵", en: "Blue", he: "כחול", swatch: "#3b82f6" },
        { id: "yellow", emoji: "🟡", en: "Yellow", he: "צהוב", swatch: "#facc15" },
        { id: "green", emoji: "🟢", en: "Green", he: "ירוק", swatch: "#22c55e" },
        { id: "orange", emoji: "🟠", en: "Orange", he: "כתום", swatch: "#f97316" },
        { id: "purple", emoji: "🟣", en: "Purple", he: "סגול", swatch: "#a855f7" },
        { id: "pink", emoji: "🩷", en: "Pink", he: "ורוד", swatch: "#ec4899" },
        { id: "black", emoji: "⚫", en: "Black", he: "שחור", swatch: "#1e293b" }
      ]
    },
    {
      id: "numbers",
      missionNumber: 3,
      emoji: "🔢",
      he: "מספרים",
      en: "Numbers",
      bg: "linear-gradient(135deg, #dbeafe, #bfdbfe)",
      totalStages: 10,
      difficulty: 2,
      optionRange: [3, 4],
      bonusStars: 6,
      words: [
        { id: "one", emoji: "1️⃣", en: "One", he: "אחת" },
        { id: "two", emoji: "2️⃣", en: "Two", he: "שתיים" },
        { id: "three", emoji: "3️⃣", en: "Three", he: "שלוש" },
        { id: "four", emoji: "4️⃣", en: "Four", he: "ארבע" },
        { id: "five", emoji: "5️⃣", en: "Five", he: "חמש" },
        { id: "six", emoji: "6️⃣", en: "Six", he: "שש" },
        { id: "seven", emoji: "7️⃣", en: "Seven", he: "שבע" },
        { id: "eight", emoji: "8️⃣", en: "Eight", he: "שמונה" },
        { id: "nine", emoji: "9️⃣", en: "Nine", he: "תשע" },
        { id: "ten", emoji: "🔟", en: "Ten", he: "עשר" }
      ]
    },
    {
      id: "food",
      missionNumber: 4,
      emoji: "🍎",
      he: "אוכל ופירות",
      en: "Food",
      bg: "linear-gradient(135deg, #d1fae5, #a7f3d0)",
      totalStages: 15,
      difficulty: 2,
      optionRange: [3, 4],
      bonusStars: 8,
      words: [
        { id: "apple", emoji: "🍎", en: "Apple", he: "תפוח" },
        { id: "banana", emoji: "🍌", en: "Banana", he: "בננה" },
        { id: "pizza", emoji: "🍕", en: "Pizza", he: "פיצה" },
        { id: "water", emoji: "💧", en: "Water", he: "מים" },
        { id: "cake", emoji: "🎂", en: "Cake", he: "עוגה" },
        { id: "icecream", emoji: "🍦", en: "Ice cream", he: "גלידה" },
        { id: "bread", emoji: "🍞", en: "Bread", he: "לחם" },
        { id: "milk", emoji: "🥛", en: "Milk", he: "חלב" },
        { id: "egg", emoji: "🥚", en: "Egg", he: "ביצה" },
        { id: "grapes", emoji: "🍇", en: "Grapes", he: "ענבים" }
      ]
    },
    {
      id: "vehicles",
      missionNumber: 5,
      emoji: "🚗",
      he: "כלי תחבורה",
      en: "Vehicles",
      bg: "linear-gradient(135deg, #fee2e2, #fecaca)",
      totalStages: 15,
      difficulty: 3,
      optionRange: [4, 4],
      bonusStars: 8,
      words: [
        { id: "car", emoji: "🚗", en: "Car", he: "מכונית" },
        { id: "bus", emoji: "🚌", en: "Bus", he: "אוטובוס" },
        { id: "train", emoji: "🚂", en: "Train", he: "רכבת" },
        { id: "plane", emoji: "✈️", en: "Plane", he: "מטוס" },
        { id: "boat", emoji: "⛵", en: "Boat", he: "סירה" },
        { id: "bike", emoji: "🚲", en: "Bike", he: "אופניים" },
        { id: "truck", emoji: "🚚", en: "Truck", he: "משאית" },
        { id: "rocket", emoji: "🚀", en: "Rocket", he: "טיל" }
      ]
    },
    {
      id: "nature",
      missionNumber: 6,
      emoji: "☀️",
      he: "טבע ושמיים",
      en: "Nature",
      bg: "linear-gradient(135deg, #cffafe, #a5f3fc)",
      totalStages: 15,
      difficulty: 3,
      optionRange: [4, 4],
      bonusStars: 8,
      words: [
        { id: "sun", emoji: "☀️", en: "Sun", he: "שמש" },
        { id: "moon", emoji: "🌙", en: "Moon", he: "ירח" },
        { id: "star", emoji: "⭐", en: "Star", he: "כוכב" },
        { id: "rain", emoji: "🌧️", en: "Rain", he: "גשם" },
        { id: "tree", emoji: "🌳", en: "Tree", he: "עץ" },
        { id: "flower", emoji: "🌸", en: "Flower", he: "פרח" },
        { id: "cloud", emoji: "☁️", en: "Cloud", he: "ענן" },
        { id: "rainbow", emoji: "🌈", en: "Rainbow", he: "קשת בענן" }
      ]
    },
    {
      id: "toys",
      missionNumber: 7,
      emoji: "⚽",
      he: "צעצועים ובית",
      en: "Toys & Home",
      bg: "linear-gradient(135deg, #ede9fe, #ddd6fe)",
      totalStages: 15,
      difficulty: 4,
      optionRange: [4, 4],
      bonusStars: 10,
      words: [
        { id: "ball", emoji: "⚽", en: "Ball", he: "כדור" },
        { id: "book", emoji: "📖", en: "Book", he: "ספר" },
        { id: "bed", emoji: "🛏️", en: "Bed", he: "מיטה" },
        { id: "house", emoji: "🏠", en: "House", he: "בית" },
        { id: "key", emoji: "🔑", en: "Key", he: "מפתח" },
        { id: "chair", emoji: "🪑", en: "Chair", he: "כיסא" },
        { id: "clock", emoji: "⏰", en: "Clock", he: "שעון" },
        { id: "balloon", emoji: "🎈", en: "Balloon", he: "בלון" }
      ]
    },
    {
      id: "body_clothes",
      missionNumber: 8,
      emoji: "👕",
      he: "גוף ובגדים",
      en: "Body & Clothes",
      bg: "linear-gradient(135deg, #ffedd5, #fed7aa)",
      totalStages: 20,
      difficulty: 4,
      optionRange: [4, 6],
      bonusStars: 12,
      words: [
        { id: "eye", emoji: "👁️", en: "Eye", he: "עין" },
        { id: "ear", emoji: "👂", en: "Ear", he: "אוזן" },
        { id: "nose", emoji: "👃", en: "Nose", he: "אף" },
        { id: "hand", emoji: "✋", en: "Hand", he: "יד" },
        { id: "heart", emoji: "❤️", en: "Heart", he: "לב" },
        { id: "hat", emoji: "🧢", en: "Hat", he: "כובע" },
        { id: "shirt", emoji: "👕", en: "Shirt", he: "חולצה" },
        { id: "shoe", emoji: "👟", en: "Shoe", he: "נעל" },
        { id: "glasses", emoji: "👓", en: "Glasses", he: "משקפיים" }
      ]
    },
    {
      id: "feelings_actions",
      missionNumber: 9,
      emoji: "😊",
      he: "רגשות ופעולות",
      en: "Feelings & Actions",
      bg: "linear-gradient(135deg, #fef9c3, #fde047)",
      totalStages: 20,
      difficulty: 5,
      optionRange: [4, 6],
      bonusStars: 14,
      words: [
        { id: "happy", emoji: "😊", en: "Happy", he: "שמח" },
        { id: "sad", emoji: "😢", en: "Sad", he: "עצוב" },
        { id: "sleep", emoji: "😴", en: "Sleep", he: "לישון" },
        { id: "run", emoji: "🏃", en: "Run", he: "לרוץ" },
        { id: "swim", emoji: "🏊", en: "Swim", he: "לשחות" },
        { id: "music", emoji: "🎵", en: "Music", he: "מוזיקה" },
        { id: "gift", emoji: "🎁", en: "Gift", he: "מתנה" },
        { id: "fire", emoji: "🔥", en: "Fire", he: "אש" },
        { id: "crown", emoji: "👑", en: "Crown", he: "כתר" }
      ]
    },
    {
      id: "champions",
      missionNumber: 10,
      emoji: "👑",
      he: "משימת האלופים",
      en: "Champions Mix",
      bg: "linear-gradient(135deg, #e0e7ff, #c7d2fe 50%, #fbcfe8)",
      totalStages: 20,
      difficulty: 5,
      optionRange: [4, 6],
      bonusStars: 20,
      isChampionMix: true,
      words: [
        { id: "lion", emoji: "🦁", en: "Lion", he: "אריה" },
        { id: "rocket", emoji: "🚀", en: "Rocket", he: "טיל" },
        { id: "rainbow", emoji: "🌈", en: "Rainbow", he: "קשת בענן" },
        { id: "pizza", emoji: "🍕", en: "Pizza", he: "פיצה" },
        { id: "ball", emoji: "⚽", en: "Ball", he: "כדור" },
        { id: "crown", emoji: "👑", en: "Crown", he: "כתר" },
        { id: "plane", emoji: "✈️", en: "Plane", he: "מטוס" },
        { id: "elephant", emoji: "🐘", en: "Elephant", he: "פיל" },
        { id: "icecream", emoji: "🍦", en: "Ice cream", he: "גלידה" },
        { id: "music", emoji: "🎵", en: "Music", he: "מוזיקה" }
      ]
    }
  ];

  // בניית רשימת 10 המשימות הרצופות
  const missions = topics.map((topic) => ({
    id: `mission_${topic.missionNumber}_${topic.id}`,
    number: topic.missionNumber,
    topicId: topic.id,
    emoji: topic.emoji,
    he: topic.he,
    bg: topic.bg,
    totalStages: topic.totalStages,
    difficulty: topic.difficulty,
    optionRange: topic.optionRange,
    bonusStars: topic.bonusStars,
    isTreasure: topic.totalStages >= 20
  }));

  const achievements = [
    {
      id: "first_star",
      emoji: "🌟",
      title: "כוכב ראשון",
      spokenHe: "הישג כוכב ראשון! אספת את הכוכב הראשון שלך!",
      check: (state) => state.stars >= 1
    },
    {
      id: "first_mission",
      emoji: "🚀",
      title: "משימה ראשונה",
      spokenHe: "הישג משימה ראשונה! סיימת משימה שלמה!",
      check: (state) => state.completedMissions.length >= 1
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
      spokenHe: "הישג חבר החיות! סיימת את משימת החיות!",
      check: (state) => state.completedMissions.includes("mission_1_animals")
    },
    {
      id: "colors_artist",
      emoji: "🎨",
      title: "אמן הצבעים",
      spokenHe: "הישג אמן הצבעים! סיימת את משימת הצבעים!",
      check: (state) => state.completedMissions.includes("mission_2_colors")
    },
    {
      id: "vehicles_driver",
      emoji: "🚗",
      title: "נהג מרוצים",
      spokenHe: "הישג נהג מרוצים! סיימת את משימת כלי התחבורה!",
      check: (state) => state.completedMissions.includes("mission_5_vehicles")
    },
    {
      id: "nature_explorer",
      emoji: "☀️",
      title: "חוקר הטבע",
      spokenHe: "הישג חוקר הטבע! סיימת את משימת הטבע והשמיים!",
      check: (state) => state.completedMissions.includes("mission_6_nature")
    },
    {
      id: "streak_5",
      emoji: "🔥",
      title: "רצף של 5",
      spokenHe: "הישג רצף אש! חמש תשובות נכונות ברצף!",
      check: (state) => state.bestStreak >= 5
    },
    {
      id: "missions_5",
      emoji: "🏅",
      title: "חמש משימות",
      spokenHe: "הישג חמש משימות! עברת כבר חצי מהדרך!",
      check: (state) => state.completedMissions.length >= 5
    },
    {
      id: "english_champ",
      emoji: "🏆",
      title: "אלוף האנגלית",
      spokenHe: "הישג אלוף האנגלית! למדת כבר עשר מילים באנגלית!",
      check: (state) => state.masteredWords.length >= 10
    },
    {
      id: "english_super",
      emoji: "👑",
      title: "מלך המילים",
      spokenHe: "הישג מלך המילים! למדת כבר שלושים מילים באנגלית!",
      check: (state) => state.masteredWords.length >= 30
    },
    {
      id: "all_missions",
      emoji: "💎",
      title: "יהלום העל",
      spokenHe: "הישג יהלום העל! סיימת את כל עשר המשימות!",
      check: (state) => state.completedMissions.length >= missions.length
    }
  ];

  window.GAME_DATA = {
    topics,
    missions,
    achievements
  };
})();
