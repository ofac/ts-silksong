// Error handling with try/catch
function attack(damage: number): string {
    if (damage < 0) {
        throw new Error("Damage cannot be negative");
    }
    return `Attack dealt ${damage} damage`;
}

try {
    const result = attack(20);
    const output = document.getElementById('output');
    if (output) {
        output.innerHTML = `<p><strong>✓</strong> ${result}</p>`;
    }
} catch (error) {
    const output = document.getElementById('output');
    if (output) {
        output.innerHTML = `<p><strong>✗ Error:</strong> ${error}</p>`;
    }
}