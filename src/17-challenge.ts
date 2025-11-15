// Complete battle system using TypeScript features
interface Character {
    name: string;
    health: number;
    attack: number;
}

class BattleSystem {
    private player: Character;
    private enemy: Character;

    constructor() {
        this.player = { name: "Hornet", health: 100, attack: 15 };
        this.enemy = { name: "Lace", health: 80, attack: 12 };
    }

    attackEnemy(): void {
        this.enemy.health -= this.player.attack;
        if (this.enemy.health < 0) this.enemy.health = 0;
    }

    enemyAttack(): void {
        this.player.health -= this.enemy.attack;
        if (this.player.health < 0) this.player.health = 0;
    }

    getStatus(): string {
        return `
            <div class="stats">
                <p><strong>${this.player.name}</strong> HP: ${this.player.health}</p>
                <p><strong>${this.enemy.name}</strong> HP: ${this.enemy.health}</p>
            </div>
        `;
    }

    isGameOver(): boolean {
        return this.player.health <= 0 || this.enemy.health <= 0;
    }
}

const game = new BattleSystem();

function updateUI() {
    const gameDiv = document.getElementById('game');
    if (!gameDiv) return;

    if (game.isGameOver()) {
        gameDiv.innerHTML = game.getStatus() + "<p><strong>Battle Over!</strong></p>";
    } else {
        gameDiv.innerHTML = 
            game.getStatus() +
            '<button onclick="playerAttack()">Attack Enemy</button>';
    }
}

(window as any).playerAttack = () => {
    game.attackEnemy();
    if (!game.isGameOver()) {
        game.enemyAttack();
    }
    updateUI();
};

updateUI();