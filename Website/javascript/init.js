import "./events.js";
import { $, state, opts, toast } from "./state.js";
import { DEF } from "./defaults.js";
import { MODELS, T, SAMPLE_DECK } from "./constants.js";
import { setDeck } from "./deck-loading.js";
import { getConfig } from "./form-config.js";
import { renderComps } from "./rendering.js";
import { Cardsmith } from "./hooks.js";

/* 7. Initialization.
 * Populate static controls and register page-level actions; events.js owns
 * the component-container listeners.
 */
$("ctype").innerHTML = Object.entries(T)
    .map(([key, value]) => `<option value="${key}">${value}</option>`)
    .join("");
$("slang").onchange = renderComps;

/** Replaces the model select options for the currently chosen provider. */
const updateModelOptions = () => {
    $("model").innerHTML = opts(MODELS[$("prov").value]);
};
$("prov").onchange = updateModelOptions;
updateModelOptions();

$("theme").onclick = () => {
    const root = document.documentElement;
    const dark = root.dataset.theme !== "dark";
    root.dataset.theme = dark ? "dark" : "light";
    $("theme").textContent = dark ? "Light mode" : "Dark mode";
};

$("load").onclick = () => {
    state.comps = [
        { id: state.uid++, type: "sent", ...DEF.sent() },
        { id: state.uid++, type: "pron", ...DEF.pron() },
    ];
    setDeck(SAMPLE_DECK);
    toast("Sample deck loaded");
};

$("pick").onclick = () => $("file").click();
$("file").onchange = (event) =>
    event.target.files[0] && Cardsmith.onLoadDeck(event.target.files[0]);

["dragover", "drop"].forEach((eventName) =>
    $("drop").addEventListener(eventName, (event) => {
        event.preventDefault();
        if (eventName === "drop" && event.dataTransfer.files[0]) {
            Cardsmith.onLoadDeck(event.dataTransfer.files[0]);
        }
    }),
);

$("gen").onclick = () => Cardsmith.onGenerate(getConfig());
