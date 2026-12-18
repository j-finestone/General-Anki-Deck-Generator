/* Shared DOM, state, escaping, option, tooltip, and notification helpers.
 * deck and comps are the two state sources used to draw the current page.
 */
/** Returns the DOM element with the supplied ID. */
const $ = (id) => document.getElementById(id);

/** Shared application state used across the page modules. */
const state = {
    sel: new Set(),
    comps: [],
    uid: 1,
    deck: { name: "", total: 0, fields: [], rows: [] },
};

/** Escapes a value before placing it in generated HTML. */
const esc = (value) =>
    String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/"/g, "&quot;");

/** Builds an HTML option list and marks the matching value as selected. */
const opts = (values, selected) =>
    values
        .map((value) => `<option ${value === selected ? "selected" : ""}>${esc(value)}</option>`)
        .join("");

/** Builds the small accessible tooltip marker used beside form labels. */
const info = (text) =>
    `<span class="info" tabindex="0" role="img" aria-label="${esc(text)}" data-tip="${esc(text)}">i</span>`;

/** Shows a temporary notification in the page's toast element. */
function toast(message) {
    const toastElement = $("toast");
    toastElement.textContent = message;
    toastElement.classList.add("show");
    clearTimeout(toastElement._h);
    toastElement._h = setTimeout(() => toastElement.classList.remove("show"), 2400);
}

export { $, state, esc, opts, info, toast };
