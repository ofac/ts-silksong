// Union types for attack results
type AttackResult = "hit" | "miss" | "critical";

function performAttack(): AttackResult {
    return "critical";
}

const result = performAttack();

const output = document.getElementById('output');
if (output) {
    output.innerHTML = `
        <p><strong>Attack Result:</strong> ${result.toUpperCase()}</p>
    `;
}