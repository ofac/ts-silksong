"use strict";
// Basic types: string, number, boolean
const characterName = "Hornet";
const health = 100;
const canDoubleJump = true;
// Display in browser
const output = document.getElementById('output');
if (output) {
    output.innerHTML = `
        <p><strong>Character:</strong> ${characterName}</p>
        <p><strong>Health:</strong> ${health}</p>
        <p><strong>Can Double Jump:</strong> ${canDoubleJump}</p>
    `;
}
