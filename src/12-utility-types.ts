// Using Partial utility type
interface Character {
    name: string;
    health: number;
    mana: number;
}

const update: Partial<Character> = { health: 80 };

const output = document.getElementById('output');
if (output) {
    output.innerHTML = `
        <p><strong>Updated Property:</strong> health</p>
        <p><strong>New Value:</strong> ${update.health}</p>
    `;
}