# Cardsmith UI: code guide
 
`cardsmith-mockup.html` is one file with three parts: `<style>` (CSS), the page markup, and one `<script>` (no libraries, no build step). Nothing talks to a server yet.
 
## How it works
 
Two variables hold everything. The page is re-drawn from them.
 
| Variable | What it is |
|---|---|
| `deck` | The loaded deck: `{ name, total, fields: ["Word",...], rows: [["食べる",...],...] }`. `rows` is only the preview slice; `total` is the real card count. |
| `comps` | The list of components the user added (sentence, translation, etc.). |
 
Flow: **user edits a form** → `onEdit()` writes into the matching object in `comps` → `renderTable()` redraws the preview. Adding/removing a component, or ticking the sentence pronunciation/audio boxes, calls `renderComps()` (redraws the forms and the table).
 
## Script sections (in order)
 
1. **Constants and sample data**: model lists, pronunciation libraries by language, tooltip text, placeholder prompts, `SAMPLE_DECK`.
2. **`DEF`**: default settings for each component type.
3. **State and helpers**: `$()` (getElementById), `esc()` (escape HTML), `sel` (ticked preview rows), `comps`, `deck`.
4. **HTML builders**: small helpers (`I` input, `S` select, `X` textarea, `L` labelled field, `info` tooltip) and `B`, one function per component type that returns its form.
5. **Rendering**: `renderComps()`, `renderTable()`.
6. **Events**: one delegated click, input and change listener on `#comps`.
7. **Init**: fills dropdowns and the language list.
8. **Language list**: `buildLanguageList()` uses `Intl.DisplayNames` (about 150 languages) plus `EXTRA_LANGS`. The inputs use `<input list>` with a `<datalist>`, so users can pick or type anything. To see the full list again, clear the box.
9. **Deck loading**: `setDeck(deck)`.
10. **Reading the form**: `getSettings()`, `getRange()`, `getConfig()`.
11. **Hooks**: `window.Cardsmith`, the stubs you replace.
 
## Getting the user's choices
 
Call `Cardsmith.getConfig()`. It returns:
 
```js
{
  settings: { provider, model, reasoning, apiKey, sourceLanguage, targetLanguage,
              advanced: { systemPrompt, cardsPerRequest, parallelRequests, retries } },
  range: { start, count, skipFilled },
  components: [ /* see below */ ],
  outputFields: ["Sentence", "Sentence audio", "Reading"],  // columns that will be written
  selectedRows: [0, 3],                                      // ticked preview rows
  deckFields: ["Word", "Meaning", "Sentence"]
}
```
 
Component shapes (each also has `id` and `type`):
 
| type | fields |
|---|---|
| `sent` | `out, core, recent, scaf, pron, aud, models[{e,v}], instr`. If `pron` is true the output is `<out> pronunciation`; if `aud`, `<out> audio`. |
| `pron` | `src, out, style` |
| `trans` | `src, out, prompt` |
| `ai` | `access[] (field names), out, prompt` |
| `img` | `size, src` (output column is always "Image") |
| `aud` | `src, out, models[{e: engine, v: voice}]` |
 
`src` means "read from this field", `out` means "write to this field". Numbers from inputs are strings inside `comps`; convert them in your backend.
 
## Where to plug in your code (`window.Cardsmith`)
 
| Hook | When it runs | What to do |
|---|---|---|
| `onLoadDeck(file)` | A file is chosen or dropped | Parse `.apkg`/`.csv`, then call `Cardsmith.setDeck({ name, total, fields, rows })`. |
| `onPasteWords()` | "Paste word list" clicked | Build a one-column deck and call `setDeck`. |
| `onGenerate(config)` | "Generate fields" clicked | Send `config` to your generator, then update `deck.rows` and call `renderTable()`. |
| `onExport(format)` | Export buttons (`"csv"`, `"apkg"`) | Build and download the file. |
 
`.apkg` files are zip files containing SQLite. In the browser you can use `sql.js` and `JSZip`; or parse on a Python server and send back JSON.
 
## Adding a new component type
 
1. Add its default settings to `DEF`.
2. Add its form builder to `B` (copy a small one such as `img`).
3. Add its name to `T`.
4. If it writes a column, add it to `outs()`.
 
## Element ids
 
General settings: `prov, model, reasoning, apikey, slang, tlang, sysprompt, batch, parallel, retries`. Deck: `drop, file, pick, load`. Fields: `comps, ctype, add, start, num, skip, est, gen`. Preview: `view, thead, tbody, count, deckname`.
 
## Notes
 
- Tooltips are pure CSS (`.info[data-tip]`), so they work on hover and keyboard focus.
- The API key is only read by `getSettings()`. Keep it in memory; don't save it to storage or put it in a URL.
- Light mode is the default. The header button switches `data-theme` on `<html>`.
- The mockup's pronunciation libraries (`PRON_LIBS`) are just labels. Languages not listed fall back to "epitran".
 