"use strict";
// Organize code in namespace
var Game;
(function (Game) {
    Game.title = "Hollow Knight: Silksong";
    Game.protagonist = "Hornet";
})(Game || (Game = {}));
const output = document.getElementById('output');
if (output) {
    output.innerHTML = `
        <p><strong>Game:</strong> ${Game.title}</p>
        <p><strong>Hero:</strong> ${Game.protagonist}</p>
    `;
}
