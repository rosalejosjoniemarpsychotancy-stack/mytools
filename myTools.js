// === MYTOOLS ===
// Stores pins in localStorage so they persist per-site
const PIN_STORAGE_KEY = "globalPins";

function loadPins() {
    return JSON.parse(localStorage.getItem(PIN_STORAGE_KEY) || "[]");
}

function savePins(pins) {
    localStorage.setItem(PIN_STORAGE_KEY, JSON.stringify(pins));
}

let pins = loadPins();

// Create floating UI
const ui = document.createElement("div");
ui.style.position = "fixed";
ui.style.top = "20px";
ui.style.right = "20px";
ui.style.width = "200px";
ui.style.background = "white";
ui.style.border = "1px solid #ccc";
ui.style.padding = "10px";
ui.style.borderRadius = "8px";
ui.style.boxShadow = "0 0 10px rgba(0,0,0,0.2)";
ui.style.zIndex = "999999";
ui.innerHTML = `
    <strong>Pins</strong>
    <div id="pinList" style="margin-top:10px;"></div>
    <button id="clearPins" style="margin-top:10px;width:100%;">Clear All</button>
`;
document.body.appendChild(ui);

const pinList = ui.querySelector("#pinList");

// Render pin list
function updatePinList() {
    pinList.innerHTML = "";
    pins.forEach((pin, index) => {
        const item = document.createElement("div");
        item.style.marginBottom = "6px";
        item.style.cursor = "pointer";
        item.style.padding = "4px";
        item.style.border = "1px solid #ddd";
        item.style.borderRadius = "4px";
        item.textContent = pin.label || `Pin ${index + 1}`;
        item.onclick = () => window.scrollTo({ top: pin.y, behavior: "smooth" });
        pinList.appendChild(item);
    });
}

// Create a pin element
function createPin(x, y, label = "") {
    const pin = document.createElement("div");
    pin.style.position = "absolute";
    pin.style.left = x + "px";
    pin.style.top = y + "px";
    pin.style.width = "14px";
    pin.style.height = "14px";
    pin.style.background = "red";
    pin.style.borderRadius = "50%";
    pin.style.border = "2px solid white";
    pin.style.boxShadow = "0 0 6px rgba(0,0,0,0.3)";
    pin.style.zIndex = "999999";
    pin.style.cursor = "pointer";

    // Editable label popup
    pin.onclick = () => {
        const newLabel = prompt("Label this pin:", label);
        if (newLabel !== null) {
            label = newLabel;
            const index = pins.findIndex(p => p.x === x && p.y === y);
            if (index !== -1) {
                pins[index].label = label;
                savePins(pins);
                updatePinList();
            }
        }
    };

    document.body.appendChild(pin);
}

// Load existing pins
pins.forEach(p => createPin(p.x, p.y, p.label));
updatePinList();

// Double-click to drop a pin
document.addEventListener("dblclick", (e) => {
    const x = e.pageX;
    const y = e.pageY;

    const newPin = { x, y, label: "" };
    pins.push(newPin);
    savePins(pins);

    createPin(x, y, "");
    updatePinList();
});

// Clear all pins
ui.querySelector("#clearPins").onclick = () => {
    pins = [];
    savePins(pins);
    document.querySelectorAll("div").forEach(el => {
        if (el.style && el.style.position === "absolute" && el.style.width === "14px") {
            el.remove();
        }
    });
    updatePinList();
};
