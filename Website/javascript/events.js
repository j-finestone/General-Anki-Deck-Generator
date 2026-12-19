import { $, state } from "./state.js";
import { DEF } from "./defaults.js";
import { ENG } from "./constants.js";
import { renderComps, renderTable } from "./rendering.js";

/* 6. Events.
 * Component buttons and form edits update shared state, then redraw
 * only the affected component/forms and preview as needed.
 */
/** Handles component remove and audio-model add/remove button actions. */
$("comps").addEventListener("click", (event) => {
    const button = event.target.closest("[data-act]");
    if (!button) return;

    const component = state.comps.find((item) => item.id == button.dataset.c);
    const action = button.dataset.act;
    if (action === "rm") {
        state.comps = state.comps.filter((item) => item !== component);
    }
    if (action === "addm") component.models.push({ e: ENG[0], v: "" });
    if (action === "rmm") component.models.splice(+button.dataset.m, 1);
    renderComps();
});

/** Updates a component's state when one of its form controls changes. */
function onEdit(event) {
    const target = event.target;
    const component = state.comps.find((item) => item.id == target.dataset.c);
    if (!component) return;

    if (target.dataset.acc !== undefined) {
        const field = target.dataset.acc;
        component.access = target.checked
            ? [...component.access, field]
            : component.access.filter((item) => item !== field);
    } else if (target.dataset.m !== undefined) {
        component.models[+target.dataset.m][target.dataset.k] = target.value;
    } else {
        component[target.dataset.k] =
            target.type === "checkbox" ? target.checked : target.value;
    }

    if (
        target.type === "checkbox" &&
        (target.dataset.k === "pron" || target.dataset.k === "aud")
    ) {
        renderComps();
    } else {
        renderTable();
    }
}

$("comps").addEventListener("input", onEdit);
$("comps").addEventListener("change", onEdit);
$("add").onclick = () => {
    const type = $("ctype").value;
    state.comps.push({ id: state.uid++, type, ...DEF[type]() });
    renderComps();
};
$("start").oninput = $("num").oninput = renderTable;


