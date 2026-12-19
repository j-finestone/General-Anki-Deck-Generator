/*
 * deckTable.js — the preview table and download button.
 * Columns = deck fields + AI output fields (highlighted). Generated values
 * don't exist yet, so AI cells show a placeholder.
 */
(function () {
  const { el, infoIcon } = Cardsmith.ui;

  function mount(container) {
    const tableArea = el("div", { class: "table-wrap" });
    const header = el("div", { class: "row between" },
      el("div", { class: "row" },
        el("span", { class: "hint" }, "Current deck"),
        infoIcon("A live preview of your deck. Amber columns are AI fields.")),
      el("button", { class: "primary", onclick: Cardsmith.deckIO.exportCsv }, "Download deck (CSV)"));
    container.append(header, tableArea);

    const render = ({ deck, aiFields }) => {
      if (!deck.fields.length) {
        tableArea.replaceChildren(el("p", { class: "hint", style: "padding:16px" }, "Load a deck to preview it here."));
        return;
      }
      const aiNames = [...new Set(aiFields.map((f) => f.outputField).filter(Boolean))];
      const isAi = (name) => aiNames.includes(name) && !deck.fields.includes(name);
      const columns = [...deck.fields, ...aiNames.filter(isAi)];

      const head = el("tr", {}, ...columns.map((c) => el("th", { class: isAi(c) ? "ai" : "" }, c)));
      const body = deck.rows.map((row) => el("tr", {}, ...columns.map((c) =>
        isAi(c)
          ? el("td", { class: "ai" }, el("span", { class: "placeholder" }, row[c] ?? "(not generated yet)"))
          : el("td", {}, row[c] ?? ""))));
      tableArea.replaceChildren(el("table", {}, el("thead", {}, head), el("tbody", {}, ...body)));
    };
    Cardsmith.state.subscribe(render);
    render(Cardsmith.state);
  }

  Cardsmith.deckTable = { mount };
})();
