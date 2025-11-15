// Organize code in namespace
namespace Game {
    export const title = "Hollow Knight: Silksong";
    export const protagonist = "Hornet";
}

const output = document.getElementById('output');
if (output) {
    output.innerHTML = `
        <p><strong>Game:</strong> ${Game.title}</p>
        <p><strong>Hero:</strong> ${Game.protagonist}</p>
    `;
}