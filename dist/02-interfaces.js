"use strict";
const needle = {
    name: "Silken Needle",
    damage: 15,
    range: 3
};
const output = document.getElementById('output');
if (output) {
    output.innerHTML = `
        <p><strong>Weapon:</strong> ${needle.name}</p>
        <p><strong>Damage:</strong> ${needle.damage}</p>
        <p><strong>Range:</strong> ${needle.range}</p>
    `;
}
