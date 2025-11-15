// Simple module example
export const maxHealth = 100;
export function heal(amount: number): number {
    return amount;
}

const healed = heal(25);

const output = document.getElementById('output');
if (output) {
    output.innerHTML = `
        <p><strong>Max Health:</strong> ${maxHealth}</p>
        <p><strong>Healed:</strong> ${healed} HP</p>
    `;
}