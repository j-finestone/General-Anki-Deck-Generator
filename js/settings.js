/*
 * settings.js — the top "Settings" panel. Writes straight into state.settings.
 */
(function () {
  const { el, labeled, select } = Cardsmith.ui;
  const { config } = Cardsmith;

  function mount(container) {
    const s = Cardsmith.state.settings;

    const grid = el("div", { class: "grid" },
      labeled("AI model",
        select(config.models, s.model, (v) => { s.model = v; }),
        "The model that writes your fields. Larger models are slower but usually better."),
      labeled("Reasoning level",
        select(config.reasoningLevels, s.reasoning, (v) => { s.reasoning = v; }),
        "How much the model “thinks” before answering. Higher is slower and costs more."),
      labeled("API key",
        el("input", { type: "password", value: s.apiKey, placeholder: "Paste your key",
          oninput: (e) => { s.apiKey = e.target.value; } }),
        "Used to call the AI provider. Placeholder: decide how/if this is stored."),
      labeled("Target language",
        select(config.languages, s.targetLanguage, (v) => { s.targetLanguage = v; }),
        "The language you are learning."),
      labeled("Source language",
        select(config.languages, s.sourceLanguage, (v) => { s.sourceLanguage = v; }),
        "The language you already know. Used for translations and explanations."));

    const promptEditor = el("details", {},
      el("summary", {}, "Edit system prompt"),
      el("textarea", { value: s.systemPrompt, oninput: (e) => { s.systemPrompt = e.target.value; } }));

    container.append(grid, promptEditor);
  }

  Cardsmith.settings = { mount };
})();
