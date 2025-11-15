// Type guard to check entity type
interface Player { name: string; }
interface Enemy { health: number; }

function isPlayer(entity: Player | Enemy): entity is Player {
    return (entity as Player).name !== undefined;
}

const entity: Player | Enemy = { name: "Hornet" };
const result = isPlayer(entity) ? "Player detected" : "Enemy detected";

const output = document.getElementById('output');
if (output) {
    output.innerHTML = `<p><strong>Entity Type:</strong> ${result}</p>`;
}