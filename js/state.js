/*
 * state.js — the single source of truth.
 *
 * Components READ from Cardsmith.state and call notify() after a structural
 * change (deck loaded, field added/removed). Typing in a text box updates
 * state silently so inputs don't lose focus.
 */
(function () {
  const listeners = [];
  let nextId = 1;

  const state = {
    settings: {
      model: Cardsmith.config.models[0].id,
      reasoning: "Medium",
      apiKey: "",
      targetLanguage: "Spanish",
      sourceLanguage: "English",
      systemPrompt: Cardsmith.config.defaultSystemPrompt,
    },

    // The working deck. Saved/exported as CSV (see deckIO.js).
    deck: { name: "", fields: [], rows: [] },   // rows: array of {fieldName: value}

    // AI fields the user has added. Shape: {id, type, outputField, ...type-specific}
    aiFields: [],

    subscribe(fn) { listeners.push(fn); },
    notify() { listeners.forEach((fn) => fn(state)); },

    /** Names usable as AI inputs: deck columns + outputs of other AI fields. */
    availableFields(excludeId) {
      const generated = state.aiFields
        .filter((f) => f.id !== excludeId && f.outputField)
        .map((f) => f.outputField);
      return [...state.deck.fields, ...generated];
    },

    addAiField(typeId) {
      const type = Cardsmith.fieldTypes.get(typeId);
      state.aiFields.push({ id: nextId++, type: typeId, ...type.defaults() });
      state.notify();
    },

    removeAiField(id) {
      state.aiFields = state.aiFields.filter((f) => f.id !== id);
      state.notify();
    },

    setDeck(deck) {
      state.deck = deck;
      state.notify();
    },
  };

  Cardsmith.state = state;
})();
