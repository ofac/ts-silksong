// Async function to load data
async function loadGameData(): Promise<string> {
    return new Promise((resolve) => {
        setTimeout(() => resolve("Silksong data loaded!"), 1000);
    });
}

async function init() {
    const data = await loadGameData();
    const output = document.getElementById('output');
    if (output) {
        output.innerHTML = `<p><strong>Status:</strong> ${data}</p>`;
    }
}

init();