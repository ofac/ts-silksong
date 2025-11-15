"use strict";
// Generic inventory for any item type
class Inventory {
    constructor() {
        this.items = [];
    }
    addItem(item) {
        this.items.push(item);
    }
    getItems() {
        return this.items;
    }
}
const charmInventory = new Inventory();
charmInventory.addItem("Mothwing Cloak");
charmInventory.addItem("Crystal Heart");
const output = document.getElementById('output');
if (output) {
    output.innerHTML = `
        <p><strong>Charms collected:</strong></p>
        <ul>${charmInventory.getItems().map(c => `<li>${c}</li>`).join('')}</ul>
    `;
}
