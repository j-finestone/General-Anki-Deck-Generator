import {state} from "../state.js"
import {MODEL_ID, REASONING_LEVEL_ID, API_KEY_ID, TARGET_LANGUAGE_ID, SOURCE_LANGUAGE_ID, SYSTEM_PROMPT_ID} from "../config.js";
/**
 * Updates State of program ot match what is entered in the ui
 */
function updateState() {
    function getValue (id) {
        return document.getElementById(id)?.value || "";
    }

    state.model=getValue(MODEL_ID);
    state.reasoningLevel=getValue(REASONING_LEVEL_ID);
    state.apiKey=getValue(API_KEY_ID);
    state.targetLanguage=getValue(TARGET_LANGUAGE_ID);
    state.sourceLanguage=getValue(SOURCE_LANGUAGE_ID);
    state.systemPrompt=getValue(SYSTEM_PROMPT_ID);

    console.log(state);
}

export {updateState as updateState};