import { ENG, PRON_LIBS, SIZES, TIP, PH } from "./constants.js";
import { $, state, esc, opts, info } from "./state.js";

/* 4. HTML builders.
 * Small field helpers are shared by B, one form builder per component type.
 */
/** Builds the component-ID data attribute shared by editable controls. */
const A = (component) => `data-c="${component.id}"`;

/** Builds a select control bound to a component property. */
const S = (component, key, list, value) =>
    `<select ${A(component)} data-k="${key}">${opts(list, value)}</select>`;
/** Builds an input control bound to a component property. */
const I = (component, key, value, type = "text", extra = "") =>
    `<input type="${type}" ${A(component)} data-k="${key}" value="${esc(value)}" ${extra}>`;
/** Builds a textarea bound to a component property. */
const X = (component, key, rows, placeholder = "") =>
    `<textarea ${A(component)} data-k="${key}" rows="${rows}" placeholder="${esc(placeholder)}">${esc(component[key])}</textarea>`;
/** Builds a labeled field, optionally adding explanatory tooltip text. */
const L = (text, html, tip) =>
    `<label class="f"><span>${text}${tip ? info(tip) : ""}</span>${html}</label>`;

/** Returns the ordered output field names produced by the configured components. */
function outs() {
    return state.comps
        .flatMap((component) =>
            component.type === "sent"
                ? [
                    component.out,
                    ...(component.pron ? [component.out + " pronunciation"] : []),
                    ...(component.aud ? [component.out + " audio"] : []),
                ]
                : component.type === "img"
                    ? ["Image"]
                    : [component.out],
        )
        .filter(Boolean);
}

/** Returns deck fields and generated output fields with duplicates removed. */
const fieldsAndOutputs = () =>
    [...new Set([...state.deck.fields, ...outs()])];

/** Builds the audio-engine and voice-model controls for a component. */
const audioModels = (component) =>
    `<div class="sub"><strong style="font-size:14px">Audio models</strong>` +
    component.models
        .map(
            (model, index) =>
                `<div class="mrow"><select ${A(component)} data-m="${index}" data-k="e" aria-label="Audio model">${opts(ENG, model.e)}</select><input type="text" ${A(component)} data-m="${index}" data-k="v" value="${esc(model.v)}" placeholder="Voice, e.g. ja-JP-NanamiNeural" aria-label="Voice"><button type="button" data-act="rmm" data-c="${component.id}" data-m="${index}" ${component.models.length < 2 ? "disabled" : ""} aria-label="Remove audio model">×</button></div>`,
        )
        .join("") +
    `<div><button type="button" data-act="addm" data-c="${component.id}">+ Add audio model</button></div>${component.models.length > 1 ? '<p class="hint" style="margin:0">With several models, cards rotate through them for variety.</p>' : ""}</div>`;

/** HTML builders keyed by component type. */
const B = {
    /** Builds the sentence component controls. */
    sent: (component) =>
        `<div class="g">${L("Output field", I(component, "out", component.out))}${L("Core vocab length", I(component, "core", component.core, "number", 'min="0"'), TIP.core)}${L("Recent vocab length", I(component, "recent", component.recent, "number", 'min="0"'), TIP.recent)}</div>${L("Scaffolding words", X(component, "scaf", 2, "私, あなた, 水, 食べる, 大きい"), TIP.scaf)}<div class="checks"><label><input type="checkbox" ${A(component)} data-k="pron" ${component.pron ? "checked" : ""}> Add a pronunciation guide for the sentence</label><label><input type="checkbox" ${A(component)} data-k="aud" ${component.aud ? "checked" : ""}> Add audio for the sentence</label></div>${component.aud ? audioModels(component) : ""}${L("Custom instructions", X(component, "instr", 5))}`,
    /** Builds the pronunciation component controls. */
    pron: (component) =>
        `<div class="g">${L("Source field", S(component, "src", fieldsAndOutputs(), component.src))}${L("Output field", I(component, "out", component.out))}${L("Style", S(component, "style", ["Romanization", "IPA", "Both"], component.style))}</div><p class="hint" style="margin:0">Made by ${PRON_LIBS[$("slang").value] || "epitran"} for ${$("slang").value}, not by the LLM.</p>`,
    /** Builds the translation component controls. */
    trans: (component) =>
        `<div class="g">${L("Source field", S(component, "src", fieldsAndOutputs(), component.src))}${L("Output field", I(component, "out", component.out))}</div><details class="pr"><summary>Custom prompt</summary><div style="margin-top:8px">${X(component, "prompt", 3)}</div></details>`,
    /** Builds the custom AI-field component controls. */
    ai: (component) =>
        `${L(
            "Fields the AI can see",
            `<div class="chips">${fieldsAndOutputs()
                .map(
                    (field) =>
                        `<label><input type="checkbox" ${A(component)} data-acc="${esc(field)}" ${component.access.includes(field) ? "checked" : ""}> ${esc(field)}</label>`,
                )
                .join("")}</div>`,
        )}${L("Output field", I(component, "out", component.out))}${L("Prompt", X(component, "prompt", 3))}`,
    /** Builds the image component controls. */
    img: (component) =>
        `<div class="g">${L("Image size", S(component, "size", SIZES, component.size))}${L("Search-term source field", S(component, "src", fieldsAndOutputs(), component.src))}</div>`,
    /** Builds the audio component controls. */
    aud: (component) =>
        `<div class="g">${L("Source field (text to speak)", S(component, "src", fieldsAndOutputs(), component.src))}${L("Output field", I(component, "out", component.out))}</div>${audioModels(component)}`,
};

export { B, outs };
