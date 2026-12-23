import {
    DEFAULT_MODEL,
    DEFAULT_REASONING_LEVEL,
    DEFAULT_API_KEY,
    DEFAULT_TARGET_LANGUAGE,
    DEFAULT_SOURCE_LANGUAGE,
    DEFAULT_SYSTEM_PROMPT,
} from "./config.js";

const state = {
    //Settings info
    model: DEFAULT_MODEL,
    reasoningLevel: DEFAULT_REASONING_LEVEL,
    apiKey: DEFAULT_API_KEY,
    targetLanguage: DEFAULT_TARGET_LANGUAGE,
    sourceLanguage: DEFAULT_SOURCE_LANGUAGE,
    systemPrompt: DEFAULT_SYSTEM_PROMPT,
    
    //Fields that are already ready to be aplied to the deck when the deck is loaded
    initialFields: []

}

export {state};