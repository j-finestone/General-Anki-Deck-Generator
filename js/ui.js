import { updateState } from "./events/onUpdateUi.js";
//Basic ui helpers 
//Elements will be proceeded by el

//Create Element

/** el("div", {class: "x", onclick: fn}, child1, "text") -> <div>. */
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

//Returns container of ui element with label and possible tool tip on top
function addLabel(element, text, tip) {
    //Create label
    const label = el("h6", {class:"label", innerText: text});
    //Create container
    const labelContainer = el("div", {class: "label-container"},label)

    //Create tip if applicible
    if (tip) {
        labelContainer.append(createTip(tip));
    
    } 

    const  labeledItemContainer = el ("div", {className: "labeled-item-container"}, labelContainer);
    labeledItemContainer.append(element);

    return labeledItemContainer;

}



function createDropdown (label, options, id, tip) {
    
    //Create options
    const input= el("select", {id:id});
    
    //Add event listener so it updates state when changed 
    input.addEventListener('change', ()=>updateState());

    //Add options to dropdown
    options.forEach(element => {
        input.append(el("option", {innerText:element, value:element.toLowerCase()}));
    });
    
    //label and return input
    return addLabel(input, label, tip);
}

//Create input box
function createInput (label, placeholderText, id, tip) {
    
    //Create input box
    const input = el("input", {type: "text", placeholder:placeholderText, id:id});

    //Add event listener so it updates state when changed 
    input.addEventListener('change', ()=>updateState());
    

    //Label and return the input
    return addLabel(input, label, tip);
}
function createCheckBoxes (label, options, id, tip) {
    //Create options
    const list= el("label", {id:id, class: "checkbox-container"});
    

    //Add options to checkbox
    options.forEach(element => {
        
        //Add checkbox
        const checkbox = el("input", {type:"checkbox", id:id+"-option", value: element});

        //Add label
        const boxLabel = el("p", {className: "list-label", innerText: element});

        list.append(el("div", {className:"list-label-pair"}, checkbox, boxLabel));

        //Add event listener so it updates state when changed 
        list.addEventListener('change', ()=>updateState());
    });
    
    //label and return input
    return addLabel(list, label, tip);

}
function createTip(tip) {
    //Create tip part
    return el("span", {className: "tooltip", title: tip, textContent: "i"});
}

export {el, createDropdown, createCheckBoxes, createTip, createInput}