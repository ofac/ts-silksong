"use strict";
// Mixin to add jump ability
class Character {
    constructor() {
        this.name = "Hornet";
    }
}
class Jumper {
    jump() {
        return "jumped!";
    }
}
function applyMixins(derivedCtor, baseCtors) {
    baseCtors.forEach(baseCtor => {
        Object.getOwnPropertyNames(baseCtor.prototype).forEach(name => {
            derivedCtor.prototype[name] = baseCtor.prototype[name];
        });
    });
}
class JumpingCharacter extends Character {
}
applyMixins(JumpingCharacter, [Jumper]);
const hero = new JumpingCharacter();
const output = document.getElementById('output');
if (output) {
    output.innerHTML = `
        <p><strong>Character:</strong> ${hero.name}</p>
        <p><strong>Action:</strong> ${hero.jump()}</p>
    `;
}
