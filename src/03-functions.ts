// Function with typed parameters and return type
function calculateAttack(baseDamage: number, multiplier: number): number {
    return baseDamage * multiplier;
}

const attack = calculateAttack(15, 2);

const output = document.getElementById('output');
if (output) {
    output.innerHTML = `
        <p><strong>Base Damage:</strong> 15</p>
        <p><strong>Multiplier:</strong> 2x</p>
        <p><strong>Total Attack:</strong> ${attack}</p>
    `;
}