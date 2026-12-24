// 10 משימות מדורגות עם 3 גלים שונים של מילים לכל נושא — כל סבב חוזר מביא מילים ומשימות חדשות לגמרי באותו נושא!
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
      bonusStars: 10,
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
      missionNumber: 2,
      emoji: "🎨",
      he: "צבעים",
      en: "Colors",
      bg: "linear-gradient(135deg, #fce7f3, #fbcfe8)",
      totalStages: 10,
      difficulty: 1,
      optionRange: [3, 3],
      bonusStars: 10,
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
          { id: "darkgreen", emoji: "🌲", en: "Dark green", he: "ירוק כהה", swatch: "#15803d" },
          { id: "magenta", emoji: "🌺", en: "Magenta", he: "מג'נטה", swatch: "#d946ef" },
          { id: "turquoise", emoji: "💎", en: "Turquoise", he: "טורקיז", swatch: "#14b8a6" }
        ],
        [
          { id: "red_heart", emoji: "❤️", en: "Red heart", he: "לב אדום" },
          { id: "blue_star", emoji: "💙", en: "Blue heart", he: "לב כחול" },
          { id: "yellow_star", emoji: "💛", en: "Yellow heart", he: "לב צהוב" },
          { id: "green_leaf", emoji: "🍀", en: "Green leaf", he: "עלה ירוק" },
          { id: "orange_fruit", emoji: "🍊", en: "Orange fruit", he: "תפוז כתום" },
          { id: "purple_grape", emoji: "🍇", en: "Purple grapes", he: "ענבים סגולים" },
          { id: "pink_flower", emoji: "🌷", en: "Pink flower", he: "פרח ורוד" },
          { id: "white_cloud", emoji: "☁️", en: "White cloud", he: "ענן לבן" }
        ]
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
      bonusStars: 10,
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
          { id: "sixteen", emoji: "16", en: "Sixteen", he: "שש עשרה", numBadge: true },
          { id: "seventeen", emoji: "17", en: "Seventeen", he: "שבע עשרה", numBadge: true },
          { id: "eighteen", emoji: "18", en: "Eighteen", he: "שמונה עשרה", numBadge: true },
          { id: "nineteen", emoji: "19", en: "Nineteen", he: "תשע עשרה", numBadge: true },
          { id: "twenty", emoji: "20", en: "Twenty", he: "עשרים", numBadge: true }
        ],
        [
          { id: "cnt_1", emoji: "🍎", en: "One apple", he: "תפוח אחד" },
          { id: "cnt_2", emoji: "⭐⭐", en: "Two stars", he: "שני כוכבים" },
          { id: "cnt_3", emoji: "🎈🎈🎈", en: "Three balloons", he: "שלושה בלונים" },
          { id: "cnt_4", emoji: "🐶🐶🐶🐶", en: "Four dogs", he: "ארבעה כלבים" },
          { id: "cnt_5", emoji: "🌸🌸🌸🌸🌸", en: "Five flowers", he: "חמישה פרחים" },
          { id: "thirty", emoji: "30", en: "Thirty", he: "שלושים", numBadge: true },
          { id: "fifty", emoji: "50", en: "Fifty", he: "חמישים", numBadge: true },
          { id: "hundred", emoji: "💯", en: "One hundred", he: "מאה" }
        ]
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
      bonusStars: 15,
      waves: [
        [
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
        ],
        [
          { id: "strawberry", emoji: "🍓", en: "Strawberry", he: "תות" },
          { id: "watermelon", emoji: "🍉", en: "Watermelon", he: "אבטיח" },
          { id: "cheese", emoji: "🧀", en: "Cheese", he: "גבינה" },
          { id: "cookie", emoji: "🍪", en: "Cookie", he: "עוגייה" },
          { id: "carrot", emoji: "🥕", en: "Carrot", he: "גזר" },
          { id: "corn", emoji: "🌽", en: "Corn", he: "תירס" },
          { id: "burger", emoji: "🍔", en: "Burger", he: "המבורגר" },
          { id: "fries", emoji: "🍟", en: "Fries", he: "צ'יפס" }
        ],
        [
          { id: "pineapple", emoji: "🍍", en: "Pineapple", he: "אננס" },
          { id: "cherry", emoji: "🍒", en: "Cherry", he: "דובדבן" },
          { id: "avocado", emoji: "🥑", en: "Avocado", he: "אבוקדו" },
          { id: "tomato", emoji: "🍅", en: "Tomato", he: "עגבנייה" },
          { id: "donut", emoji: "🍩", en: "Donut", he: "סופגנייה" },
          { id: "chocolate", emoji: "🍫", en: "Chocolate", he: "שוקולד" },
          { id: "honey", emoji: "🍯", en: "Honey", he: "דבש" },
          { id: "popcorn", emoji: "🍿", en: "Popcorn", he: "פופקורן" }
        ]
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
      bonusStars: 15,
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
          { id: "ambulance", emoji: "🚑", en: "Ambulance", he: "אמבולנס" },
          { id: "firetruck", emoji: "🚒", en: "Fire truck", he: "כבאית" },
          { id: "policecar", emoji: "🚓", en: "Police car", he: "ניידת משטרה" },
          { id: "ship", emoji: "🚢", en: "Ship", he: "אונייה" },
          { id: "motorcycle", emoji: "🏍️", en: "Motorcycle", he: "אופנוע" }
        ],
        [
          { id: "scooter", emoji: "🛴", en: "Scooter", he: "קורקינט" },
          { id: "skateboard", emoji: "🛹", en: "Skateboard", he: "סקייטבורד" },
          { id: "submarine", emoji: "🛳️", en: "Big ship", he: "ספינה גדולה" },
          { id: "racecar", emoji: "🏎️", en: "Race car", he: "מכונית מרוץ" },
          { id: "van", emoji: "🚐", en: "Van", he: "מיניבוס" },
          { id: "balloon_air", emoji: "🎈", en: "Balloon", he: "בלון" },
          { id: "ufo", emoji: "🛸", en: "Spaceship", he: "חללית" },
          { id: "metro", emoji: "🚇", en: "Subway", he: "רכבת תחתית" }
        ]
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
      bonusStars: 15,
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
          { id: "lightning", emoji: "⚡", en: "Lightning", he: "ברק" },
          { id: "mountain", emoji: "⛰️", en: "Mountain", he: "הר" },
          { id: "wave", emoji: "🌊", en: "Ocean", he: "ים" },
          { id: "leaf", emoji: "🍃", en: "Leaf", he: "עלה" },
          { id: "cactus", emoji: "🌵", en: "Cactus", he: "קקטוס" },
          { id: "mushroom", emoji: "🍄", en: "Mushroom", he: "פטרייה" },
          { id: "earth", emoji: "🌍", en: "Earth", he: "כדור הארץ" }
        ],
        [
          { id: "volcano", emoji: "🌋", en: "Volcano", he: "הר געש" },
          { id: "island", emoji: "🏝️", en: "Island", he: "אי" },
          { id: "wind", emoji: "💨", en: "Wind", he: "רוח" },
          { id: "sunflower", emoji: "🌻", en: "Sunflower", he: "חמנייה" },
          { id: "rose", emoji: "🌹", en: "Rose", he: "ורד" },
          { id: "palm", emoji: "🌴", en: "Palm tree", he: "עץ דקל" },
          { id: "shell", emoji: "🐚", en: "Shell", he: "צדף" },
          { id: "comet", emoji: "☄️", en: "Comet", he: "כוכב שביט" }
        ]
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
      bonusStars: 15,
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
          { id: "puzzle", emoji: "🧩", en: "Puzzle", he: "פאזל" },
          { id: "kite", emoji: "🪁", en: "Kite", he: "עפיפון" },
          { id: "door", emoji: "🚪", en: "Door", he: "דלת" },
          { id: "lamp", emoji: "💡", en: "Light", he: "אור" },
          { id: "pencil", emoji: "✏️", en: "Pencil", he: "עיפרון" },
          { id: "backpack", emoji: "🎒", en: "Backpack", he: "תיק גב" }
        ],
        [
          { id: "basketball", emoji: "🏀", en: "Basketball", he: "כדורסל" },
          { id: "drum", emoji: "🥁", en: "Drum", he: "תוף" },
          { id: "guitar", emoji: "🎸", en: "Guitar", he: "גיטרה" },
          { id: "camera", emoji: "📷", en: "Camera", he: "מצלמה" },
          { id: "tv", emoji: "📺", en: "Television", he: "טלוויזיה" },
          { id: "phone", emoji: "📱", en: "Phone", he: "טלפון" },
          { id: "umbrella", emoji: "☂️", en: "Umbrella", he: "מטרייה" },
          { id: "magnet", emoji: "🧲", en: "Magnet", he: "מגנט" }
        ]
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
      bonusStars: 20,
      waves: [
        [
          { id: "eye", emoji: "👁️", en: "Eye", he: "עין" },
          { id: "ear", emoji: "👂", en: "Ear", he: "אוזן" },
          { id: "nose", emoji: "👃", en: "Nose", he: "אף" },
          { id: "hand", emoji: "✋", en: "Hand", he: "יד" },
          { id: "heart", emoji: "❤️", en: "Heart", he: "לב" },
          { id: "hat", emoji: "🧢", en: "Hat", he: "כובע" },
          { id: "shirt", emoji: "👕", en: "Shirt", he: "חולצה" },
          { id: "shoe", emoji: "👟", en: "Shoe", he: "נעל" },
          { id: "glasses", emoji: "👓", en: "Glasses", he: "משקפיים" }
        ],
        [
          { id: "mouth", emoji: "👄", en: "Mouth", he: "פה" },
          { id: "tooth", emoji: "🦷", en: "Tooth", he: "שן" },
          { id: "foot", emoji: "🦶", en: "Foot", he: "רגל" },
          { id: "pants", emoji: "👖", en: "Pants", he: "מכנסיים" },
          { id: "coat", emoji: "🧥", en: "Coat", he: "מעיל" },
          { id: "socks", emoji: "🧦", en: "Socks", he: "גרביים" },
          { id: "dress", emoji: "👗", en: "Dress", he: "שמלה" },
          { id: "gloves", emoji: "🧤", en: "Gloves", he: "כפפות" }
        ],
        [
          { id: "scarf", emoji: "🧣", en: "Scarf", he: "צעיף" },
          { id: "boots", emoji: "🥾", en: "Boots", he: "מגפיים" },
          { id: "sunglasses", emoji: "🕶️", en: "Sunglasses", he: "משקפי שמש" },
          { id: "watch", emoji: "⌚", en: "Watch", he: "שעון יד" },
          { id: "ring", emoji: "💍", en: "Ring", he: "טבעת" },
          { id: "brain", emoji: "🧠", en: "Brain", he: "מוח" },
          { id: "muscle", emoji: "💪", en: "Strong", he: "חזק" },
          { id: "crown_hat", emoji: "👑", en: "Crown", he: "כתר" }
        ]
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
      bonusStars: 20,
      waves: [
        [
          { id: "happy", emoji: "😊", en: "Happy", he: "שמח" },
          { id: "sad", emoji: "😢", en: "Sad", he: "עצוב" },
          { id: "sleep", emoji: "😴", en: "Sleep", he: "לישון" },
          { id: "run", emoji: "🏃", en: "Run", he: "לרוץ" },
          { id: "swim", emoji: "🏊", en: "Swim", he: "לשחות" },
          { id: "music", emoji: "🎵", en: "Music", he: "מוזיקה" },
          { id: "gift", emoji: "🎁", en: "Gift", he: "מתנה" },
          { id: "fire", emoji: "🔥", en: "Fire", he: "אש" },
          { id: "crown", emoji: "👑", en: "Crown", he: "כתר" }
        ],
        [
          { id: "laugh", emoji: "😂", en: "Laugh", he: "לצחוק" },
          { id: "angry", emoji: "😠", en: "Angry", he: "כועס" },
          { id: "surprised", emoji: "😮", en: "Surprised", he: "מופתע" },
          { id: "dance", emoji: "💃", en: "Dance", he: "לרקוד" },
          { id: "clap", emoji: "👏", en: "Clap", he: "למחוא כפיים" },
          { id: "sing", emoji: "🎤", en: "Sing", he: "לשיר" },
          { id: "paint", emoji: "🖌️", en: "Paint", he: "לצייר" },
          { id: "write", emoji: "✍️", en: "Write", he: "לכתוב" }
        ],
        [
          { id: "cool", emoji: "😎", en: "Cool", he: "מגניב" },
          { id: "love", emoji: "🥰", en: "Love", he: "אהבה" },
          { id: "think", emoji: "🤔", en: "Think", he: "לחשוב" },
          { id: "jump", emoji: "🤸", en: "Jump", he: "לקפוץ" },
          { id: "ride", emoji: "🚴", en: "Ride", he: "לרכוב" },
          { id: "eat", emoji: "🍽️", en: "Eat", he: "לאכול" },
          { id: "wave_hi", emoji: "👋", en: "Hello", he: "שלום" },
          { id: "thumbsup", emoji: "👍", en: "Good", he: "מצוין" }
        ]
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
      waves: [
        [
          { id: "lion", emoji: "🦁", en: "Lion", he: "אריה" },
          { id: "rocket", emoji: "🚀", en: "Rocket", he: "טיל" },
          { id: "rainbow", emoji: "🌈", en: "Rainbow", he: "קשת בענן" },
          { id: "pizza", emoji: "🍕", en: "Pizza", he: "פיצה" },
          { id: "ball", emoji: "⚽", en: "Ball", he: "כדור" },
          { id: "crown", emoji: "👑", en: "Crown", he: "כתר" },
          { id: "plane", emoji: "✈️", en: "Plane", he: "מטוס" },
          { id: "elephant", emoji: "🐘", en: "Elephant", he: "פיל" }
        ],
        [
          { id: "shark", emoji: "🦈", en: "Shark", he: "כריש" },
          { id: "helicopter", emoji: "🚁", en: "Helicopter", he: "מסוק" },
          { id: "robot", emoji: "🤖", en: "Robot", he: "רובוט" },
          { id: "watermelon", emoji: "🍉", en: "Watermelon", he: "אבטיח" },
          { id: "lightning", emoji: "⚡", en: "Lightning", he: "ברק" },
          { id: "guitar", emoji: "🎸", en: "Guitar", he: "גיטרה" },
          { id: "teddy", emoji: "🧸", en: "Teddy bear", he: "דובי" },
          { id: "strawberry", emoji: "🍓", en: "Strawberry", he: "תות" }
        ],
        [
          { id: "ufo", emoji: "🛸", en: "Spaceship", he: "חללית" },
          { id: "volcano", emoji: "🌋", en: "Volcano", he: "הר געש" },
          { id: "penguin", emoji: "🐧", en: "Penguin", he: "פינגווין" },
          { id: "donut", emoji: "🍩", en: "Donut", he: "סופגנייה" },
          { id: "racecar", emoji: "🏎️", en: "Race car", he: "מכונית מרוץ" },
          { id: "butterfly", emoji: "🦋", en: "Butterfly", he: "פרפר" },
          { id: "drum", emoji: "🥁", en: "Drum", he: "תוף" },
          { id: "sunglasses", emoji: "🕶️", en: "Sunglasses", he: "משקפי שמש" }
        ]
      ]
    }
  ];

  // תאימות מלאה: topic.words = גל 1, ו-getTopicWave(topic, roundIndex) מחזיר את הגל המתאים לכל סבב
  topics.forEach((t) => {
    t.words = t.waves[0];
  });

  function getTopicWave(topic, roundIndex = 0) {
    if (!topic || !topic.waves || !topic.waves.length) return [];
    const safeRound = Math.max(0, roundIndex);
    return topic.waves[safeRound % topic.waves.length];
  }

  function getAllTopicWords(topic) {
    if (!topic || !topic.waves) return [];
    return topic.waves.reduce((acc, w) => acc.concat(w), []);
  }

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
      id: "repeat_explorer",
      emoji: "🔄",
      title: "שחקן חוזר",
      spokenHe: "הישג שחקן חוזר! התחלת סבב חדש של משימה עם מילים חדשות!",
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
      spokenHe: "הישג יהלום העל! סיימת את כל עשר המשימות!",
      check: (state) => state.completedMissions.length >= missions.length
    }
  ];

  window.GAME_DATA = {
    topics,
    missions,
    achievements,
    getTopicWave,
    getAllTopicWords
  };
})();
