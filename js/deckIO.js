/*
 * deckIO.js — getting decks in and out. ALL the "real" file work goes here.
 *
 * Currently stubs + a sample deck. The working deck is meant to be stored
 * as CSV: parse it on import, serialize it on export.
 */
(function () {
  const sampleDeck = {
    name: "Sample: Spanish basics",
    fields: ["Word", "Translation"],
    rows: [
      { Word: "la biblioteca", Translation: "the library" },
      { Word: "el aeropuerto", Translation: "the airport" },
      { Word: "cansado",       Translation: "tired" },
      { Word: "desayunar",     Translation: "to have breakfast" },
      { Word: "mientras",      Translation: "while" },
    ],
  };

  /** Load the built-in deck for testing the UI. */
  function loadSample() {
    // structuredClone so edits never mutate the original sample.
    Cardsmith.state.setDeck(structuredClone(sampleDeck));
  }

  /** TODO: read `file` (a CSV), parse it, then call state.setDeck({name, fields, rows}). */
  function importCsv(file) {
    console.info("TODO importCsv:", file.name);
    alert("CSV import isn't implemented yet. Use “Load sample deck”.");
  }

  /** TODO: turn state.deck (+ generated AI columns) into CSV text and download it. */
  function exportCsv() {
    console.info("TODO exportCsv");
    alert("CSV export isn't implemented yet.");
  }

  Cardsmith.deckIO = { loadSample, importCsv, exportCsv };
})();
