import {MODEL_ID, REASONING_LEVEL_ID, API_KEY_ID, TARGET_LANGUAGE_ID, SOURCE_LANGUAGE_ID, SYSTEM_PROMPT_ID, DEFAULT_SYSTEM_PROMPT } from "../config.js";
import {el, createDropdown, createTip, createCheckBoxes, createInput } from "../ui.js";
//Build the field body section
//Get main element
const settingsBody = document.getElementById("settings-body");

//Generate options grid
const grid = document.createElement("div");

grid.classList.add("grid");
settingsBody.append(grid);

//Add option settings to grid
grid.append(createDropdown("AI Model", ["ChatGPT", "Claude", "Gemini"], MODEL_ID, "Which AI model is being used to generate the data"));
grid.append(createDropdown("Reasoning Level", ["None", "Low", "Medium", "High"], REASONING_LEVEL_ID));

//Add api key input and make it pssword
grid.append(createInput("API Key", "Paste Youre Key", API_KEY_ID));
document.getElementById(API_KEY_ID).type = "password";

//Add target language options
grid.append(createInput ("Source Language", "Enter Source Lanuage", SOURCE_LANGUAGE_ID, "The language you already know"));
grid.append(createInput ("Target Language", "Enter Target Lanuage", TARGET_LANGUAGE_ID, "The language you are learning"));


//Add system Prompt menu
const summary = el("summary", {textContent: "Edit System Prompt"}); 
const systemPromptInput = el("textarea", {textContent: DEFAULT_SYSTEM_PROMPT}, "Prompt used for every batch");

settingsBody.append(el("details", {}, summary, systemPromptInput));



