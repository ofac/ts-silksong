"use strict";
function performAttack() {
    return "critical";
}
const result = performAttack();
const output = document.getElementById('output');
if (output) {
    output.innerHTML = `
        <p><strong>Attack Result:</strong> ${result.toUpperCase()}</p>
    `;
}
