// Promise to fetch enemy data
function fetchEnemy(): Promise<string> {
    return new Promise((resolve) => {
        setTimeout(() => resolve("Lace"), 800);
    });
}

fetchEnemy().then((enemy) => {
    const output = document.getElementById('output');
    if (output) {
        output.innerHTML = `<p><strong>Enemy Found:</strong> ${enemy}</p>`;
    }
});