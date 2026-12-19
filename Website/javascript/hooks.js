import { state, toast } from "./state.js";
import { setDeck } from "./deck-loading.js";
import { getConfig } from "./form-config.js";


/* Integration hooks.
 * window.Cardsmith exposes replaceable functions for deck loading,
 * generation, paste, and export implementations.
 */
/** Public integration API that the page and host can replace or implement. */
const Cardsmith = {
    getConfig,
    setDeck,
    toast,
    /** Placeholder deck-loader hook; reports the selected file and TODO result. */
    async onLoadDeck(file) {
        //Placeholder
        toast(
            `TODO: parse ${file.name} (.apkg / .csv), then call Cardsmith.setDeck({name,total,fields,rows})`,
        );
    },
    /** Placeholder hook for building a deck from pasted words. */
    onPasteWords() {
        toast(
            "TODO: open a paste box, build a one-column deck, call setDeck",
        );
    },
    /** Placeholder generation hook; logs the complete configuration for now. */
    onGenerate(config) {
        console.log("Generate with:", config);
        toast("TODO: send config to your generator (see console)");
    },
    /** Placeholder export hook for the selected deck format. */
    onExport(format) {
        toast(`TODO: export deck as ${format}`);
    },
};

window.Cardsmith = Cardsmith;

export { Cardsmith };
