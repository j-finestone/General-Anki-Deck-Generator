import { createDropdown, createTip, createCheckBoxes } from "../ui.js";
//Build the field body section
//Get main element
const settingsBody = document.getElementById("settings-body");

//Generate options grid
const grid = document.createElement("div");

grid.classList.add("grid");
settingsBody.append(grid);

//Add option settings to grid
grid.append(createDropdown("Test Label", ["Option 1", "Option 2", "Option 3"], "This is some cool info."));
grid.append(createDropdown("Test Label 2", ["Option 1", "Option 2", "Option 3"], "This is some cool info."));


