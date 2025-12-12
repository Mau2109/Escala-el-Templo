const socket = io();

// Configuración de Phaser
const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

const playerSpeed = 200;
let player;
let cursors;

const game = new Phaser.Game(config);

function preload() {
    this.load.image('fondo', 'path/to/background-image.png');
    this.load.image('player', 'path/to/player-image.png');
}

function create() {
    this.add.image(400, 300, 'fondo');

    player = this.physics.add.sprite(100, 100, 'player').setOrigin(0.5, 0.5);
    player.setCollideWorldBounds(true);

    cursors = this.input.keyboard.createCursorKeys();

    // Recibir los movimientos del otro jugador
    socket.on('player-move', (data) => {
        if (data.id !== socket.id) {
            // Mover al otro jugador en el cliente
            otherPlayer.setPosition(data.x, data.y);
        }
    });
}

function update() {
    if (cursors.left.isDown) {
        player.x -= playerSpeed * game.loop.delta / 1000;
        sendPlayerMove();
    }
    if (cursors.right.isDown) {
        player.x += playerSpeed * game.loop.delta / 1000;
        sendPlayerMove();
    }
    if (cursors.up.isDown) {
        player.y -= playerSpeed * game.loop.delta / 1000;
        sendPlayerMove();
    }
    if (cursors.down.isDown) {
        player.y += playerSpeed * game.loop.delta / 1000;
        sendPlayerMove();
    }
}

function sendPlayerMove() {
    socket.emit('player-move', {
        id: socket.id,
        x: player.x,
        y: player.y
    });
}
