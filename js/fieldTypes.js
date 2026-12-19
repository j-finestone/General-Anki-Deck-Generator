/*
 * fieldTypes.js — the registry of AI field types ("General", plus your presets).
 *
 * A field type is a plain object:
 *   id          unique string
 *   label       name shown in the "Add field" dropdown and card header
 *   description text for the (i) tooltip
 *   defaults()  returns the starting values for a new field
 *   buildForm(field)  returns DOM for the card body; edit `field` in place
 *   (later) generate(field, deck, settings)  makes the API calls
 *
 * To add a preset: copy the example at the bottom, change it, done.
 * Nothing else in the codebase needs to change.
 */
(function () {
  const { el, labeled } = Cardsmith.ui;
  const registry = new Map();

  function register(type) { registry.set(type.id, type); }

  /* ---------- Reusable form blocks (mix and match in buildForm) ---------- */

  /** Checkbox list of fields the AI can read from. */
  function inputFieldsBlock(field) {
    const names = Cardsmith.state.availableFields(field.id);
    const body = names.length
      ? el("div", { class: "checks" }, ...names.map((name) =>
          el("label", {},
            el("input", {
              type: "checkbox", checked: field.inputFields.includes(name),
              onchange: (e) => {
                field.inputFields = e.target.checked
                  ? [...field.inputFields, name]
                  : field.inputFields.filter((n) => n !== name);
              },
            }), name)))
      : el("span", { class: "hint" }, "Load a deck to see its fields here.");
    return labeled("Input fields", body,
      "Fields the AI reads when writing. Can include fields another AI field generates.");
  }

  /** Text box for the name of the field the AI writes into. */
  function outputFieldBlock(field) {
    const input = el("input", {
      type: "text", value: field.outputField, placeholder: "e.g. Example sentence",
      // "change" (on blur) rather than "input": re-renders other cards' checkboxes.
      onchange: (e) => { field.outputField = e.target.value.trim(); Cardsmith.state.notify(); },
    });
    return labeled("Output field", input,
      "The column to write to. Use a new name to create a field, or an existing one to overwrite it.");
  }

  /** Free-text prompt describing what the AI should produce. */
  function promptBlock(field) {
    const box = el("textarea", {
      value: field.prompt, placeholder: "Describe what this field should contain and how it should look…",
      oninput: (e) => { field.prompt = e.target.value; },
    });
    return labeled("Prompt", box, "Instructions for this field only. The system prompt in Settings is added automatically.");
  }

  /* ---------- Built-in type: General ---------- */
  register({
    id: "general",
    label: "General AI field",
    description: "A fully custom field: pick inputs, name the output, and write your own prompt.",
    defaults: () => ({ inputFields: [], outputField: "", prompt: "" }),
    buildForm: (field) =>
      el("div", { class: "stack" }, inputFieldsBlock(field), outputFieldBlock(field), promptBlock(field)),
  });

  /* ---------- EXAMPLE PRESET (uncomment and adapt) ----------
  register({
    id: "example-sentence",
    label: "Example sentence",
    description: "Writes a short sentence using the word, in the target language.",
    defaults: () => ({
      inputFields: [],
      outputField: "Example sentence",
      prompt: "Write one short, natural sentence using the word.",
      difficulty: "Beginner",                      // preset-specific option
    }),
    buildForm: (field) => el("div", { class: "stack" },
      inputFieldsBlock(field),
      outputFieldBlock(field),
      labeled("Difficulty", Cardsmith.ui.select(["Beginner", "Intermediate", "Advanced"],
        field.difficulty, (v) => { field.difficulty = v; }), "How complex the sentence should be."),
      promptBlock(field)),
  });
  ----------------------------------------------------------- */

  Cardsmith.fieldTypes = {
    register,
    get: (id) => registry.get(id),
    all: () => [...registry.values()],
  };
})();
