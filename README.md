# Cardsmith (template)

A UI template for a tool that adds AI-generated fields to Anki decks.
**Only the interface exists** — importing, exporting and AI calls are stubs.

## Run it
Open `index.html` in a browser. No build step, no server. Click **Load sample deck** to try it.

## Folder map
```
index.html          Page skeleton: four <section>s, script tags
css/styles.css      All styling. Colors/fonts are variables at the top.
js/config.js        Dropdown options + default system prompt (data only)
js/ui.js            DOM helpers: el(), infoIcon(), labeled(), select()
js/state.js         Single source of truth: settings, deck, aiFields
js/deckIO.js        Sample deck + import/export CSV stubs  <- real file work goes here
js/fieldTypes.js    Registry of AI field types (General + your presets)
js/settings.js      Settings panel
js/uploader.js      Drag-and-drop, file picker, sample button
js/fieldBuilder.js  List of AI field cards + "Add field"
js/deckTable.js     Preview table + download button
js/main.js          Mounts each component
```
Every file attaches itself to one global, `Cardsmith` (e.g. `Cardsmith.state`).
Script order in `index.html` matters: a file can only use files loaded above it.

## How data flows
`state.js` holds everything. Components read it and re-render when
`state.notify()` fires (deck loaded, field added/removed). Text inputs write
to state silently so they don't lose focus while typing.

```js
state.settings   // {model, reasoning, apiKey, targetLanguage, sourceLanguage, systemPrompt}
state.deck       // {name, fields: ["Word", ...], rows: [{Word: "..."}, ...]}
state.aiFields   // [{id, type, inputFields: [...], outputField: "", prompt: "", ...}]
```

## Add a preset field type
Open `js/fieldTypes.js`, copy the commented example at the bottom, uncomment it,
and edit. A type provides `id`, `label`, `description`, `defaults()` and
`buildForm(field)`. It appears in the "Add field" dropdown automatically.
Reuse `inputFieldsBlock`, `outputFieldBlock` and `promptBlock`, or add your own controls
(stored on `field`).

## Add an (i) tooltip
```js
infoIcon("Text shown on hover")               // standalone
labeled("My label", control, "Hover text")    // label + control + icon
```

## Add a setting
1. Add a default to `state.settings` in `state.js`.
2. Add options (if a dropdown) in `config.js`.
3. Add a `labeled(...)` control in `settings.js`.

## To implement next
- `deckIO.importCsv(file)`: parse CSV, then `state.setDeck({name, fields, rows})`.
- `deckIO.exportCsv()`: serialize deck + generated columns to CSV and download.
- A `generate(field, deck, settings)` function on each field type, plus a "Generate all" button
  in `fieldBuilder.js` (marked with a TODO). Fields run top to bottom, so later ones can use earlier outputs.
- Decide how to handle the API key (the template keeps it in memory only).
