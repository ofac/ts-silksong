"use strict";
// Define enemy types with enums
var EnemyType;
(function (EnemyType) {
    EnemyType[EnemyType["Flying"] = 0] = "Flying";
    EnemyType[EnemyType["Ground"] = 1] = "Ground";
    EnemyType[EnemyType["Boss"] = 2] = "Boss";
})(EnemyType || (EnemyType = {}));
const currentEnemy = EnemyType.Flying;
const output = document.getElementById('output');
if (output) {
    output.innerHTML = `
        <p><strong>Enemy Type:</strong> ${EnemyType[currentEnemy]}</p>
        <p><strong>Type Value:</strong> ${currentEnemy}</p>
    `;
}
