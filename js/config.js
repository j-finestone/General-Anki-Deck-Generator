/*
 * config.js — static options and default text. Edit this file to change
 * what appears in the dropdowns. No logic lives here.
 */
window.Cardsmith = window.Cardsmith || {};   // the one global every file attaches to

Cardsmith.config = {
  // Placeholder models — replace with real ids when you wire up the API.
  models: [
    { id: "model-small",  label: "Model A (fast, placeholder)" },
    { id: "model-medium", label: "Model B (balanced, placeholder)" },
    { id: "model-large",  label: "Model C (best quality, placeholder)" },
  ],
  reasoningLevels: ["None", "Low", "Medium", "High"],
  languages: ["English", "Spanish", "French", "German", "Japanese", "Korean", "Mandarin"],
  defaultSystemPrompt:
    "You are a helpful assistant that writes flashcard content. " +
    "Reply with only the requested field content, no extra commentary.",
};
