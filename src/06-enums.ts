// Define enemy types with enums
enum EnemyType {
    Flying,
    Ground,
    Boss
}

const currentEnemy = EnemyType.Flying;

const output = document.getElementById('output');
if (output) {
    output.innerHTML = `
        <p><strong>Enemy Type:</strong> ${EnemyType[currentEnemy]}</p>
        <p><strong>Type Value:</strong> ${currentEnemy}</p>
    `;
}