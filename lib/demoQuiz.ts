// Free demo quiz (Grade 2 and 3). Static data: no login, no database.
import type { GrammarTopic } from "../components/visual/GrammarIcon";

export type Visual = {
  emoji?: string; // big picture made of emojis
  imageUrl?: string; // optional real image (https://... or /images/...)
  alt?: string;
  icon?: GrammarTopic; // illustration for the grammar topic
};

export type Option = {
  id: string;
  label?: string;
  emoji?: string; // picture option
  imageUrl?: string; // picture option from a real image
};

export type McqQuestion = {
  type: "mcq";
  id: string;
  topic: GrammarTopic;
  prompt: string;
  visual?: Visual;
  options: Option[];
  correctId: string;
  explain: string;
};

export type MatchQuestion = {
  type: "match";
  id: string;
  topic: GrammarTopic;
  prompt: string;
  visual?: Visual;
  pairs: { id: string; word: string; emoji?: string; imageUrl?: string }[];
  explain: string;
};

export type SortQuestion = {
  type: "sort";
  id: string;
  topic: GrammarTopic;
  prompt: string;
  visual?: Visual;
  buckets: { id: string; label: string; emoji: string }[];
  items: { id: string; label: string; bucketId: string }[];
  explain: string;
};

export type Question = McqQuestion | MatchQuestion | SortQuestion;

export const demoQuiz: Question[] = [
  {
    type: "mcq",
    id: "q1",
    topic: "conjunction",
    prompt: "I have a cat ___ a dog.",
    visual: { emoji: "🐱🐶", icon: "conjunction", alt: "A cat and a dog" },
    options: [
      { id: "and", label: "and" },
      { id: "but", label: "but" },
      { id: "because", label: "because" },
      { id: "so", label: "so" },
    ],
    correctId: "and",
    explain: "'and' joins two things together: a cat AND a dog.",
  },
  {
    type: "mcq",
    id: "q2",
    topic: "compound",
    prompt: "rain + bow = ?  Pick the right picture!",
    visual: { emoji: "🌧️ + 🏹", icon: "compound", alt: "rain plus bow" },
    options: [
      { id: "rainbow", emoji: "🌈", label: "rainbow" },
      { id: "umbrella", emoji: "☔", label: "umbrella" },
      { id: "bow", emoji: "🏹", label: "bow" },
      { id: "rain", emoji: "🌧️", label: "rain" },
    ],
    correctId: "rainbow",
    explain: "rain + bow = rainbow. Two small words make one new word: a compound word!",
  },
  {
    type: "mcq",
    id: "q3",
    topic: "prefix",
    prompt: "Add the prefix un- to 'happy'. Which picture shows 'unhappy'?",
    visual: { emoji: "un + 😊", icon: "prefix", alt: "un plus happy" },
    options: [
      { id: "sad", emoji: "😢", label: "unhappy" },
      { id: "smile", emoji: "😊", label: "happy" },
      { id: "laugh", emoji: "😂", label: "laughing" },
      { id: "sleep", emoji: "😴", label: "sleepy" },
    ],
    correctId: "sad",
    explain: "The prefix un- means 'not'. unhappy = not happy.",
  },
  {
    type: "mcq",
    id: "q4",
    topic: "irregular",
    prompt: "Yesterday, I ___ to school.",
    visual: { emoji: "🏫", icon: "irregular", alt: "A school" },
    options: [
      { id: "went", label: "went" },
      { id: "goed", label: "goed" },
      { id: "gone", label: "gone" },
      { id: "going", label: "going" },
    ],
    correctId: "went",
    explain: "'go' is an irregular verb. Its past form is 'went' (not 'goed').",
  },
  {
    type: "match",
    id: "q5",
    topic: "compound",
    prompt: "Match each compound word to its picture.",
    visual: { icon: "compound" },
    pairs: [
      { id: "sunflower", word: "sun + flower", emoji: "🌻" },
      { id: "football", word: "foot + ball", emoji: "⚽" },
      { id: "butterfly", word: "butter + fly", emoji: "🦋" },
      { id: "snowman", word: "snow + man", emoji: "⛄" },
    ],
    explain: "sunflower, football, butterfly and snowman are compound words: two words joined into one.",
  },
  {
    type: "sort",
    id: "q6",
    topic: "irregular",
    prompt: "Drag each past-tense verb to the correct box.",
    visual: { icon: "irregular" },
    buckets: [
      { id: "regular", label: "Regular (add -ed)", emoji: "➕" },
      { id: "irregular", label: "Irregular (changes)", emoji: "🔀" },
    ],
    items: [
      { id: "walked", label: "walked", bucketId: "regular" },
      { id: "jumped", label: "jumped", bucketId: "regular" },
      { id: "played", label: "played", bucketId: "regular" },
      { id: "went", label: "went", bucketId: "irregular" },
      { id: "ate", label: "ate", bucketId: "irregular" },
      { id: "saw", label: "saw", bucketId: "irregular" },
    ],
    explain: "Regular verbs add -ed (walked). Irregular verbs change their spelling (go → went).",
  },
  {
    type: "mcq",
    id: "q7",
    topic: "clause",
    prompt: "Which part is a clause? (A clause has a subject and a verb.)",
    visual: { emoji: "☔🌧️", icon: "clause", alt: "Rain and an umbrella" },
    options: [
      { id: "c1", label: "because it was raining" },
      { id: "c2", label: "in the rain" },
      { id: "c3", label: "a big umbrella" },
      { id: "c4", label: "after lunch" },
    ],
    correctId: "c1",
    explain: "'because it was raining' has a subject (it) and a verb (was raining). The others are only phrases.",
  },
  {
    type: "mcq",
    id: "q8",
    topic: "conjunction",
    prompt: "I wear a coat because ___. Pick the picture that tells the reason.",
    visual: { emoji: "🧥", icon: "conjunction", alt: "A coat" },
    options: [
      { id: "cold", emoji: "❄️", label: "it is cold" },
      { id: "hot", emoji: "☀️", label: "it is hot" },
      { id: "beach", emoji: "🏖️", label: "I am at the beach" },
      { id: "palm", emoji: "🌴", label: "I like palm trees" },
    ],
    correctId: "cold",
    explain: "'because' tells the reason. We wear a coat because it is cold.",
  },
];
