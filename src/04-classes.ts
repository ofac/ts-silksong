// Create an Enemy class
class Enemy {
    name: string;
    health: number;

    constructor(name: string, health: number) {
        this.name = name;
        this.health = health;
    }

    takeDamage(damage: number): void {
        this.health -= damage;
    }
}

const mosskin = new Enemy("Mosskin", 30);
mosskin.takeDamage(10);

const output = document.getElementById('output');
if (output) {
    output.innerHTML = `
        <p><strong>Enemy:</strong> ${mosskin.name}</p>
        <p><strong>Health after attack:</strong> ${mosskin.health}</p>
    `;
}