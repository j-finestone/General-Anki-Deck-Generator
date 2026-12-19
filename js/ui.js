/*
 * ui.js — tiny DOM helpers shared by every component.
 * Nothing here knows about decks or AI; it just builds HTML elements.
 */
(function () {
  /** el("div", {class: "x", onclick: fn}, child1, "text") -> <div>. */
  function el(tag, props = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(props)) {
      if (key === "class") node.className = value;
      else if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
      else if (key in node) node[key] = value;
      else node.setAttribute(key, value);
    }
    node.append(...children);
    return node;
  }

  /** The little (i) circle. Hover or focus it to read `text`. */
  function infoIcon(text) {
    return el("i", { class: "info", tabindex: "0", "data-tip": text }, "i");
  }

  /** A label (with optional (i) tooltip) stacked above a form control. */
  function labeled(labelText, control, tip) {
    const label = el("div", { class: "label" }, labelText);
    if (tip) label.append(infoIcon(tip));
    return el("div", {}, label, control);
  }

  /** A <select>. options: array of strings or {id, label}. */
  function select(options, value, onChange) {
    const node = el("select", { onchange: (e) => onChange(e.target.value) });
    for (const opt of options) {
      const { id, label } = typeof opt === "string" ? { id: opt, label: opt } : opt;
      node.append(el("option", { value: id }, label));
    }
    node.value = value;
    return node;
  }

  Cardsmith.ui = { el, infoIcon, labeled, select };
})();
