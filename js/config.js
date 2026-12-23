//Constants

//Options
const MODEL_OPTIONS = ["Claude", "ChatGpt", "Gemini"];
const REASONING_LEVEL = ["None", "Low", "Medium", "High"];

//Default options
const DEFAULT_MODEL = MODEL_OPTIONS[0];
const DEFAULT_REASONING_LEVEL = REASONING_LEVEL[0];
const DEFAULT_API_KEY = "";
const DEFAULT_TARGET_LANGUAGE = "Spanish";
const DEFAULT_SOURCE_LANGUAGE = "English";
const DEFAULT_SYSTEM_PROMPT = "";

//Preloaded fields

//Id's for elements
const MODEL_ID = "model-dropdown";
const REASONING_LEVEL_ID = "reasoning-level-dropdown";
const API_KEY_ID = "api-key-input";
const TARGET_LANGUAGE_ID = "target-language-input";
const SOURCE_LANGUAGE_ID = "source-language-input";
const SYSTEM_PROMPT_ID = "system-prompt-input";



export {
    MODEL_OPTIONS,
    REASONING_LEVEL,
    DEFAULT_MODEL,
    DEFAULT_REASONING_LEVEL,
    DEFAULT_API_KEY,
    DEFAULT_TARGET_LANGUAGE,
    DEFAULT_SOURCE_LANGUAGE,
    DEFAULT_SYSTEM_PROMPT,

    MODEL_ID,
    REASONING_LEVEL_ID,
    API_KEY_ID,
    TARGET_LANGUAGE_ID,
    SOURCE_LANGUAGE_ID, 
    SYSTEM_PROMPT_ID
};