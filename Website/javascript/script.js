/*
 * Cardsmith entry point.
 * Import initialization and integration modules, then render the initial UI.
 */
import "./init.js";
import "./hooks.js";
import { renderComps } from "./rendering.js";

/** Performs the first component and empty-state render after modules initialize. */
renderComps();
