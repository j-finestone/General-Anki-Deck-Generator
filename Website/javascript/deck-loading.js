import { $, state, esc } from "./state.js";
import { renderComps } from "./rendering.js";

/* 9. Deck loading.
 * setDeck replaces the loaded deck state and unlocks editing/preview sections.
 */
/** Applies a loaded deck to shared state and refreshes the locked UI sections. */
function setDeck(deck) {
    state.deck = deck;
    state.sel.clear();
    $("cfg").classList.remove("lock");
    $("view").classList.remove("lock");
    $("cfgnote").textContent = "Add the pieces you want generated";
    $("deckname").textContent =
        `${deck.name} · ${deck.total.toLocaleString()} cards`;
    $("drop").className = "drop loaded";
    $("drop").innerHTML =
        `<span><b>${esc(deck.name)}</b><span class="hint" style="margin:0">Fields found: ${deck.fields.map(esc).join(", ")}</span></span><button type="button" onclick="location.reload()">Replace file</button>`;
    renderComps();
}

export { setDeck };
