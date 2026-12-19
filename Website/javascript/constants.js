/* 1. Constants and sample data.
 * These tables define provider/model options, pronunciation engines,
 * tooltip copy, default prompts, component names, and the preview deck.
 */
/** Supported API providers and the model names shown for each provider. */
const MODELS = {
OpenAI: ["gpt-4o-mini", "gpt-4o"],
Anthropic: ["claude-haiku-5-5", "claude-sonnet-5-5"],
Google: ["gemini-2.5-flash", "gemini-2.5-pro"],
};
/** Available engines for the audio component. */
const ENG = [
"Edge TTS",
"Google Cloud TTS",
"ElevenLabs",
"OpenAI TTS",
"Piper (offline)",
];
/** Names of the local libraries used to generate pronunciation by language. */
const PRON_LIBS = {
Japanese: "pykakasi",
Mandarin: "pypinyin",
Korean: "korean-romanizer",
Arabic: "epitran + camel-tools",
Russian: "epitran",
Thai: "pythainlp",
Spanish: "espeak-ng",
"Mandarin Chinese": "pypinyin",
Chinese: "pypinyin",
};
/** Image sizes exposed in the image-component settings. */
const SIZES = ["Small (256 px)", "Medium (512 px)", "Large (1024 px)"];

/** Explanatory tooltip text for sentence-vocabulary settings. */
const TIP = {
core: "How many of the most common words (the first cards) sentences may always use, so grammar words like particles and pronouns stay available even late in the deck.",
recent:
    "How many of the words just before the current card the model may use. Keeps sentences to what you have recently studied (i+1).",
scaf: "Simple, concrete words you already know. They give the earliest sentences a base vocabulary to work with before the deck has many cards.",
};
/** Default prompt text for components that ask the language model to generate content. */
const PH = {
sent: "Write one natural sentence for each word, using only vocabulary the learner has already met: the core words, the most recent words and the scaffolding words. Keep it short, make the target word the focus, and avoid rare grammar.",
trans:
    "Give the most common meaning in the target language, in one to four words. Add a second meaning only if it is very frequent.",
ai: "Write a one-sentence mnemonic that links the sound or shape of the word to its meaning. Keep it friendly and memorable.",
};
/** Human-readable names for component types. */
const T = {
sent: "Sentence",
pron: "Word pronunciation",
trans: "Word translation",
ai: "Custom AI field",
img: "Image",
aud: "Audio",
};
/** Example deck shown when the user loads the built-in sample. */
const SAMPLE_DECK = {
name: "core-japanese-10.apkg",
total: 10,
fields: ["Word", "Meaning", "Sentence"],
rows: [
    ["食べる", "to eat", "毎朝パンを食べる。"],
    ["水", "water", "水を一杯ください。"],
    ["学校", "school", "学校は八時に始まる。"],
    ["時間", "time", "時間がありません。"],
    ["友達", "friend", "友達と映画を見た。"],
    ["電車", "train", "電車が遅れている。"],
    ["勉強", "to study", "図書館で勉強する。"],
    ["天気", "weather", "今日は天気がいい。"],
    ["忘れる", "to forget", "鍵を忘れた。"],
    ["難しい", "difficult", "この問題は難しい。"],
],
};



//File paths
//Directories
const ROOT_DIR = "";




export { MODELS, ENG, PRON_LIBS, SIZES, TIP, PH, T, SAMPLE_DECK};