// Simple class decorator
function PowerUp(constructor: Function) {
    constructor.prototype.powered = true;
}

@PowerUp
class Character {
    name: string = "Hornet";
}

const hornet = new Character();

const output = document.getElementById('output');
if (output) {
    output.innerHTML = `
        <p><strong>Character:</strong> ${hornet.name}</p>
        <p><strong>Powered Up:</strong> ${(hornet as any).powered}</p>
    `;
}