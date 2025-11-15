// Generic inventory for any item type
class Inventory<T> {
    private items: T[] = [];

    addItem(item: T): void {
        this.items.push(item);
    }

    getItems(): T[] {
        return this.items;
    }
}

const charmInventory = new Inventory<string>();
charmInventory.addItem("Mothwing Cloak");
charmInventory.addItem("Crystal Heart");

const output = document.getElementById('output');
if (output) {
    output.innerHTML = `
        <p><strong>Charms collected:</strong></p>
        <ul>${charmInventory.getItems().map(c => `<li>${c}</li>`).join('')}</ul>
    `;
}