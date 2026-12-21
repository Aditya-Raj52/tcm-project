export interface BookSourceMeta {
  title: string;
  author: string;
  notesReady: boolean;
  customNotes: string;
}

/**
 * Grounded reference map for Dr. Lily Choi & Bess Koutroumanis's book
 * "Heal Yourself with Traditional Chinese Medicine" (Page Street Publishing).
 * Contains concise chapter/page pointers and structural summaries (no verbatim book text).
 */
export const BOOK_SOURCE: BookSourceMeta = {
  title: "Heal Yourself with Traditional Chinese Medicine",
  author: "Dr. Lily Choi, L.Ac, D.Ac & Bess Koutroumanis",
  notesReady: true,
  customNotes: `Book Structure & Page Reference Map (for guiding her back to the exact section in her copy):
- Core Philosophy (Ch. 1, p. 13–19): "We Are Mini Universes" (seasonal/environmental harmony), "Root vs. Branch Approach" (address root imbalance rather than masking symptoms), Prevention Is the Best Medicine, and daily warmth habits (warm breakfasts like congee, dressing warmly, not leaving the house with wet hair).
- Body Framework (Ch. 2, p. 20–67): Yin & Yang (p. 21), Three Treasures: Jing, Shen, Qi & Blood (p. 26), Five-Element Organ Systems — Liver (p. 34), Heart (p. 40), Spleen (p. 43), Lung (p. 48), Kidney (p. 53), Meridian System (p. 57).
- Root Causes of Illness (Ch. 3, p. 68–77): Six Evils (external weather/environment factors, p. 69) and Seven Emotions (emotional-organ links, p. 72).
- Gentle Healing Methods (Ch. 4, p. 78–86): Acupuncture (p. 79), Acupressure (p. 80), Gua Sha (p. 81), Chinese Herbal Formulas (p. 82), Meditation & Qigong (p. 84).
- Common Conditions Index (Ch. 5, p. 89–183):
  • Acid Reflux (p. 90) · Acne & Skin (p. 94) · Allergies (p. 98) · Anxiety (p. 103) · Arthritis (p. 107)
  • Candida & Parasites (p. 112) · Cold Hands & Feet (p. 117) · Constipation (p. 120) · Digestive Issues (p. 124)
  • Fatty Liver (p. 127) · Hair Loss & Gray Hair (p. 131) · Headaches & Migraines (p. 136) · Insomnia (p. 148)
  • Memory Loss (p. 154) · Menopause (p. 158) · Osteoporosis (p. 164) · Painful Periods (p. 166)
  • Stress (p. 169) · Tinnitus (p. 173) · Vertigo (p. 177) · Fertility (p. 162 / p. 181)
- Recipes & Healing Teas (Ch. 6, p. 184–228):
  • Everyday Foundations: Congee (p. 187), Special Sauté for Vegetables (p. 191), Rice Water (p. 195), Beef Bone Broth (p. 199), Chicken Bone Broth (p. 201).
  • Signature Healing Teas: Dr. Lily's Famous Ginger Power Tea (p. 204), Booster and Builder Tea (p. 206), Calming and Cooling Tea (p. 208), Light as a Feather Tea (p. 210).
  • Featured Herbs (p. 212–228): Astragalus (p. 212), Du Zhong (p. 214), Ginger (p. 216), Goji Berries (p. 218), Mulberries (p. 220), San Qi (p. 222), Schisandra (p. 224), Self-Heal (p. 227).`,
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
      "Warm congee for breakfast and slow-cooked soups/broths",
      "Root vegetables like sweet potato, carrot, and squash",
      "Warming spices in cooking: fresh ginger, cinnamon, scallion, black pepper",
      "Oats, walnuts, chestnuts, and red dates (jujubes)",
    ],
    teasAndWarmers: [
      "Dr. Lily's Famous Ginger Power Tea (p. 204)",
      "Warm cinnamon-infused water or roasted barley tea",
      "Warm water with a tiny pinch of ginger instead of iced water",
    ],
    dailyHabits: [
      "Keep lower back, belly, neck, and ankles covered—never go out with wet hair",
      "Soak feet in warm water for 10–15 minutes before bed",
      "Choose gentle, warming movement (brisk walk, light qigong) over exhausting sweat sessions",
    ],
    thingsToEaseBackOn: [
      "Iced drinks, smoothies straight from the fridge, and raw salads in cold weather",
      "Skipping warm breakfasts",
      "Walking barefoot on cold tile floors",
    ],
    bookConceptHook:
      "Cold Hands & Feet (p. 117), Yin & Yang (p. 21), Kidney System (p. 53), and Dr. Lily's Famous Ginger Power Tea (p. 204)",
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
      "Warm morning congee (p. 187), rice water (p. 195), and easy-to-digest cooked grains",
      "Naturally sweet, grounding veggies: squash, sweet potato, carrots, mushrooms",
      "Chicken or beef bone broth (p. 198–201) with gentle ginger",
    ],
    teasAndWarmers: [
      "Booster and Builder Tea (p. 206)",
      "Warm jujube (red date) or roasted rice tea after meals",
      "Mild ginger water if digestion feels sluggish",
    ],
    dailyHabits: [
      "Eat regular, unhurried warm meals—avoid working straight through lunch",
      "Chew thoroughly so your Spleen system does less heavy lifting",
      "Protect a gentle wind-down and consistent bedtime",
    ],
    thingsToEaseBackOn: [
      "Heavy, greasy, or iced meals",
      "Relying on extra caffeine to push past genuine fatigue",
      "Overcommitting without small rest breaks",
    ],
    bookConceptHook:
      "The Spleen System (p. 43), Digestive Issues (p. 124), Congee (p. 187), and Booster and Builder Tea (p. 206)",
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
      "PMS mood swings or painful periods",
      "bloating that flares with stress",
    ],
    tongueClues: "Often normal or slightly dusky/red on the edges with a thin coating.",
    followUpQuestions: [
      "Do these feelings flare up more during stressful weeks or before your cycle?",
      "Do you notice yourself sighing often or holding tension in your shoulders, jaw, or sides?",
      "Does gentle movement like a walk help you feel noticeably lighter?",
    ],
    foodsToFavor: [
      "Fresh leafy greens and gently bitter vegetables (Special Sauté, p. 191)",
      "Aromatic, moving foods: citrus peel, mint, basil, radish, fennel",
      "Light, balanced meals rather than heavy late-night dinners",
    ],
    teasAndWarmers: [
      "Calming and Cooling Tea (p. 208)",
      "Rosebud tea or warm water with a slice of citrus peel",
      "Chamomile tea in the evening",
    ],
    dailyHabits: [
      "Take a 15-minute brisk walk or stretch between work blocks to move Qi",
      "Gentle side-body stretching, meditation, or Qigong (p. 84)",
      "Journal or vent briefly instead of bottling up small frustrations",
    ],
    thingsToEaseBackOn: [
      "Late-night heavy meals, excess alcohol, or too much caffeine when tense",
      "Sitting motionless for hours while stressed",
    ],
    bookConceptHook:
      "The Liver System (p. 34), Seven Emotions (p. 72), Stress (p. 169), and Painful Periods (p. 166)",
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
      "Hydrating soups and rice water (p. 195)",
      "Dark leafy greens and cooling-neutral grains like barley or rice",
    ],
    teasAndWarmers: [
      "Calming and Cooling Tea (p. 208)",
      "Room-temp or warm water sipped steadily throughout the day",
      "Mild chrysanthemum-goji or chamomile infusion before bed",
    ],
    dailyHabits: [
      "Aim to wind down earlier—late nights quietly drain Yin",
      "Swap screens for dim light, reading, or calm breathing an hour before bed",
      "Keep stress-release practices gentle (acupressure or meditation, Ch. 4)",
    ],
    thingsToEaseBackOn: [
      "Spicy, heavily fried, or overly drying foods",
      "Too much coffee or alcohol, especially after noon",
      "Pushing through late-night exhaustion with screens",
    ],
    bookConceptHook:
      "Yin & Yang (p. 21), Insomnia (p. 148), Menopause (p. 158), and Calming and Cooling Tea (p. 208)",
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
      "Red dates (jujubes), goji berries (p. 218), mulberries (p. 220), bone broth (p. 198)",
      "Warm, easy-to-digest meals so the body can actually absorb nutrients",
    ],
    teasAndWarmers: [
      "Booster and Builder Tea (p. 206)",
      "Warm red date (jujube) & goji berry tea",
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
      "Three Treasures: Jing, Shen, Qi & Blood (p. 26), Vertigo (p. 177), Hair Loss (p. 131), and Goji Berries (p. 218) / Mulberries (p. 220)",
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
      "Light as a Feather Tea (p. 210)",
      "Warm roasted barley tea or ginger + citrus peel infusion",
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
      "The Spleen System (p. 43), The Six Evils (p. 69), Digestive Issues (p. 124), and Light as a Feather Tea (p. 210)",
  },
];

export function formatKnowledgeForPrompt(): string {
  const bookHeader = BOOK_SOURCE.notesReady
    ? `Primary Book Reference: "${BOOK_SOURCE.title}" by ${BOOK_SOURCE.author}.\nReference Map:\n${BOOK_SOURCE.customNotes}\nWhen suggesting concepts in her book, reference the matching chapter/section/page numbers above naturally—never invent quotes or page numbers not listed here.`
    : `Primary Book Reference: "${BOOK_SOURCE.title}" by ${BOOK_SOURCE.author}. Ground explanations in gentle classical TCM concepts and never fabricate fake page numbers or quotes.`;

  const patternSummary = CORE_TCM_PATTERNS.map(
    (p) =>
      `- ${p.name}: ${p.coreIdea}\n  Clues: ${p.commonClues.join(", ")}. Tongue: ${p.tongueClues}\n  Book concept hook: ${p.bookConceptHook}`
  ).join("\n");

  return `${bookHeader}\n\nCore Classical TCM Pattern Framework:\n${patternSummary}`;
}
