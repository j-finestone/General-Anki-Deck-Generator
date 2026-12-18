import { $, state } from "./state.js";
import { outs } from "./builders.js";

/* 10. Reading the form.
 * getConfig produces the serializable configuration passed to generator hooks.
 */
/** Reads a form control's value by element ID. */
const val = (id) => $(id).value;

/** Collects provider, model, language, API, and advanced form settings. */
function getSettings() {
    return {
        provider: val("prov"),
        model: val("model"),
        reasoning: val("reasoning"),
        apiKey: val("apikey"),
        sourceLanguage: val("slang"),
        targetLanguage: val("tlang"),
        advanced: {
            systemPrompt: val("sysprompt"),
            cardsPerRequest: +val("batch"),
            parallelRequests: +val("parallel"),
            retries: +val("retries"),
        },
    };
}

/** Collects the card range and fill-selection option. */
function getRange() {
    return {
        start: +val("start"),
        count: +val("num"),
        skipFilled: $("skip").checked,
    };
}

/** Builds the complete serializable configuration for loading or generation hooks. */
function getConfig() {
    return {
        settings: getSettings(),
        range: getRange(),
        components: JSON.parse(JSON.stringify(state.comps)),
        outputFields: outs(),
        selectedRows: [...state.sel],
        deckFields: state.deck.fields,
    };
}

export { getSettings, getRange, getConfig };
