import { $, state, esc } from "./state.js";
import { B, outs } from "./builders.js";
import { T } from "./constants.js";

/* 5. Rendering.
 * Drawing is derived from state.deck and state.comps rather than stored DOM data.
 */
/** Renders the deck preview, selection controls, range summary, and estimates. */
function renderTable() {
    const outputFields = outs();
    const lowerOutputFields = outputFields.map((field) => field.toLowerCase());
    const added = outputFields.filter(
        (field, index) =>
            !state.deck.fields.some((existing) => existing.toLowerCase() === field.toLowerCase()) &&
            outputFields.indexOf(field) === index,
    );
    const replacing = state.deck.fields.map((field) =>
        lowerOutputFields.includes(field.toLowerCase()),
    );
    const start = Math.max(1, +$("start").value || 1);
    const count = Math.max(0, +$("num").value || 0);
    const inRange = (index) => index + 1 >= start && index + 1 < start + count;

    $("thead").innerHTML =
        `<th><input type="checkbox" id="all" aria-label="Select all"></th><th>#</th>` +
        state.deck.fields
            .map((field, index) => `<th class="${replacing[index] ? "new" : ""}">${field}</th>`)
            .join("") +
        added.map((field) => `<th class="new">${esc(field)}</th>`).join("");

    $("tbody").innerHTML = state.deck.rows
        .map(
            (row, index) =>
                `<tr class="${state.sel.has(index) ? "sel" : ""} ${state.comps.length && !inRange(index) ? "out" : ""}"><td><input type="checkbox" data-i="${index}" ${state.sel.has(index) ? "checked" : ""} aria-label="Select card ${index + 1}"></td><td>${index + 1}</td>` +
                state.deck.fields
                    .map(
                        (field, fieldIndex) =>
                            `<td class="${fieldIndex == 0 ? "cjk" : ""}">${replacing[fieldIndex] && inRange(index) ? `<s>${row[fieldIndex]}</s> <span class="pend">will replace</span>` : row[fieldIndex]}</td>`,
                    )
                    .join("") +
                added
                    .map(() => `<td>${inRange(index) ? '<span class="pend">to generate</span>' : ""}</td>`)
                    .join("") +
                `</tr>`,
        )
        .join("");

    $("tbody")
        .querySelectorAll("input")
        .forEach(
            (checkbox) =>
                (checkbox.onchange = () => {
                    const index = +checkbox.dataset.i;
                    checkbox.checked ? state.sel.add(index) : state.sel.delete(index);
                    renderTable();
                }),
        );

    $("all").checked =
        state.deck.rows.length > 0 && state.sel.size === state.deck.rows.length;
    $("all").onchange = (event) => {
        state.sel.clear();
        if (event.target.checked) state.deck.rows.forEach((_, index) => state.sel.add(index));
        renderTable();
    };

    $("count").textContent =
        `${state.sel.size} selected · editing cards ${start}–${start + Math.max(count - 1, 0)} of ${state.deck.total.toLocaleString()} (preview shows the first ${state.deck.rows.length})`;
    $("est").innerHTML = state.comps.length
        ? `<b>${count} cards × ${state.comps.length} component${state.comps.length > 1 ? "s" : ""}</b>`
        : "No components yet";
    $("gen").disabled = !state.comps.length;
}

/** Renders all configured components and refreshes the dependent table preview. */
function renderComps() {
    $("comps").innerHTML = state.comps.length
        ? state.comps
            .map(
                (component) =>
                    `<div class="comp"><div class="ch"><strong>${T[component.type]}</strong><button type="button" data-act="rm" data-c="${component.id}">Remove</button></div><div class="cb">${B[component.type](component)}</div></div>`,
            )
            .join("")
        : '<div class="empty">No components yet. Choose a type below and add one.</div>';
    renderTable();
}

export { renderComps, renderTable };
