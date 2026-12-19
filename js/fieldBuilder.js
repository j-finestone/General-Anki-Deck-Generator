/*
 * fieldBuilder.js — the "AI fields" panel: a list of field cards plus an
 * "Add field" control. Each card's body comes from its field type
 * (see fieldTypes.js), so this file never needs to change for new presets.
 */
(function () {
  const { el, infoIcon, select } = Cardsmith.ui;

  function renderCard(field) {
    const type = Cardsmith.fieldTypes.get(field.type);
    return el("div", { class: "field-card" },
      el("div", { class: "row between", style: "margin-bottom:12px" },
        el("div", { class: "row" }, el("h3", {}, type.label), infoIcon(type.description)),
        el("button", { class: "danger", onclick: () => Cardsmith.state.removeAiField(field.id) }, "Remove")),
      type.buildForm(field));
  }

  function mount(container) {
    const list = el("div");
    let chosenType = Cardsmith.fieldTypes.all()[0].id;

    const typePicker = select(
      Cardsmith.fieldTypes.all().map((t) => ({ id: t.id, label: t.label })),
      chosenType, (v) => { chosenType = v; });
    typePicker.style.width = "auto";

    const addRow = el("div", { class: "row" },
      typePicker,
      el("button", { class: "primary", onclick: () => Cardsmith.state.addAiField(chosenType) }, "Add field"),
      infoIcon("Add as many AI fields as you like. They run top to bottom, so later ones can use earlier outputs."),
      // TODO: a "Generate all" button that calls each type's generate().
    );

    container.append(list, addRow);

    const render = ({ aiFields }) => {
      list.replaceChildren(...(aiFields.length
        ? aiFields.map(renderCard)
        : [el("p", { class: "hint" }, "No AI fields yet. Add one below.")]));
    };
    Cardsmith.state.subscribe(render);
    render(Cardsmith.state);
  }

  Cardsmith.fieldBuilder = { mount };
})();
