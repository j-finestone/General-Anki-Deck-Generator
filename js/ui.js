//Bsic ui helpers 
//Elements will be proceeded by el

//Create Element
function el (tag, props= {}, ...children) {
    //Create element
    const el = document.createElement(tag);
    
    //Assign atributes
    for (const [key, value] of Object.entries(props)) {
        if (key=="class") el.className =value;
        else if (key.startsWith("on")) el.addEventListener(key.slice(2), value) 
        else if (key in el) el[key] = value;
        else el.setAttribute(key, value);
    }
    if (children) {
        el.append(...children)
    }
    return el;
}

//Create a label, potentially with a tool tip icon 
function createLabel(text, tip) {
    //Create label
    const label = el("label", {class:"label", innerText: text});
    //Create container
    const container = el("div", {class: "label-container"},label)

    //Create tip if applicible
    if (text) {
        container.append(createTip(tip));
    
    } 
    return container;

}
/** el("div", {class: "x", onclick: fn}, child1, "text") -> <div>. */
function createDropdown (labelTxt, options, tip) {
    //Create boxes
    //create label
    const label = createLabel(labelTxt, tip);
    

    //Create options
    const input= el("select");
    options.forEach(element => {
        input.append(el("option", {innerText:element, value:element.toLowerCase()}));
    });
    

    //Create its dropdown
    const container = el("div", {class: "dropdown"}, label, input)
    return container;
}

function createCheckBoxes (label, options, tip) {

}
function createTip(tip) {
    //Create tip part
    return el("span", {className: "tooltip", title: tip, textContent: "i"});
}

export {createDropdown, createCheckBoxes, createTip}