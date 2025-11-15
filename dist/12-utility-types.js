"use strict";
const update = { health: 80 };
const output = document.getElementById('output');
if (output) {
    output.innerHTML = `
        <p><strong>Updated Property:</strong> health</p>
        <p><strong>New Value:</strong> ${update.health}</p>
    `;
}
