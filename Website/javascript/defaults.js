import { ENG, SIZES, PH } from "./constants.js";

/* 2. Default settings for each component type.
 * Factories return a fresh object so separate component instances do not
 * share mutable fields such as model arrays or text values.
 */
/** Factories for creating fresh default settings for each component type. */
const DEF = {
    /** Sentence component settings. */
    sent: () => ({
        out: "Sentence",
        core: 500,
        recent: 120,
        scaf: "",
        pron: false,
        aud: false,
        models: [{ e: ENG[0], v: "" }],
        instr: PH.sent,
    }),
    /** Pronunciation component settings. */
    pron: () => ({ src: "Word", out: "Reading", style: "Romanization" }),
    /** Translation component settings. */
    trans: () => ({ src: "Word", out: "Meaning", prompt: PH.trans }),
    /** Custom AI-field component settings. */
    ai: () => ({
        access: ["Word", "Meaning"],
        out: "Mnemonic",
        prompt: PH.ai,
    }),
    /** Image component settings. */
    img: () => ({ size: SIZES[1], src: "Meaning" }),
    /** Audio component settings. */
    aud: () => ({
        src: "Word",
        out: "Word audio",
        models: [{ e: ENG[0], v: "" }],
    }),
};

export { DEF };
