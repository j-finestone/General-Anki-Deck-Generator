/*
 * uploader.js — drag-and-drop / file picker / "Load sample deck" button.
 * It only hands files to deckIO; parsing lives there.
 */
(function () {
  const { el } = Cardsmith.ui;

  function mount(container) {
    const fileInput = el("input", { type: "file", accept: ".csv", hidden: true,
      onchange: (e) => e.target.files[0] && Cardsmith.deckIO.importCsv(e.target.files[0]) });

    const dropzone = el("div", { class: "dropzone" },
      "Drag your Anki deck (CSV) here, or ",
      el("button", { onclick: () => fileInput.click() }, "choose a file"));

    dropzone.addEventListener("dragover", (e) => { e.preventDefault(); dropzone.classList.add("dragover"); });
    dropzone.addEventListener("dragleave", () => dropzone.classList.remove("dragover"));
    dropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      dropzone.classList.remove("dragover");
      if (e.dataTransfer.files[0]) Cardsmith.deckIO.importCsv(e.dataTransfer.files[0]);
    });

    const sampleButton = el("button", { onclick: Cardsmith.deckIO.loadSample }, "Load sample deck");
    const status = el("div", { class: "status" });

    // Keep the status line in sync with the deck.
    Cardsmith.state.subscribe(({ deck }) => {
      status.textContent = deck.fields.length
        ? `Loaded “${deck.name}”: ${deck.rows.length} cards, ${deck.fields.length} fields.`
        : "No deck loaded yet.";
    });

    container.append(dropzone, el("div", { class: "row", style: "margin-top:12px" }, sampleButton), status, fileInput);
    status.textContent = "No deck loaded yet.";
  }

  Cardsmith.uploader = { mount };
})();
