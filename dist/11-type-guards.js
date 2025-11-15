"use strict";
function isPlayer(entity) {
    return entity.name !== undefined;
}
const entity = { name: "Hornet" };
const result = isPlayer(entity) ? "Player detected" : "Enemy detected";
const output = document.getElementById('output');
if (output) {
    output.innerHTML = `<p><strong>Entity Type:</strong> ${result}</p>`;
}
