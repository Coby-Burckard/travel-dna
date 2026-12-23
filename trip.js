window.TRIP = {
  id: "quebec-2027",
  theme: "quebec",
  season: "fall 2027",
  shout: "QUÉBEC",
  destination: "Charlevoix & Québec City",
  dates: "Wed, Sept 29 – Mon, Oct 4, 2027",
  heroImg: ["hero_castle", "view_castle"],
  confetti: { shapes: ["maple"], colors: ["#d2462e", "#e9a23b", "#b8321f", "#f2c14e", "#8e2a1b"], size: 24 },
  categories: { A: "Adventure", R: "Chill", F: "Food", C: "Charm" },

  scan: {
    total: 2184,
    statuses: ["Reading your answers…", "Checking flights from the Midwest…", "Removing places you’ve been…", "Consulting the group chat…", "Cross-checking 11 other travelers…", "Weighing pastries vs. summits…"],
    beenJokes: ["Already been. Next.", "Been there, got the T-shirt.", "You’ve seen it. Moving on.", "Done that. No encore needed."],
    always: [
      { label: "Aruba", joke: "Been there. Still finding sand." },
      { label: "Palm Springs", joke: "Been there. Already own the caftan." },
      { label: "A cruise", joke: "The buffet still remembers us." },
      { label: "Portugal", joke: "You literally just got back." },
      { label: "Italy", joke: "Everyone’s been. Everyone." }
    ],
    decoys: [
      { label: "Costa Rica", joke: "Peak rainy season. Pass." },
      { label: "Iceland", joke: "Your wallet filed a complaint." },
      { label: "Bali", joke: "26 hours of flying. Hard pass." },
      { label: "Las Vegas", joke: "What happens there stays there. Let’s keep it that way." },
      { label: "Antarctica", joke: "Penguins don’t do group texts." },
      { label: "The Moon", joke: "Spotty Wi-Fi. Zero cafés." },
      { label: "Cancún", joke: "Spring-break energy. No." },
      { label: "Dubai", joke: "14 hours each way. No." },
      { label: "Nashville", joke: "Bachelorette parties as far as the eye can see." },
      { label: "Orlando", joke: "No kids, no mouse." },
      { label: "Branson", joke: "Saving it for retirement." },
      { label: "Paris", joke: "Too obvious. You’re better than that." },
      { label: "Bora Bora", joke: "Twelve overwater bungalows? Be serious." },
      { label: "Atlantis", joke: "Could not be located." }
    ]
  },

  questions: [
    {
      id: "been", type: "multi",
      prompt: "First: where have you already been?",
      sub: "Tap all that apply. The algorithm won’t send you back.",
      reaction: "Noted. Crossing those off.", reactionNone: "A blank slate. Love that.",
      options: [
        { label: "Aruba", joke: "Been there. Still finding sand." },
        { label: "Palm Springs", joke: "Been there. Already own the caftan." },
        { label: "A cruise", joke: "The buffet still remembers us." },
        { label: "Portugal", joke: "You literally just got back." },
        { label: "Italy", joke: "Everyone’s been. Everyone." },
        { label: "Mexico" }, { label: "Hawaii" }, { label: "Iceland" }, { label: "Paris" }, { label: "London" },
        { label: "Greece" }, { label: "Spain" }, { label: "Ireland" }, { label: "Costa Rica" }, { label: "Las Vegas" },
        { label: "New York City" }, { label: "Napa" }, { label: "Florida Keys" }, { label: "Nashville" }, { label: "New Orleans" }
      ]
    },
    {
      id: "morning", type: "photo", prompt: "Pick your perfect morning",
      options: [
        { img: "morning_cafe", cat: "F", label: "Coffee and a croissant on a cobblestone lane", reaction: "A pastry person. Respect.",
          why: { title: "Croissants inside the city walls", text: "You picked the cobblestone café. Old Québec is 400 years of bakeries, cafés and crooked lanes. Breakfast is handled." } },
        { img: "morning_summit", cat: "A", label: "Sunrise from a summit", reaction: "Early riser. Bold.",
          why: { title: "A summit above a canyon", text: "You picked the sunrise summit. L’Acropole-des-Draveurs climbs high above the Hautes-Gorges canyon, at peak fall color." } },
        { img: "morning_river", cat: "R", label: "Sleeping in, with a view of the water", reaction: "Correct answer, honestly.",
          why: { title: "A chalet over the river", text: "You picked sleeping in with a view. Our chalet sits above the St. Lawrence, which is so wide here it looks like the sea." } },
        { img: "morning_market", cat: "C", label: "Wandering a farm market", reaction: "Farm-stand energy. Love it.",
          why: { title: "Farm stands on Île d’Orléans", text: "You picked the farm market. In October, Île d’Orléans is one big farm stand: apples, cider, black currants and chocolate." } }
      ]
    },
    {
      id: "view", type: "photo", prompt: "Pick the view from your window",
      options: [
        { img: "view_castle", cat: "C", label: "A castle, lit up at night", reaction: "Fancy. We see you.",
          why: { title: "A castle on the skyline", text: "You picked the castle. The Château Frontenac towers over Old Québec, and it’s often called the most photographed hotel in the world." } },
        { img: "view_color", cat: "A", label: "Hills on fire with fall color", reaction: "Leaf peeper detected.",
          why: { title: "Peak fall color", text: "You picked the fall color. Early October is peak season in Charlevoix’s hills and canyons." } },
        { img: "view_river", cat: "R", label: "Water all the way to the horizon", reaction: "Big exhale energy.",
          why: { title: "A river like an ocean", text: "You picked the endless water. The St. Lawrence out here is more than 10 miles wide." } },
        { img: "view_village", cat: "C", label: "A little village with a church steeple", reaction: "Postcard person.",
          why: { title: "Villages like postcards", text: "You picked the steeple. Charlevoix’s villages look built for postcards, with old stone churches above the river." } }
      ]
    },
    {
      id: "afternoon", type: "photo", prompt: "Pick an afternoon",
      options: [
        { img: "aft_whale", cat: "A", label: "On a boat, looking for whales", reaction: "Whale people are the best people.",
          why: { title: "Whales in the St. Lawrence", text: "You picked the whale boat. Belugas live here year-round, and minke and fin whales come to feed every fall." } },
        { img: "aft_gallery", cat: "C", label: "Gallery-hopping in an artsy village", reaction: "Cultured. Noted.",
          why: { title: "An artists’ town", text: "You picked gallery-hopping. Baie-Saint-Paul’s main street is lined with galleries, cheese shops and a brewery." } },
        { img: "aft_spa", cat: "R", label: "A grand old hotel, a robe and zero plans", reaction: "Sounds medically necessary.",
          why: { title: "Grand-hotel afternoons", text: "You picked the robe. The Fairmont Le Manoir Richelieu is a 1929 grand hotel on a bluff above the river, with a spa." } },
        { img: "aft_cider", cat: "F", label: "Tasting cider at an orchard", reaction: "Cheers to that.",
          why: { title: "Cider country", text: "You picked the orchard. Île d’Orléans is famous for its cider, and October is apple season." } }
      ]
    },
    {
      id: "heart", type: "photo", prompt: "Pick something to get your heart rate up",
      options: [
        { img: "heart_falls", cat: "A", label: "A bridge over a giant waterfall", reaction: "Brave. Slightly unhinged.",
          why: { title: "A waterfall taller than Niagara", text: "You picked the waterfall. Montmorency Falls is about 100 feet taller than Niagara, with a suspension bridge right over the top." } },
        { img: "heart_bike", cat: "C", label: "Biking around an island", reaction: "Breezy. Literally.",
          why: { title: "An island afternoon", text: "You picked the island ride. We get an afternoon on Île d’Orléans, where one road loops the whole island past orchards, farm stands and river views." } },
        { img: "heart_canyon", cat: "A", label: "A river canyon hike", reaction: "Trail legs: activated.",
          why: { title: "A canyon at peak color", text: "You picked the canyon. Hautes-Gorges has some of the tallest cliffs in eastern Canada, and a boat that cruises between them." } },
        { img: "heart_nope", cat: "R", label: "Absolutely not. A bench with a view.", reaction: "Valid. Deeply valid.",
          why: { title: "A boardwalk with a view", text: "You picked “absolutely not.” Fair. Terrasse Dufferin is a boardwalk made for strolling and sitting, high above the river." } }
      ]
    },
    {
      id: "language", type: "text", prompt: "What do you want to hear around you?",
      options: [
        { emoji: "🗣️", cat: "A", label: "A foreign language everywhere. Drop me in.", reaction: "Fearless. We’ll follow you.",
          why: { title: "French everywhere", text: "You picked full immersion. French is the everyday language here, and in Charlevoix’s villages it’s most of what you’ll hear." } },
        { emoji: "👋", cat: "C", label: "A foreign language, but English gets me by", reaction: "Best of both worlds.",
          why: { title: "Foreign, but easy", text: "You picked a bit of both. The street signs and chatter are French, and in Old Québec a friendly “bonjour” usually gets you help in English." } },
        { emoji: "🥐", cat: "F", label: "Just enough to order dinner badly", reaction: "The only phrasebook you need.",
          why: { title: "Menus worth mispronouncing", text: "You picked ordering badly. The menus are in French, the food is worth it, and pointing works in every language." } },
        { emoji: "😌", cat: "R", label: "Mostly English, please. I’m on vacation.", reaction: "Zero homework. Got it.",
          why: { title: "No phrasebook required", text: "You picked mostly English. You’ll hear French all around you, but Old Québec’s hotels, restaurants and tours are used to English speakers." } }
      ]
    },
    {
      id: "dinner", type: "text", prompt: "Pick tonight’s dinner",
      options: [
        { emoji: "🕯️", cat: "F", label: "Long table, candles, a private chef", reaction: "Main-character dinner.",
          why: { title: "Private chef night", text: "You picked the private chef. One night, a local chef cooks Charlevoix lamb, cheeses and everything else at our chalet." } },
        { emoji: "🥖", cat: "C", label: "A cozy French bistro", reaction: "Très chic.",
          why: { title: "Bistro nights", text: "You picked the bistro. Old Québec has French bistros tucked into centuries-old stone buildings." } },
        { emoji: "🧀", cat: "F", label: "A giant cheese board, no notes", reaction: "Iconic behavior.",
          why: { title: "The flavor trail", text: "You picked the cheese board. Charlevoix has its own food trail, the Route des Saveurs, with cheese makers on the way to the chalet." } },
        { emoji: "🔥", cat: "R", label: "Burgers on the deck, sweatpants on", reaction: "The people’s champion.",
          why: { title: "Chalet cookouts", text: "You picked the deck. Our chalet has a big kitchen, a deck and a river view for at least one sweatpants dinner." } }
      ]
    },
    {
      id: "wild", type: "photo", prompt: "Pick your wildlife moment",
      options: [
        { img: "wild_beluga", cat: "R", label: "A white whale, up close", reaction: "Adorable choice.",
          why: { title: "Belugas", text: "You picked the white whale. The St. Lawrence has belugas year-round, right where we’re cruising." } },
        { img: "wild_finwhale", cat: "A", label: "A giant whale surfacing", reaction: "Go big or go home.",
          why: { title: "Giants of the river", text: "You picked the giant. Minke and fin whales feed here every fall. Fin whales are the second-largest animals on Earth." } },
        { img: "wild_geese", cat: "C", label: "A sky full of birds", reaction: "Majestic. Noted.",
          why: { title: "A sky full of snow geese", text: "You picked the birds. Each fall, tens of thousands of snow geese stop at Cap Tourmente, right on our drive." } },
        { img: "wild_moose", cat: "A", label: "A moose, knee-deep in a river", reaction: "Bring the zoom lens.",
          why: { title: "Moose country", text: "You picked the moose. They roam the parks between Québec City and Charlevoix, so keep your eyes on the riverbanks." } }
      ]
    },
    {
      id: "night", type: "text", prompt: "Pick your night",
      options: [
        { emoji: "🎰", cat: "C", label: "Casino night, dressed up", reaction: "Feeling lucky?",
          why: { title: "Casino night", text: "You picked the casino. The Casino de Charlevoix sits next to the Manoir Richelieu, so a dressed-up night out is on the itinerary." } },
        { emoji: "🍸", cat: "C", label: "Cocktails somewhere historic", reaction: "Classy. Very classy.",
          why: { title: "Castle cocktails", text: "You picked historic cocktails. The bar inside the Château Frontenac looks out over the river." } },
        { emoji: "🎲", cat: "R", label: "Fireplace, board games, everyone in socks", reaction: "Cozy maximalist.",
          why: { title: "Fireplace nights", text: "You picked the fireplace. Our chalet has one, and the board games are already packed." } },
        { emoji: "✨", cat: "A", label: "Stars, a blanket, total quiet", reaction: "Poetic. Love that for you.",
          why: { title: "Dark skies", text: "You picked the stars. Charlevoix is far from city lights, so clear nights out here are full of them." } }
      ]
    },
    {
      id: "souvenir", type: "text", prompt: "Pick a souvenir",
      options: [
        { emoji: "🍁", cat: "F", label: "Real maple syrup", reaction: "Sweet. Obviously.",
          why: { title: "Maple everything", text: "You picked maple syrup. Québec makes most of the world’s maple syrup." } },
        { emoji: "🖼️", cat: "C", label: "A painting from a local artist", reaction: "Patron of the arts.",
          why: { title: "Art to take home", text: "You picked the painting. Baie-Saint-Paul has been an artists’ town for a century, with galleries up and down its main street." } },
        { emoji: "📸", cat: "A", label: "A summit selfie", reaction: "Pics or it didn’t happen.",
          why: { title: "The photo of the trip", text: "You picked the summit selfie. The canyon summit hike is the shot everyone will want." } },
        { emoji: "🧣", cat: "R", label: "A new favorite cozy sweater", reaction: "Sweater weather forever.",
          why: { title: "Sweater weather", text: "You picked the sweater. Early October here means crisp days and cool nights, made for layers." } }
      ]
    },
    {
      id: "budget", type: "slider", prompt: "Be honest: your travel budget",
      labels: ["Deal hunter", "Smart spender", "Middle of the road", "Treat yourself", "Castle suite or bust"],
      reactions: ["Love a deal. This trip has one.", "Smart. There’s room in the budget.", "Right down the middle. Perfect.", "Treating yourself is on brand.", "There’s a castle with your name on it."]
    }
  ],

  archetypes: {
    AR: { name: "The Summit-to-Spa Switch-Hitter", desc: "Hike hard, then nap harder. You want the view and the robe." },
    AF: { name: "The Trail-to-Table Explorer", desc: "You earn your dinner. Every adventure should end at a great meal." },
    AC: { name: "The Curious Trailblazer", desc: "Half explorer, half historian. You want to see everything, then hear the story behind it." },
    RA: { name: "The Cozy Adventurer", desc: "Adventure, yes, followed immediately by a fireplace and a long nap." },
    RF: { name: "The Slow-Morning Gourmand", desc: "Late breakfasts, long lunches, no alarms. Life is short. Eat the croissant." },
    RC: { name: "The Golden-Hour Romantic", desc: "Sunsets, steeples and a glass of something. You travel to feel something." },
    FA: { name: "The Hungry Hiker", desc: "You will climb anything if there’s a snack at the top." },
    FR: { name: "The Long-Lunch Loyalist", desc: "A three-hour lunch isn’t a meal. It’s an itinerary." },
    FC: { name: "The Cobblestone Connoisseur", desc: "You travel by bakery, bistro and cheese shop, in that order." },
    CA: { name: "The Story Chaser", desc: "Old walls, hidden trails, local legends. You want the trip you’ll tell stories about." },
    CR: { name: "The Window-Seat Dreamer", desc: "Give you a view, a quiet corner and a good story, and you’re set." },
    CF: { name: "The Old-World Epicure", desc: "Old buildings, new flavors. You want somewhere that feels a little European." }
  },

  budget: {
    groups: [
      { name: "Getting there", items: [
        { label: "Round-trip flights, Chicago ↔ Québec City (1 stop)", lo: 450, hi: 450 }
      ] },
      { name: "Sleeping", items: [
        { label: "Old Québec, 2 nights, half a room: boutique inn → Château Frontenac", lo: 250, hi: 650 },
        { label: "Charlevoix chalet, 3 nights, 1/12 of the house (taxes & cleaning in)", lo: 140, hi: 255 }
      ] },
      { name: "Getting around", items: [
        { label: "3 rental SUVs + gas, split 12 ways", lo: 140, hi: 205 }
      ] },
      { name: "Eating", items: [
        { label: "Breakfasts & chalet groceries", lo: 60, hi: 105 },
        { label: "Lunches out (5)", lo: 125, hi: 210 },
        { label: "Dinners out (3)", lo: 210, hi: 390 },
        { label: "Private chef night at the chalet", lo: 90, hi: 150 }
      ] },
      { name: "Doing", items: [
        { label: "Old Québec food walk", lo: 70, hi: 90 },
        { label: "Montmorency Falls + Île d’Orléans tastings", lo: 35, hi: 65 },
        { label: "Hautes-Gorges park + river boat", lo: 40, hi: 60 },
        { label: "Whale cruise: big boat → Zodiac", lo: 75, hi: 120 }
      ] }
    ]
  },

  guide: [
    { type: "hero", img: ["hero_castle", "view_castle"], kicker: "The algorithm has spoken", sub: "Charlevoix & Québec City · Fall 2027" },
    { type: "mosaic", text: "Every photo you picked in that quiz? *All taken in Québec.*" },
    { type: "pitch", img: ["qc_autumn", "morning_cafe"], kicker: "The vibe", title: "Europe without *the jet lag.*",
      text: "Two nights inside the walls of a 400-year-old French city. Three nights in a chalet above the St. Lawrence. Fall color, whales, cider, cheese and long dinners, with a one-hour time change." },
    { type: "stats", img: ["view_river", "morning_river"], kicker: "The case", title: "Why this trip *wins*", items: [
      { big: "1 stop", small: "from Chicago to Québec City" },
      { big: "1 hr", small: "time change. No jet lag." },
      { big: "{budgetLowRound}", small: "per person, all in, at the cozy end" },
      { big: "Peak", small: "fall color, the week we’re there" },
      { big: "6", small: "bedrooms, one chalet, all 12 of us" }
    ] },
    { type: "stay", kicker: "Where we sleep", title: "A castle town, *then a chalet*", items: [
      { img: ["view_castle", "qc_walls"], tag: "Nights 1–2", title: "Old Québec", text: "A boutique inn or the Château Frontenac, inside the city walls." },
      { img: ["chalet", "morning_river"], tag: "Nights 3–5", title: "Our Charlevoix chalet", text: "Six bedrooms, a fireplace and the St. Lawrence out the window. We haven’t picked the exact one yet, so this photo is just the mood." }
    ] },
    { type: "day", n: 1, date: "Wed, Sept 29", title: "Bonjour, *Québec*", img: ["heart_nope", "qc_walls"], bullets: [
      "Land in Québec City and check in inside the old city walls",
      "Sunset stroll on the Terrasse Dufferin boardwalk",
      "First dinner in Petit-Champlain, one of North America’s oldest neighborhoods"
    ] },
    { type: "day", n: 2, date: "Thu, Sept 30", title: "Old City, *Big Falls*", img: ["heart_falls"], bullets: [
      "Morning food walk through Old Québec, then the funicular",
      "Montmorency Falls: cable car up, suspension bridge across",
      "Île d’Orléans for cider, chocolate and farm stands",
      "Big group dinner back in the old city"
    ] },
    { type: "day", n: 3, date: "Fri, Oct 1", title: "Up the *River*", img: ["geese_fall", "charlevoix_road"], bullets: [
      "Snow geese by the thousands at Cap Tourmente",
      "The scenic river road into Charlevoix",
      "Chalet check-in, then Baie-Saint-Paul: galleries, cheese and a brewery",
      "Cookout night at the chalet"
    ] },
    { type: "day", n: 4, date: "Sat, Oct 2", title: "Peak *Color*", img: ["heart_canyon", "morning_summit", "view_color"], bullets: [
      "Hautes-Gorges canyon at peak fall foliage",
      "Picnic lunch by the river",
      "Dressed-up dinner and casino night at the Manoir Richelieu"
    ], splits: [
      { who: "Hikers", what: "L’Acropole-des-Draveurs summit: steep, with a huge payoff" },
      { who: "Everyone else", what: "River boat through the canyon, plus an easy riverside trail" },
      { who: "Loungers", what: "Spa afternoon, absolutely no plans" }
    ] },
    { type: "day", n: 5, date: "Sun, Oct 3", title: "Whale *Day*", img: ["whale_zodiac", "tadoussac", "aft_whale"], bullets: [
      "Whale cruise from Baie-Sainte-Catherine: belugas, minke and fin whales",
      "Free ferry across the fjord to Tadoussac for lunch",
      "Golden-hour drive back along the river",
      "Private chef dinner at the chalet"
    ], splits: [
      { who: "Thrill-seekers", what: "The Zodiac, low and close to the water" },
      { who: "Everyone else", what: "The big boat, with an indoor lounge" }
    ] },
    { type: "day", n: 6, date: "Mon, Oct 4", title: "À la *prochaine*", img: ["morning_river", "chalet"], bullets: [
      "Slow breakfast on the deck, one last look at the river",
      "Drive back to Québec City and fly home",
      "Start planning the next one"
    ] },
    { type: "cards", kicker: "Bragging rights", title: "The coolest things *we’ll do*", items: [
      { img: ["heart_falls"], title: "Taller than Niagara", text: "Montmorency Falls drops 272 feet, about 100 more than Niagara, and we walk a suspension bridge right over it." },
      { img: ["wild_beluga", "aft_whale"], title: "Whales, live", text: "Belugas live in the St. Lawrence year-round. Minke and fin whales show up every fall to feed." },
      { img: ["baie_st_paul", "charlevoix_road"], title: "We’re sleeping in a meteor crater", text: "Charlevoix sits inside a 450-million-year-old impact crater about 34 miles across." },
      { img: ["qc_walls"], title: "The only walled city north of Mexico", text: "Old Québec’s stone walls still stand, and the whole old town is a UNESCO World Heritage Site." },
      { img: ["view_castle"], title: "Cocktails in a castle", text: "The Château Frontenac is often called the most photographed hotel in the world." },
      { img: ["geese_fall", "wild_geese"], title: "A sky full of snow geese", text: "Each fall, tens of thousands of snow geese stop at Cap Tourmente, right on our drive." }
    ] },
    { type: "everyone", kicker: "Something for everyone", title: "Hikers, loungers, *eaters* and night owls", groups: [
      { emoji: "🥾", who: "Hikers", items: ["L’Acropole-des-Draveurs summit", "Montmorency’s cliffside staircase", "The Hautes-Gorges canyon trails"] },
      { emoji: "🛋️", who: "Loungers", items: ["A chalet deck over the river", "A spa afternoon with zero plans", "The big, comfy whale boat"] },
      { emoji: "🧀", who: "Eaters", items: ["Old Québec food walk", "Cider and chocolate on Île d’Orléans", "Private chef night at the chalet"] },
      { emoji: "🌙", who: "Night owls", items: ["Casino night at the Manoir Richelieu", "Old Québec lit up after dark", "Fireplace, board games, socks"] }
    ] },
    { type: "budget", kicker: "The budget, itemized", title: "What it *actually* costs",
      sub: "Per person · two to a room · 6 days, 5 nights · USD",
      note: "Same trip, two price points. Pick your lane: cozy inn or castle, big boat or Zodiac.",
      fine: "Estimates based on 2026 prices. 2027 fares post about 11 months out." },
    { type: "close", img: ["view_color", "hero_castle"], kicker: "Fall 2027", dates: "Wed, Sept 29 – Mon, Oct 4 · Charlevoix & Québec City", cta: "The algorithm has spoken. Who’s in?" },
  ]
};
