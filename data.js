// 6 משימות שונות ומגוונות המותאמות לכיתה א':
// 1. מצא את המילה (כל 10 הנושאים מאוחדים!)
// 2. הקשבה למשפטים קצרים באנגלית
// 3. צלילי אותיות ABC
// 4. נכון או לא נכון באנגלית (✅ / ❌)
// 5. מצא שתי מילים באנגלית (✌️)
// 6. אלוף ההקשבה — ספירה וצירופים קצרים באנגלית (👑)
(function () {
  const topics = [
    {
      id: "animals",
      emoji: "🦁",
      he: "חיות",
      bg: "linear-gradient(135deg, #fef3c7, #fde68a)",
      waves: [
        [
          { id: "dog", emoji: "🐶", en: "Dog", he: "כלב" },
          { id: "cat", emoji: "🐱", en: "Cat", he: "חתול" },
          { id: "lion", emoji: "🦁", en: "Lion", he: "אריה" },
          { id: "elephant", emoji: "🐘", en: "Elephant", he: "פיל" },
          { id: "fish", emoji: "🐟", en: "Fish", he: "דג" },
          { id: "bird", emoji: "🐦", en: "Bird", he: "ציפור" },
          { id: "cow", emoji: "🐮", en: "Cow", he: "פרה" },
          { id: "frog", emoji: "🐸", en: "Frog", he: "צפרדע" }
        ],
        [
          { id: "monkey", emoji: "🐵", en: "Monkey", he: "קוף" },
          { id: "bear", emoji: "🐻", en: "Bear", he: "דוב" },
          { id: "tiger", emoji: "🐯", en: "Tiger", he: "נמר" },
          { id: "rabbit", emoji: "🐰", en: "Rabbit", he: "ארנב" },
          { id: "horse", emoji: "🐴", en: "Horse", he: "סוס" },
          { id: "duck", emoji: "🦆", en: "Duck", he: "ברווז" },
          { id: "turtle", emoji: "🐢", en: "Turtle", he: "צב" },
          { id: "bee", emoji: "🐝", en: "Bee", he: "דבורה" }
        ],
        [
          { id: "shark", emoji: "🦈", en: "Shark", he: "כריש" },
          { id: "whale", emoji: "🐳", en: "Whale", he: "לווייתן" },
          { id: "owl", emoji: "🦉", en: "Owl", he: "ינשוף" },
          { id: "butterfly", emoji: "🦋", en: "Butterfly", he: "פרפר" },
          { id: "penguin", emoji: "🐧", en: "Penguin", he: "פינגווין" },
          { id: "giraffe", emoji: "🦒", en: "Giraffe", he: "ג'ירפה" },
          { id: "zebra", emoji: "🦓", en: "Zebra", he: "זברה" },
          { id: "pig", emoji: "🐷", en: "Pig", he: "חזיר" }
        ]
      ]
    },
    {
      id: "colors",
      emoji: "🎨",
      he: "צבעים",
      bg: "linear-gradient(135deg, #fce7f3, #fbcfe8)",
      waves: [
        [
          { id: "red", emoji: "🔴", en: "Red", he: "אדום", swatch: "#ef4444" },
          { id: "blue", emoji: "🔵", en: "Blue", he: "כחול", swatch: "#3b82f6" },
          { id: "yellow", emoji: "🟡", en: "Yellow", he: "צהוב", swatch: "#facc15" },
          { id: "green", emoji: "🟢", en: "Green", he: "ירוק", swatch: "#22c55e" },
          { id: "orange", emoji: "🟠", en: "Orange", he: "כתום", swatch: "#f97316" },
          { id: "purple", emoji: "🟣", en: "Purple", he: "סגול", swatch: "#a855f7" },
          { id: "pink", emoji: "🩷", en: "Pink", he: "ורוד", swatch: "#ec4899" },
          { id: "black", emoji: "⚫", en: "Black", he: "שחור", swatch: "#1e293b" }
        ],
        [
          { id: "white", emoji: "⚪", en: "White", he: "לבן", swatch: "#f8fafc" },
          { id: "brown", emoji: "🟤", en: "Brown", he: "חום", swatch: "#92400e" },
          { id: "gray", emoji: "🩶", en: "Gray", he: "אפור", swatch: "#94a3b8" },
          { id: "gold", emoji: "🟡", en: "Gold", he: "זהב", swatch: "#eab308" },
          { id: "lightblue", emoji: "🩵", en: "Light blue", he: "תכלת", swatch: "#38bdf8" },
          { id: "darkgreen", emoji: "🌲", en: "Dark green", he: "ירוק כהה", swatch: "#15803d" }
        ]
      ]
    },
    {
      id: "numbers",
      emoji: "🔢",
      he: "מספרים",
      bg: "linear-gradient(135deg, #dbeafe, #bfdbfe)",
      waves: [
        [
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
        ],
        [
          { id: "eleven", emoji: "11", en: "Eleven", he: "אחת עשרה", numBadge: true },
          { id: "twelve", emoji: "12", en: "Twelve", he: "שתים עשרה", numBadge: true },
          { id: "thirteen", emoji: "13", en: "Thirteen", he: "שלוש עשרה", numBadge: true },
          { id: "fourteen", emoji: "14", en: "Fourteen", he: "ארבע עשרה", numBadge: true },
          { id: "fifteen", emoji: "15", en: "Fifteen", he: "חמש עשרה", numBadge: true },
          { id: "twenty", emoji: "20", en: "Twenty", he: "עשרים", numBadge: true }
        ]
      ]
    },
    {
      id: "food",
      emoji: "🍎",
      he: "אוכל ופירות",
      bg: "linear-gradient(135deg, #d1fae5, #a7f3d0)",
      waves: [
        [
          { id: "apple", emoji: "🍎", en: "Apple", he: "תפוח" },
          { id: "banana", emoji: "🍌", en: "Banana", he: "בננה" },
          { id: "pizza", emoji: "🍕", en: "Pizza", he: "פיצה" },
          { id: "water", emoji: "💧", en: "Water", he: "מים" },
          { id: "cake", emoji: "🎂", en: "Cake", he: "עוגה" },
          { id: "icecream", emoji: "🍦", en: "Ice cream", he: "גלידה" },
          { id: "bread", emoji: "🍞", en: "Bread", he: "לחם" },
          { id: "milk", emoji: "🥛", en: "Milk", he: "חלב" }
        ],
        [
          { id: "strawberry", emoji: "🍓", en: "Strawberry", he: "תות" },
          { id: "watermelon", emoji: "🍉", en: "Watermelon", he: "אבטיח" },
          { id: "cheese", emoji: "🧀", en: "Cheese", he: "גבינה" },
          { id: "cookie", emoji: "🍪", en: "Cookie", he: "עוגייה" },
          { id: "carrot", emoji: "🥕", en: "Carrot", he: "גזר" },
          { id: "grapes", emoji: "🍇", en: "Grapes", he: "ענבים" }
        ]
      ]
    },
    {
      id: "vehicles",
      emoji: "🚗",
      he: "כלי תחבורה",
      bg: "linear-gradient(135deg, #fee2e2, #fecaca)",
      waves: [
        [
          { id: "car", emoji: "🚗", en: "Car", he: "מכונית" },
          { id: "bus", emoji: "🚌", en: "Bus", he: "אוטובוס" },
          { id: "train", emoji: "🚂", en: "Train", he: "רכבת" },
          { id: "plane", emoji: "✈️", en: "Plane", he: "מטוס" },
          { id: "boat", emoji: "⛵", en: "Boat", he: "סירה" },
          { id: "bike", emoji: "🚲", en: "Bike", he: "אופניים" },
          { id: "truck", emoji: "🚚", en: "Truck", he: "משאית" },
          { id: "rocket", emoji: "🚀", en: "Rocket", he: "טיל" }
        ],
        [
          { id: "helicopter", emoji: "🚁", en: "Helicopter", he: "מסוק" },
          { id: "tractor", emoji: "🚜", en: "Tractor", he: "טרקטור" },
          { id: "taxi", emoji: "🚕", en: "Taxi", he: "מונית" },
          { id: "firetruck", emoji: "🚒", en: "Fire truck", he: "כבאית" },
          { id: "ship", emoji: "🚢", en: "Ship", he: "אונייה" },
          { id: "scooter", emoji: "🛴", en: "Scooter", he: "קורקינט" }
        ]
      ]
    },
    {
      id: "nature",
      emoji: "☀️",
      he: "טבע ושמיים",
      bg: "linear-gradient(135deg, #cffafe, #a5f3fc)",
      waves: [
        [
          { id: "sun", emoji: "☀️", en: "Sun", he: "שמש" },
          { id: "moon", emoji: "🌙", en: "Moon", he: "ירח" },
          { id: "star", emoji: "⭐", en: "Star", he: "כוכב" },
          { id: "rain", emoji: "🌧️", en: "Rain", he: "גשם" },
          { id: "tree", emoji: "🌳", en: "Tree", he: "עץ" },
          { id: "flower", emoji: "🌸", en: "Flower", he: "פרח" },
          { id: "cloud", emoji: "☁️", en: "Cloud", he: "ענן" },
          { id: "rainbow", emoji: "🌈", en: "Rainbow", he: "קשת בענן" }
        ],
        [
          { id: "snow", emoji: "❄️", en: "Snow", he: "שלג" },
          { id: "mountain", emoji: "⛰️", en: "Mountain", he: "הר" },
          { id: "wave", emoji: "🌊", en: "Ocean", he: "ים" },
          { id: "leaf", emoji: "🍃", en: "Leaf", he: "עלה" },
          { id: "sunflower", emoji: "🌻", en: "Sunflower", he: "חמנייה" },
          { id: "earth", emoji: "🌍", en: "Earth", he: "כדור הארץ" }
        ]
      ]
    },
    {
      id: "toys",
      emoji: "⚽",
      he: "צעצועים ובית",
      bg: "linear-gradient(135deg, #ede9fe, #ddd6fe)",
      waves: [
        [
          { id: "ball", emoji: "⚽", en: "Ball", he: "כדור" },
          { id: "book", emoji: "📖", en: "Book", he: "ספר" },
          { id: "bed", emoji: "🛏️", en: "Bed", he: "מיטה" },
          { id: "house", emoji: "🏠", en: "House", he: "בית" },
          { id: "key", emoji: "🔑", en: "Key", he: "מפתח" },
          { id: "chair", emoji: "🪑", en: "Chair", he: "כיסא" },
          { id: "clock", emoji: "⏰", en: "Clock", he: "שעון" },
          { id: "balloon", emoji: "🎈", en: "Balloon", he: "בלון" }
        ],
        [
          { id: "teddy", emoji: "🧸", en: "Teddy bear", he: "דובי" },
          { id: "robot", emoji: "🤖", en: "Robot", he: "רובוט" },
          { id: "kite", emoji: "🪁", en: "Kite", he: "עפיפון" },
          { id: "pencil", emoji: "✏️", en: "Pencil", he: "עיפרון" },
          { id: "guitar", emoji: "🎸", en: "Guitar", he: "גיטרה" },
          { id: "drum", emoji: "🥁", en: "Drum", he: "תוף" }
        ]
      ]
    },
    {
      id: "body_clothes",
      emoji: "👕",
      he: "גוף ובגדים",
      bg: "linear-gradient(135deg, #ffedd5, #fed7aa)",
      waves: [
        [
          { id: "eye", emoji: "👁️", en: "Eye", he: "עין" },
          { id: "ear", emoji: "👂", en: "Ear", he: "אוזן" },
          { id: "nose", emoji: "👃", en: "Nose", he: "אף" },
          { id: "hand", emoji: "✋", en: "Hand", he: "יד" },
          { id: "heart", emoji: "❤️", en: "Heart", he: "לב" },
          { id: "hat", emoji: "🧢", en: "Hat", he: "כובע" },
          { id: "shirt", emoji: "👕", en: "Shirt", he: "חולצה" },
          { id: "shoe", emoji: "👟", en: "Shoe", he: "נעל" }
        ],
        [
          { id: "mouth", emoji: "👄", en: "Mouth", he: "פה" },
          { id: "foot", emoji: "🦶", en: "Foot", he: "רגל" },
          { id: "pants", emoji: "👖", en: "Pants", he: "מכנסיים" },
          { id: "socks", emoji: "🧦", en: "Socks", he: "גרביים" },
          { id: "glasses", emoji: "👓", en: "Glasses", he: "משקפיים" },
          { id: "coat", emoji: "🧥", en: "Coat", he: "מעיל" }
        ]
      ]
    },
    {
      id: "feelings_actions",
      emoji: "😊",
      he: "רגשות ופעולות",
      bg: "linear-gradient(135deg, #fef9c3, #fde047)",
      waves: [
        [
          { id: "happy", emoji: "😊", en: "Happy", he: "שמח" },
          { id: "sad", emoji: "😢", en: "Sad", he: "עצוב" },
          { id: "sleep", emoji: "😴", en: "Sleep", he: "לישון" },
          { id: "run", emoji: "🏃", en: "Run", he: "לרוץ" },
          { id: "swim", emoji: "🏊", en: "Swim", he: "לשחות" },
          { id: "music", emoji: "🎵", en: "Music", he: "מוזיקה" },
          { id: "gift", emoji: "🎁", en: "Gift", he: "מתנה" },
          { id: "crown", emoji: "👑", en: "Crown", he: "כתר" }
        ],
        [
          { id: "dance", emoji: "💃", en: "Dance", he: "לרקוד" },
          { id: "sing", emoji: "🎤", en: "Sing", he: "לשיר" },
          { id: "jump", emoji: "🤸", en: "Jump", he: "לקפוץ" },
          { id: "clap", emoji: "👏", en: "Clap", he: "למחוא כפיים" },
          { id: "paint", emoji: "🖌️", en: "Paint", he: "לצייר" },
          { id: "wave_hi", emoji: "👋", en: "Hello", he: "שלום" }
        ]
      ]
    }
  ];

  // ===== משימה 2: משימות הקשבה קצרות באנגלית ברמת כיתה א' (2–4 מילים פשוטות וברורות!) =====
  const listeningSentencesWaves = [
    [
      { id: "ls_dog", enSentence: "I see a dog!", target: { id: "dog", emoji: "🐶", en: "Dog", he: "כלב" }, distractors: [{ id: "cat", emoji: "🐱", en: "Cat", he: "חתול" }, { id: "fish", emoji: "🐟", en: "Fish", he: "דג" }] },
      { id: "ls_apple", enSentence: "A red apple!", target: { id: "apple", emoji: "🍎", en: "Apple", he: "תפוח" }, distractors: [{ id: "banana", emoji: "🍌", en: "Banana", he: "בננה" }, { id: "bread", emoji: "🍞", en: "Bread", he: "לחם" }] },
      { id: "ls_sun", enSentence: "Look! The sun!", target: { id: "sun", emoji: "☀️", en: "Sun", he: "שמש" }, distractors: [{ id: "moon", emoji: "🌙", en: "Moon", he: "ירח" }, { id: "rain", emoji: "🌧️", en: "Rain", he: "גשם" }] },
      { id: "ls_car", enSentence: "A fast car!", target: { id: "car", emoji: "🚗", en: "Car", he: "מכונית" }, distractors: [{ id: "boat", emoji: "⛵", en: "Boat", he: "סירה" }, { id: "bike", emoji: "🚲", en: "Bike", he: "אופניים" }] },
      { id: "ls_happy", enSentence: "I am happy!", target: { id: "happy", emoji: "😊", en: "Happy", he: "שמח" }, distractors: [{ id: "sad", emoji: "😢", en: "Sad", he: "עצוב" }, { id: "sleep", emoji: "😴", en: "Sleep", he: "לישון" }] },
      { id: "ls_elephant", enSentence: "A big elephant!", target: { id: "elephant", emoji: "🐘", en: "Elephant", he: "פיל" }, distractors: [{ id: "bird", emoji: "🐦", en: "Bird", he: "ציפור" }, { id: "frog", emoji: "🐸", en: "Frog", he: "צפרדע" }] },
      { id: "ls_pizza", enSentence: "I like pizza!", target: { id: "pizza", emoji: "🍕", en: "Pizza", he: "פיצה" }, distractors: [{ id: "water", emoji: "💧", en: "Water", he: "מים" }, { id: "milk", emoji: "🥛", en: "Milk", he: "חלב" }] },
      { id: "ls_ball", enSentence: "Kick the ball!", target: { id: "ball", emoji: "⚽", en: "Ball", he: "כדור" }, distractors: [{ id: "book", emoji: "📖", en: "Book", he: "ספר" }, { id: "bed", emoji: "🛏️", en: "Bed", he: "מיטה" }] },
      { id: "ls_bird", enSentence: "A bird can fly!", target: { id: "bird", emoji: "🐦", en: "Bird", he: "ציפור" }, distractors: [{ id: "fish", emoji: "🐟", en: "Fish", he: "דג" }, { id: "cow", emoji: "🐮", en: "Cow", he: "פרה" }] },
      { id: "ls_cake", enSentence: "Happy birthday cake!", target: { id: "cake", emoji: "🎂", en: "Cake", he: "עוגה" }, distractors: [{ id: "apple", emoji: "🍎", en: "Apple", he: "תפוח" }, { id: "hat", emoji: "🧢", en: "Hat", he: "כובע" }] }
    ],
    [
      { id: "ls_frog", enSentence: "A green frog!", target: { id: "frog", emoji: "🐸", en: "Frog", he: "צפרדע" }, distractors: [{ id: "lion", emoji: "🦁", en: "Lion", he: "אריה" }, { id: "bear", emoji: "🐻", en: "Bear", he: "דוב" }, { id: "duck", emoji: "🦆", en: "Duck", he: "ברווז" }] },
      { id: "ls_moon", enSentence: "Good night, moon!", target: { id: "moon", emoji: "🌙", en: "Moon", he: "ירח" }, distractors: [{ id: "sun", emoji: "☀️", en: "Sun", he: "שמש" }, { id: "tree", emoji: "🌳", en: "Tree", he: "עץ" }, { id: "flower", emoji: "🌸", en: "Flower", he: "פרח" }] },
      { id: "ls_plane", enSentence: "Up goes the plane!", target: { id: "plane", emoji: "✈️", en: "Plane", he: "מטוס" }, distractors: [{ id: "train", emoji: "🚂", en: "Train", he: "רכבת" }, { id: "bus", emoji: "🚌", en: "Bus", he: "אוטובוס" }, { id: "boat", emoji: "⛵", en: "Boat", he: "סירה" }] },
      { id: "ls_icecream", enSentence: "Cold ice cream!", target: { id: "icecream", emoji: "🍦", en: "Ice cream", he: "גלידה" }, distractors: [{ id: "pizza", emoji: "🍕", en: "Pizza", he: "פיצה" }, { id: "bread", emoji: "🍞", en: "Bread", he: "לחם" }, { id: "carrot", emoji: "🥕", en: "Carrot", he: "גזר" }] },
      { id: "ls_swim", enSentence: "I can swim!", target: { id: "swim", emoji: "🏊", en: "Swim", he: "לשחות" }, distractors: [{ id: "run", emoji: "🏃", en: "Run", he: "לרוץ" }, { id: "sleep", emoji: "😴", en: "Sleep", he: "לישון" }, { id: "dance", emoji: "💃", en: "Dance", he: "לרקוד" }] },
      { id: "ls_rocket", enSentence: "Look! A rocket!", target: { id: "rocket", emoji: "🚀", en: "Rocket", he: "טיל" }, distractors: [{ id: "car", emoji: "🚗", en: "Car", he: "מכונית" }, { id: "truck", emoji: "🚚", en: "Truck", he: "משאית" }, { id: "bike", emoji: "🚲", en: "Bike", he: "אופניים" }] },
      { id: "ls_monkey", enSentence: "A funny monkey!", target: { id: "monkey", emoji: "🐵", en: "Monkey", he: "קוף" }, distractors: [{ id: "turtle", emoji: "🐢", en: "Turtle", he: "צב" }, { id: "bee", emoji: "🐝", en: "Bee", he: "דבורה" }, { id: "shark", emoji: "🦈", en: "Shark", he: "כריש" }] },
      { id: "ls_rainbow", enSentence: "A pretty rainbow!", target: { id: "rainbow", emoji: "🌈", en: "Rainbow", he: "קשת בענן" }, distractors: [{ id: "rain", emoji: "🌧️", en: "Rain", he: "גשם" }, { id: "snow", emoji: "❄️", en: "Snow", he: "שלג" }, { id: "cloud", emoji: "☁️", en: "Cloud", he: "ענן" }] },
      { id: "ls_house", enSentence: "This is my house!", target: { id: "house", emoji: "🏠", en: "House", he: "בית" }, distractors: [{ id: "chair", emoji: "🪑", en: "Chair", he: "כיסא" }, { id: "key", emoji: "🔑", en: "Key", he: "מפתח" }, { id: "clock", emoji: "⏰", en: "Clock", he: "שעון" }] },
      { id: "ls_music", enSentence: "Listen to the music!", target: { id: "music", emoji: "🎵", en: "Music", he: "מוזיקה" }, distractors: [{ id: "book", emoji: "📖", en: "Book", he: "ספר" }, { id: "gift", emoji: "🎁", en: "Gift", he: "מתנה" }, { id: "hat", emoji: "🧢", en: "Hat", he: "כובע" }] }
    ]
  ];

  // ===== משימה 3: צלילי אותיות ABC מלא (A עד Z, שני גלים!) עם סינון לפי אות מקסימלית שנבחרה =====
  const phonicsWaves = [
    [
      { letter: "A", soundGroup: "ae", heSound: "בצליל אַה", id: "apple", emoji: "🍎", en: "Apple", he: "תפוח" },
      { letter: "B", soundGroup: "b", heSound: "בצליל בְּ", id: "ball", emoji: "⚽", en: "Ball", he: "כדור" },
      { letter: "C", soundGroup: "k", heSound: "בצליל קְ", id: "cat", emoji: "🐱", en: "Cat", he: "חתול" },
      { letter: "D", soundGroup: "d", heSound: "בצליל דְּ", id: "dog", emoji: "🐶", en: "Dog", he: "כלב" },
      { letter: "E", soundGroup: "ae", heSound: "בצליל אֶה", id: "elephant", emoji: "🐘", en: "Elephant", he: "פיל" },
      { letter: "F", soundGroup: "f", heSound: "בצליל פְֿ, כמו פ רפה", id: "fish", emoji: "🐟", en: "Fish", he: "דג" },
      { letter: "G", soundGroup: "g", heSound: "בצליל גְּ", id: "grapes", emoji: "🍇", en: "Grapes", he: "ענבים" },
      { letter: "H", soundGroup: "h", heSound: "בצליל הְ", id: "hat", emoji: "🧢", en: "Hat", he: "כובע" },
      { letter: "I", soundGroup: "i", heSound: "בצליל אִי", id: "icecream", emoji: "🍦", en: "Ice cream", he: "גלידה" },
      { letter: "J", soundGroup: "j", heSound: "בצליל ג׳", id: "juice", emoji: "🧃", en: "Juice", he: "מיץ" },
      { letter: "K", soundGroup: "k", heSound: "בצליל קְ", id: "key", emoji: "🔑", en: "Key", he: "מפתח" },
      { letter: "L", soundGroup: "l", heSound: "בצליל לְ", id: "lion", emoji: "🦁", en: "Lion", he: "אריה" },
      { letter: "M", soundGroup: "m", heSound: "בצליל מְ", id: "moon", emoji: "🌙", en: "Moon", he: "ירח" },
      { letter: "N", soundGroup: "n", heSound: "בצליל נְ", id: "nose", emoji: "👃", en: "Nose", he: "אף" },
      { letter: "O", soundGroup: "o", heSound: "בצליל אוֹ", id: "orange_fruit", emoji: "🍊", en: "Orange", he: "תפוז" },
      { letter: "P", soundGroup: "p", heSound: "בצליל פְּ דגושה", id: "pizza", emoji: "🍕", en: "Pizza", he: "פיצה" },
      { letter: "Q", soundGroup: "kw", heSound: "בצליל קְוו", id: "queen", emoji: "👸", en: "Queen", he: "מלכה" },
      { letter: "R", soundGroup: "r", heSound: "בצליל רְ", id: "rocket", emoji: "🚀", en: "Rocket", he: "טיל" },
      { letter: "S", soundGroup: "s", heSound: "בצליל סְ", id: "sun", emoji: "☀️", en: "Sun", he: "שמש" },
      { letter: "T", soundGroup: "t", heSound: "בצליל טְ", id: "tree", emoji: "🌳", en: "Tree", he: "עץ" },
      { letter: "U", soundGroup: "u", heSound: "בצליל אַה", id: "umbrella", emoji: "☂️", en: "Umbrella", he: "מטרייה" },
      { letter: "V", soundGroup: "v", heSound: "בצליל וְ", id: "van", emoji: "🚐", en: "Van", he: "מיניבוס" },
      { letter: "W", soundGroup: "w", heSound: "בצליל וו", id: "water", emoji: "💧", en: "Water", he: "מים" },
      { letter: "X", soundGroup: "x", heSound: "בצליל אֶקְס", id: "xray", emoji: "🩻", en: "X-ray", he: "רנטגן" },
      { letter: "Y", soundGroup: "y", heSound: "בצליל יְ", id: "yellow", emoji: "🟡", en: "Yellow", he: "צהוב", swatch: "#facc15" },
      { letter: "Z", soundGroup: "z", heSound: "בצליל זְ", id: "zebra", emoji: "🦓", en: "Zebra", he: "זברה" }
    ],
    [
      { letter: "A", soundGroup: "ae", heSound: "בצליל אַה", id: "ant", emoji: "🐜", en: "Ant", he: "נמלה" },
      { letter: "B", soundGroup: "b", heSound: "בצליל בְּ", id: "banana", emoji: "🍌", en: "Banana", he: "בננה" },
      { letter: "C", soundGroup: "k", heSound: "בצליל קְ", id: "car", emoji: "🚗", en: "Car", he: "מכונית" },
      { letter: "D", soundGroup: "d", heSound: "בצליל דְּ", id: "duck", emoji: "🦆", en: "Duck", he: "ברווז" },
      { letter: "E", soundGroup: "ae", heSound: "בצליל אֶה", id: "egg", emoji: "🥚", en: "Egg", he: "ביצה" },
      { letter: "F", soundGroup: "f", heSound: "בצליל פְֿ, כמו פ רפה", id: "frog", emoji: "🐸", en: "Frog", he: "צפרדע" },
      { letter: "G", soundGroup: "g", heSound: "בצליל גְּ", id: "guitar", emoji: "🎸", en: "Guitar", he: "גיטרה" },
      { letter: "H", soundGroup: "h", heSound: "בצליל הְ", id: "house", emoji: "🏠", en: "House", he: "בית" },
      { letter: "I", soundGroup: "i", heSound: "בצליל אִי", id: "island", emoji: "🏝️", en: "Island", he: "אי" },
      { letter: "J", soundGroup: "j", heSound: "בצליל ג׳", id: "jump", emoji: "🤸", en: "Jump", he: "לקפוץ" },
      { letter: "K", soundGroup: "k", heSound: "בצליל קְ", id: "kite", emoji: "🪁", en: "Kite", he: "עפיפון" },
      { letter: "L", soundGroup: "l", heSound: "בצליל לְ", id: "leaf", emoji: "🍃", en: "Leaf", he: "עלה" },
      { letter: "M", soundGroup: "m", heSound: "בצליל מְ", id: "monkey", emoji: "🐵", en: "Monkey", he: "קוף" },
      { letter: "N", soundGroup: "n", heSound: "בצליל נְ", id: "nose", emoji: "👃", en: "Nose", he: "אף" },
      { letter: "O", soundGroup: "o", heSound: "בצליל אוֹ", id: "owl", emoji: "🦉", en: "Owl", he: "ינשוף" },
      { letter: "P", soundGroup: "p", heSound: "בצליל פְּ דגושה", id: "penguin", emoji: "🐧", en: "Penguin", he: "פינגווין" },
      { letter: "Q", soundGroup: "kw", heSound: "בצליל קְוו", id: "queen", emoji: "👸", en: "Queen", he: "מלכה" },
      { letter: "R", soundGroup: "r", heSound: "בצליל רְ", id: "rabbit", emoji: "🐰", en: "Rabbit", he: "ארנב" },
      { letter: "S", soundGroup: "s", heSound: "בצליל סְ", id: "star", emoji: "⭐", en: "Star", he: "כוכב" },
      { letter: "T", soundGroup: "t", heSound: "בצליל טְ", id: "tiger", emoji: "🐯", en: "Tiger", he: "נמר" },
      { letter: "U", soundGroup: "u", heSound: "בצליל אַה", id: "umbrella", emoji: "☂️", en: "Umbrella", he: "מטרייה" },
      { letter: "V", soundGroup: "v", heSound: "בצליל וְ", id: "volcano", emoji: "🌋", en: "Volcano", he: "הר געש" },
      { letter: "W", soundGroup: "w", heSound: "בצליל וו", id: "whale", emoji: "🐳", en: "Whale", he: "לווייתן" },
      { letter: "X", soundGroup: "x", heSound: "בצליל אֶקְס", id: "xray", emoji: "🩻", en: "X-ray", he: "רנטגן" },
      { letter: "Y", soundGroup: "y", heSound: "בצליל יְ", id: "yellow", emoji: "🟡", en: "Yellow", he: "צהוב", swatch: "#facc15" },
      { letter: "Z", soundGroup: "z", heSound: "בצליל זְ", id: "zebra", emoji: "🦓", en: "Zebra", he: "זברה" }
    ]
  ];

  // ===== משימה 6: אלוף ההקשבה — ספירה וצירופים פשוטים באנגלית לכיתה א' =====
  const comboListeningWaves = [
    [
      { id: "c_2apples", enPhrase: "Two apples!", target: { id: "two_apples", emoji: "🍎🍎", en: "Two apples", he: "שני תפוחים" }, distractors: [{ id: "one_apple", emoji: "🍎", en: "One apple", he: "תפוח אחד" }, { id: "three_apples", emoji: "🍎🍎🍎", en: "Three apples", he: "שלושה תפוחים" }] },
      { id: "c_3stars", enPhrase: "Three stars!", target: { id: "three_stars", emoji: "⭐⭐⭐", en: "Three stars", he: "שלושה כוכבים" }, distractors: [{ id: "one_star", emoji: "⭐", en: "One star", he: "כוכב אחד" }, { id: "two_stars", emoji: "⭐⭐", en: "Two stars", he: "שני כוכבים" }] },
      { id: "c_redheart", enPhrase: "A red heart!", target: { id: "red_heart", emoji: "❤️", en: "Red heart", he: "לב אדום" }, distractors: [{ id: "blue_heart", emoji: "💙", en: "Blue heart", he: "לב כחול" }, { id: "yellow_heart", emoji: "💛", en: "Yellow heart", he: "לב צהוב" }] },
      { id: "c_2dogs", enPhrase: "Two dogs!", target: { id: "two_dogs", emoji: "🐶🐶", en: "Two dogs", he: "שני כלבים" }, distractors: [{ id: "one_dog", emoji: "🐶", en: "One dog", he: "כלב אחד" }, { id: "two_cats", emoji: "🐱🐱", en: "Two cats", he: "שני חתולים" }] },
      { id: "c_blueheart", enPhrase: "A blue heart!", target: { id: "blue_heart", emoji: "💙", en: "Blue heart", he: "לב כחול" }, distractors: [{ id: "red_heart", emoji: "❤️", en: "Red heart", he: "לב אדום" }, { id: "green_heart", emoji: "💚", en: "Green heart", he: "לב ירוק" }] },
      { id: "c_4balloons", enPhrase: "Four balloons!", target: { id: "four_balloons", emoji: "🎈🎈🎈🎈", en: "Four balloons", he: "ארבעה בלונים" }, distractors: [{ id: "two_balloons", emoji: "🎈🎈", en: "Two balloons", he: "שני בלונים" }, { id: "one_balloon", emoji: "🎈", en: "One balloon", he: "בלון אחד" }] },
      { id: "c_yellowsun", enPhrase: "A yellow sun!", target: { id: "sun", emoji: "☀️", en: "Yellow sun", he: "שמש צהובה" }, distractors: [{ id: "cloud", emoji: "☁️", en: "White cloud", he: "ענן לבן" }, { id: "rain", emoji: "🌧️", en: "Rain", he: "גשם" }] },
      { id: "c_3fish", enPhrase: "Three fish!", target: { id: "three_fish", emoji: "🐟🐟🐟", en: "Three fish", he: "שלושה דגים" }, distractors: [{ id: "one_fish", emoji: "🐟", en: "One fish", he: "דג אחד" }, { id: "three_birds", emoji: "🐦🐦🐦", en: "Three birds", he: "שלוש ציפורים" }] },
      { id: "c_greenleaf", enPhrase: "A green leaf!", target: { id: "green_leaf", emoji: "🍃", en: "Green leaf", he: "עלה ירוק" }, distractors: [{ id: "pink_flower", emoji: "🌸", en: "Pink flower", he: "פרח ורוד" }, { id: "red_apple", emoji: "🍎", en: "Red apple", he: "תפוח אדום" }] },
      { id: "c_2cars", enPhrase: "Two cars!", target: { id: "two_cars", emoji: "🚗🚗", en: "Two cars", he: "שתי מכוניות" }, distractors: [{ id: "one_car", emoji: "🚗", en: "One car", he: "מכונית אחת" }, { id: "two_bikes", emoji: "🚲🚲", en: "Two bikes", he: "שני אופניים" }] }
    ],
    [
      { id: "c_5flowers", enPhrase: "Five flowers!", target: { id: "five_flowers", emoji: "🌸🌸🌸🌸🌸", en: "Five flowers", he: "חמישה פרחים" }, distractors: [{ id: "two_flowers", emoji: "🌸🌸", en: "Two flowers", he: "שני פרחים" }, { id: "three_flowers", emoji: "🌸🌸🌸", en: "Three flowers", he: "שלושה פרחים" }] },
      { id: "c_purplegrapes", enPhrase: "Purple grapes!", target: { id: "grapes", emoji: "🍇", en: "Purple grapes", he: "ענבים סגולים" }, distractors: [{ id: "banana", emoji: "🍌", en: "Yellow banana", he: "בננה צהובה" }, { id: "strawberry", emoji: "🍓", en: "Red strawberry", he: "תות אדום" }] },
      { id: "c_2rockets", enPhrase: "Two rockets!", target: { id: "two_rockets", emoji: "🚀🚀", en: "Two rockets", he: "שני טילים" }, distractors: [{ id: "one_rocket", emoji: "🚀", en: "One rocket", he: "טיל אחד" }, { id: "two_planes", emoji: "✈️✈️", en: "Two planes", he: "שני מטוסים" }] },
      { id: "c_3cakes", enPhrase: "Three cakes!", target: { id: "three_cakes", emoji: "🎂🎂🎂", en: "Three cakes", he: "שלוש עוגות" }, distractors: [{ id: "one_cake", emoji: "🎂", en: "One cake", he: "עוגה אחת" }, { id: "two_pizzas", emoji: "🍕🍕", en: "Two pizzas", he: "שתי פיצות" }] },
      { id: "c_greenheart", enPhrase: "A green heart!", target: { id: "green_heart", emoji: "💚", en: "Green heart", he: "לב ירוק" }, distractors: [{ id: "purple_heart", emoji: "💜", en: "Purple heart", he: "לב סגול" }, { id: "red_heart", emoji: "❤️", en: "Red heart", he: "לב אדום" }] },
      { id: "c_2lions", enPhrase: "Two lions!", target: { id: "two_lions", emoji: "🦁🦁", en: "Two lions", he: "שני אריות" }, distractors: [{ id: "one_lion", emoji: "🦁", en: "One lion", he: "אריה אחד" }, { id: "two_bears", emoji: "🐻🐻", en: "Two bears", he: "שני דובים" }] },
      { id: "c_3balls", enPhrase: "Three balls!", target: { id: "three_balls", emoji: "⚽⚽⚽", en: "Three balls", he: "שלושה כדורים" }, distractors: [{ id: "one_ball", emoji: "⚽", en: "One ball", he: "כדור אחד" }, { id: "two_balls", emoji: "⚽⚽", en: "Two balls", he: "שני כדורים" }] },
      { id: "c_2cookies", enPhrase: "Two cookies!", target: { id: "two_cookies", emoji: "🍪🍪", en: "Two cookies", he: "שתי עוגיות" }, distractors: [{ id: "one_cookie", emoji: "🍪", en: "One cookie", he: "עוגייה אחת" }, { id: "three_cookies", emoji: "🍪🍪🍪", en: "Three cookies", he: "שלוש עוגיות" }] },
      { id: "c_yellowstar", enPhrase: "A yellow star!", target: { id: "star", emoji: "⭐", en: "Yellow star", he: "כוכב צהוב" }, distractors: [{ id: "moon", emoji: "🌙", en: "Moon", he: "ירח" }, { id: "rainbow", emoji: "🌈", en: "Rainbow", he: "קשת בענן" }] },
      { id: "c_2crowns", enPhrase: "Two crowns!", target: { id: "two_crowns", emoji: "👑👑", en: "Two crowns", he: "שני כתרים" }, distractors: [{ id: "one_crown", emoji: "👑", en: "One crown", he: "כתר אחד" }, { id: "two_gifts", emoji: "🎁🎁", en: "Two gifts", he: "שתי מתנות" }] }
    ]
  ];

  topics.forEach((t) => {
    t.words = t.waves[0];
  });

  function getTopicWave(topic, roundIndex = 0) {
    if (!topic || !topic.waves || !topic.waves.length) return [];
    const safeRound = Math.max(0, roundIndex);
    return topic.waves[safeRound % topic.waves.length];
  }

  function getAllWordsForRound(roundIndex = 0) {
    const out = [];
    const seen = new Set();
    topics.forEach((t) => {
      getTopicWave(t, roundIndex).forEach((w) => {
        if (!seen.has(w.id)) {
          seen.add(w.id);
          out.push(w);
        }
      });
    });
    return out;
  }

  function getAllTopicWords(topic) {
    if (!topic || !topic.waves) return [];
    return topic.waves.reduce((acc, w) => acc.concat(w), []);
  }

  // ===== 6 המשימות השונות על מסלול הנחש =====
  const missions = [
    {
      id: "mission_unified_find_word",
      number: 1,
      type: "find_word",
      emoji: "🎯",
      previewPics: ["🦁", "🎨", "🍎", "🚗"],
      he: "מצא את המילה — כל הנושאים",
      introHe: "משימה מספר אחת! מצא את התמונה מכל הנושאים!",
      bg: "linear-gradient(135deg, #fef3c7, #fde68a)",
      totalStages: 15,
      difficulty: 1,
      bonusStars: 15,
      isUnified: true
    },
    {
      id: "mission_listening_sentences",
      number: 2,
      type: "listening",
      emoji: "👂",
      previewPics: ["🐶", "☀️", "🍕"],
      he: "הקשבה באנגלית — משפטים קצרים",
      introHe: "משימה מספר שתיים! הקשבה באנגלית! הקשב למשפט הקצר ובחר את התמונה המתאימה!",
      bg: "linear-gradient(135deg, #dbeafe, #a5f3fc)",
      totalStages: 10,
      difficulty: 2,
      bonusStars: 10
    },
    {
      id: "mission_abc_phonics",
      number: 3,
      type: "phonics",
      emoji: "🔤",
      previewPics: ["🍎", "⚽", "🐱"],
      he: "צלילי אותיות ABC",
      introHe: "משימה מספר שלוש! צלילי האותיות באנגלית! הקשב לאות ולצליל הפותח שלה ובחר את התמונה שמתאימה!",
      bg: "linear-gradient(135deg, #fce7f3, #fbcfe8)",
      totalStages: 10,
      difficulty: 2,
      bonusStars: 10
    },
    {
      id: "mission_english_yesno",
      number: 4,
      type: "yesno",
      emoji: "✅",
      previewPics: ["🦁", "✅", "❌"],
      he: "נכון או לא נכון באנגלית",
      introHe: "משימה מספר ארבע! נכון או לא נכון באנגלית! הקשב ובחר ירוק כן או אדום לא!",
      bg: "linear-gradient(135deg, #d1fae5, #a7f3d0)",
      totalStages: 10,
      difficulty: 3,
      bonusStars: 10
    },
    {
      id: "mission_double_words",
      number: 5,
      type: "double",
      emoji: "✌️",
      previewPics: ["🐶", "➕", "🐱"],
      he: "מצא שתי מילים באנגלית",
      introHe: "משימה מספר חמש! המשימה הכפולה! הקשב לשתי מילים באנגלית ולחץ על שתיהן!",
      bg: "linear-gradient(135deg, #ede9fe, #ddd6fe)",
      totalStages: 10,
      difficulty: 4,
      bonusStars: 15
    },
    {
      id: "mission_combo_champion",
      number: 6,
      type: "combo",
      emoji: "👑",
      previewPics: ["🍎🍎", "⭐⭐⭐", "❤️"],
      he: "אלוף ההקשבה — ספירה וצבעים",
      introHe: "משימה מספר שש! אלוף ההקשבה באנגלית! הקשב למספר או לצבע ובחר את התמונה הנכונה!",
      bg: "linear-gradient(135deg, #ffedd5, #fed7aa 50%, #fef08a)",
      totalStages: 10,
      difficulty: 5,
      bonusStars: 20,
      isTreasure: true
    }
  ];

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
      spokenHe: "הישג אוזן חדה! סיימת את משימת ההקשבה באנגלית!",
      check: (state) => state.completedMissions.includes("mission_listening_sentences")
    },
    {
      id: "abc_star",
      emoji: "🔤",
      title: "אלוף האותיות",
      spokenHe: "הישג אלוף האותיות! סיימת את משימת צלילי ה-ABC!",
      check: (state) => state.completedMissions.includes("mission_abc_phonics")
    },
    {
      id: "yesno_pro",
      emoji: "✅",
      title: "בלש אמת",
      spokenHe: "הישג בלש אמת! סיימת את משימת נכון או לא נכון באנגלית!",
      check: (state) => state.completedMissions.includes("mission_english_yesno")
    },
    {
      id: "double_hero",
      emoji: "✌️",
      title: "כוח כפול",
      spokenHe: "הישג כוח כפול! סיימת את המשימה הכפולה!",
      check: (state) => state.completedMissions.includes("mission_double_words")
    },
    {
      id: "animals_friend",
      emoji: "🦁",
      title: "חבר החיות",
      spokenHe: "הישג חבר החיות! למדת מילים בנושא החיות!",
      check: (state) => {
        const ids = getAllTopicWords(topics[0]).map((w) => w.id);
        return ids.filter((id) => state.masteredWords.includes(id)).length >= 3;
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
      id: "stars_50",
      emoji: "🏅",
      title: "חמישים כוכבים",
      spokenHe: "הישג חמישים כוכבים! אספת כבר חמישים כוכבים!",
      check: (state) => state.stars >= 50
    },
    {
      id: "repeat_explorer",
      emoji: "🔄",
      title: "שחקן חוזר",
      spokenHe: "הישג שחקן חוזר! התחלת סבב חדש עם מילים ומשימות חדשות!",
      check: (state) =>
        Object.values(state.missionRounds || {}).some((r) => typeof r === "number" && r >= 2)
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
      spokenHe: "הישג יהלום העל! סיימת את כל שש המשימות השונות!",
      check: (state) => state.completedMissions.length >= missions.length
    }
  ];

  window.GAME_DATA = {
    topics,
    missions,
    achievements,
    listeningSentencesWaves,
    phonicsWaves,
    comboListeningWaves,
    getTopicWave,
    getAllWordsForRound,
    getAllTopicWords
  };
})();
