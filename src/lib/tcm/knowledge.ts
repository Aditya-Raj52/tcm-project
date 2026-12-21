export interface BookSourceMeta {
  title: string;
  author: string;
  notesReady: boolean;
  customNotes: string;
}

/**
 * Drop her TCM book details and excerpts here once she shares them.
 * Everything in the system prompt and summary card automatically references this object.
 */
export const BOOK_SOURCE: BookSourceMeta = {
  title: "Your TCM Reference Book (placeholder — ready for her book)",
  author: "To be added",
  notesReady: false,
  customNotes: "",
};

export interface TcmPatternEntry {
  id: string;
  name: string;
  shortLabel: string;
  coreIdea: string;
  commonClues: string[];
  tongueClues: string;
  followUpQuestions: string[];
  foodsToFavor: string[];
  teasAndWarmers: string[];
  dailyHabits: string[];
  thingsToEaseBackOn: string[];
  bookConceptHook: string;
}

export const CORE_TCM_PATTERNS: TcmPatternEntry[] = [
  {
    id: "yang-deficiency",
    name: "Yang Deficiency (Internal Cold Pattern)",
    shortLabel: "Yang deficiency / Cold",
    coreIdea:
      "Yang is the body's warming, energizing pilot light. When it runs low, the body feels chilly, sluggish, and craves warmth.",
    commonClues: [
      "feeling cold all the time",
      "cold hands and feet",
      "preferring warm drinks and extra layers",
      "low energy or morning grogginess",
      "loose stools or sluggish digestion",
      "lower back soreness or frequent pale urination",
    ],
    tongueClues: "Often pale, slightly puffy, with a thin white coating or teeth marks.",
    followUpQuestions: [
      "Are your hands and feet usually colder than the rest of you, or does your whole body feel chilled?",
      "Do you crave warm drinks and cooked food, or notice cold foods bother your stomach?",
      "How is your energy in the morning, and do you ever get lower back achiness?",
    ],
    foodsToFavor: [
      "Warm, slow-cooked meals (congee, soups, stews)",
      "Root vegetables like sweet potato, carrot, and squash",
      "Warming spices in cooking: fresh ginger, cinnamon, scallion, black pepper",
      "Oats, walnuts, chestnuts, and dates (jujubes)",
    ],
    teasAndWarmers: [
      "Fresh ginger & jujube date tea in the morning",
      "Warm cinnamon-infused water or roasted barley tea",
      "Warm water with a tiny pinch of ginger instead of iced water",
    ],
    dailyHabits: [
      "Keep lower back, belly, and ankles covered—especially in AC or wind",
      "Soak feet in warm water for 10–15 minutes before bed",
      "Choose gentle, warming movement (brisk walk, light qigong) over exhausting sweat sessions",
    ],
    thingsToEaseBackOn: [
      "Iced drinks, smoothies straight from the fridge, and raw salads in cold weather",
      "Skipping warm breakfasts",
      "Walking barefoot on cold tile floors",
    ],
    bookConceptHook:
      "Yin–Yang balance, Kidney/Spleen Yang warmth, and warming vs. cooling food energetics",
  },
  {
    id: "qi-deficiency",
    name: "Qi Deficiency (Spleen / Lung Energy Depletion)",
    shortLabel: "Qi deficiency",
    coreIdea:
      "Qi is functional energy—supporting digestion, breath, focus, and immune resilience. When Qi runs low, fatigue and post-meal sluggishness show up easily.",
    commonClues: [
      "tiredness that worsens with activity",
      "afternoon energy crash",
      "bloating or sleepiness after eating",
      "soft voice or sighing",
      "catching colds easily",
      "loose stools or weak appetite",
    ],
    tongueClues: "Often pale or normal-pink with teeth marks along the edges and a thin white coat.",
    followUpQuestions: [
      "Does your fatigue hit hardest right after meals or in the mid-afternoon?",
      "How is your appetite and digestion—any bloating or heaviness after eating?",
      "When you rest, do you feel noticeably better or still drained?",
    ],
    foodsToFavor: [
      "Easy-to-digest cooked grains: rice congee, millet, oats",
      "Naturally sweet, grounding veggies: squash, sweet potato, carrots, mushrooms",
      "Warm broths with chicken or tofu and gentle herbs like ginger",
    ],
    teasAndWarmers: [
      "Warm jujube (red date) tea",
      "Mild roasted rice or barley tea after meals",
      "Warm ginger water if digestion feels sluggish",
    ],
    dailyHabits: [
      "Eat regular, unhurried warm meals—avoid working straight through lunch",
      "Chew thoroughly so digestion does less heavy lifting",
      "Protect a gentle wind-down and consistent bedtime",
    ],
    thingsToEaseBackOn: [
      "Heavy, greasy, or iced meals",
      "Relying on extra caffeine to push past genuine fatigue",
      "Overcommitting without small rest breaks",
    ],
    bookConceptHook:
      "Spleen Qi transformation & transportation, nourishing Middle Jiao energy, and daily rhythm",
  },
  {
    id: "liver-qi-stagnation",
    name: "Liver Qi Stagnation (Stuck Flow Pattern)",
    shortLabel: "Qi stagnation",
    coreIdea:
      "In TCM, the Liver keeps Qi and emotions moving smoothly. Stress, frustration, or holding things in can make energy feel knotted or pent up.",
    commonClues: [
      "feeling irritable, tense, or quick to sigh",
      "tightness along the ribs or shoulders",
      "lump-in-the-throat feeling",
      "PMS mood swings or breast tenderness",
      "bloating that flares with stress",
    ],
    tongueClues: "Often normal or slightly dusky/red on the edges with a thin coating.",
    followUpQuestions: [
      "Do these feelings flare up more during stressful weeks or before your cycle?",
      "Do you notice yourself sighing often or holding tension in your shoulders, jaw, or sides?",
      "Does gentle movement like a walk help you feel noticeably lighter?",
    ],
    foodsToFavor: [
      "Fresh leafy greens and gently bitter vegetables (arugula, bok choy, celery)",
      "Aromatic, moving foods: citrus peel, mint, basil, radish, fennel",
      "Light, balanced meals rather than heavy late-night dinners",
    ],
    teasAndWarmers: [
      "Rosebud tea or chrysanthemum-mint tea",
      "Warm water with a slice of orange/tangerine peel (chen pi style)",
      "Chamomile tea in the evening",
    ],
    dailyHabits: [
      "Take a 15-minute brisk walk or stretch between work blocks to move Qi",
      "Gentle side-body stretching and slow exhales through the mouth",
      "Journal or vent briefly instead of bottling up small frustrations",
    ],
    thingsToEaseBackOn: [
      "Late-night heavy meals, excess alcohol, or too much caffeine when tense",
      "Sitting motionless for hours while stressed",
    ],
    bookConceptHook:
      "Smooth flow of Liver Qi, emotional-physical connection, and aromatic/moving herbs",
  },
  {
    id: "yin-deficiency",
    name: "Yin Deficiency (Dryness / Empty Heat Pattern)",
    shortLabel: "Yin deficiency",
    coreIdea:
      "Yin is the body's cooling, moistening reserve. When it gets depleted by late nights, stress, or dryness, 'empty heat' can rise—causing restlessness and night warmth.",
    commonClues: [
      "feeling warm at night or warm palms/soles",
      "night sweats",
      "dry mouth, throat, skin, or eyes",
      "trouble staying asleep or waking hot around 2–4am",
      "feeling wired but tired",
    ],
    tongueClues: "Often slightly red, narrower, or dry with little to no coating.",
    followUpQuestions: [
      "Do you tend to feel warmer in the evenings, at night, or in your palms and soles?",
      "Any dryness—like dry throat at night, dry skin, or thirst for small sips of water?",
      "How has your sleep been—do you wake up hot or with a busy mind?",
    ],
    foodsToFavor: [
      "Moistening, gentle foods: pear, apple, sesame seeds, tofu, mushrooms",
      "Hydrating soups and stewed fruits (like poached pear)",
      "Dark leafy greens and cooling-neutral grains like barley or rice",
    ],
    teasAndWarmers: [
      "Poached pear broth or warm chrysanthemum-goji tea",
      "Room-temp or warm water sipped steadily throughout the day",
      "Mild lily bulb or chamomile infusion before bed",
    ],
    dailyHabits: [
      "Aim to wind down earlier—late nights quietly drain Yin",
      "Swap screens for dim light, reading, or calm breathing an hour before bed",
      "Keep stress-release practices gentle rather than over-heating",
    ],
    thingsToEaseBackOn: [
      "Spicy, heavily fried, or overly drying foods",
      "Too much coffee or alcohol, especially after noon",
      "Pushing through late-night exhaustion with screens",
    ],
    bookConceptHook:
      "Yin nourishment, empty heat vs. excess heat, and restorative sleep timing",
  },
  {
    id: "blood-deficiency",
    name: "Blood Deficiency (Nourishment Pattern)",
    shortLabel: "Blood deficiency",
    coreIdea:
      "In TCM, Blood nourishes muscles, eyes, hair, skin, and settles the Heart/Shen for calm sleep. Low Blood feels depleted rather than necessarily showing up on a standard lab test.",
    commonClues: [
      "dizziness when standing up",
      "pale complexion, lips, or brittle nails",
      "dry eyes or blurry focus when tired",
      "trouble falling asleep or vivid dreams",
      "light or delayed periods",
      "mild palpitations or anxiety when overtired",
    ],
    tongueClues: "Often pale and slightly thin or dry.",
    followUpQuestions: [
      "Do you ever feel lightheaded when standing up quickly, or notice dry eyes and brittle nails?",
      "How is your sleep—hard to fall asleep, or lots of vivid dreams?",
      "If you menstruate, have your cycles felt lighter or more draining lately?",
    ],
    foodsToFavor: [
      "Deeply nourishing, cooked dark foods: beets, spinach, black beans, black sesame",
      "Dates (jujubes), goji berries, eggs, bone or mushroom broth",
      "Warm, easy-to-digest meals so the body can actually absorb nutrients",
    ],
    teasAndWarmers: [
      "Warm red date (jujube) & goji berry tea",
      "Gentle nettle or warm ginger-date infusion",
    ],
    dailyHabits: [
      "Take eye breaks from screens (TCM links Liver Blood to the eyes)",
      "Rest deeply on low-energy days instead of pushing through intense workouts",
      "Consistent sleep window before 11pm when possible",
    ],
    thingsToEaseBackOn: [
      "Overworking mentally late at night",
      "Skipping meals or eating mostly cold/raw convenience snacks",
    ],
    bookConceptHook:
      "Blood building via the Spleen, Heart Shen and sleep, and nourishing foods",
  },
  {
    id: "dampness-spleen",
    name: "Dampness Accumulation (Heavy / Sluggish Pattern)",
    shortLabel: "Dampness",
    coreIdea:
      "Dampness describes a heavy, foggy, sticky feeling—like walking through humid air inside the body. It often shows up when digestion gets overloaded or sluggish.",
    commonClues: [
      "heavy head or brain fog",
      "feeling sluggish or weighed down, especially in humid weather",
      "bloating, sticky stools, or sweet cravings",
      "mild puffiness or swollen feeling",
      "thick tongue coating",
    ],
    tongueClues: "Often slightly swollen with a thicker white or slightly yellow coating.",
    followUpQuestions: [
      "Does your body or head feel heavy, foggy, or sluggish—like wading through humid air?",
      "Do sweet, dairy, or iced foods make bloating or sluggishness more noticeable?",
      "Have you glanced at your tongue in natural light—does the coating look thin or a bit thick?",
    ],
    foodsToFavor: [
      "Light, cooked meals with aromatic spices: ginger, cardamom, fennel, scallion",
      "Damp-draining gentle foods: barley, adzuki beans, celery, leafy greens, radish",
      "Warm soups instead of heavy creamy dishes",
    ],
    teasAndWarmers: [
      "Warm roasted barley tea",
      "Ginger + tangerine peel (or lemon peel) infusion",
      "Warm mint-ginger tea after a heavy meal",
    ],
    dailyHabits: [
      "Keep meals simpler and stop eating around 80% full",
      "Gentle daily walking to wake up digestion and fluid movement",
      "Air out damp spaces and change out of damp sweaty clothes promptly",
    ],
    thingsToEaseBackOn: [
      "Iced drinks, excess sugar, heavy dairy, and greasy fried foods",
      "Eating large meals late in the evening",
    ],
    bookConceptHook:
      "Dampness, Spleen transformation, and food choices that lighten the Middle Jiao",
  },
];

export function formatKnowledgeForPrompt(): string {
  const bookHeader = BOOK_SOURCE.notesReady
    ? `Primary Book Reference: "${BOOK_SOURCE.title}" by ${BOOK_SOURCE.author}.\nBook Excerpts / Notes:\n${BOOK_SOURCE.customNotes}`
    : `Primary Book Reference: NOT YET PROVIDED ("${BOOK_SOURCE.title}"). Ground explanations in gentle classical TCM concepts (Yin/Yang, Qi, Blood, Shen, organ-system patterns, food energetics) and invite the user to look up the matching concept in her own book—never fabricate fake page numbers or fake quotes.`;

  const patternSummary = CORE_TCM_PATTERNS.map(
    (p) =>
      `- ${p.name}: ${p.coreIdea}\n  Clues: ${p.commonClues.join(", ")}. Tongue: ${p.tongueClues}\n  Book concept hook: ${p.bookConceptHook}`
  ).join("\n");

  return `${bookHeader}\n\nCore Classical TCM Pattern Framework:\n${patternSummary}`;
}
