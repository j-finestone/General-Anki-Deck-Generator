/*
 * main.js — entry point. Mounts each component into its section.
 * To add a new panel: add a <section> in index.html, write a component with
 * a mount(container) function, and mount it here.
 */
Cardsmith.settings.mount(document.getElementById("settings-body"));
Cardsmith.uploader.mount(document.getElementById("upload-body"));
Cardsmith.fieldBuilder.mount(document.getElementById("fields-body"));
Cardsmith.deckTable.mount(document.getElementById("preview-body"));
