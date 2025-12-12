const express = require('express');
const http = require('http');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

// Servir archivos estáticos desde la carpeta 'public'
app.use(express.static('public'));

// Cuando un jugador se conecta
io.on('connection', (socket) => {
    console.log('Un jugador se ha conectado');

    // Enviar eventos a los jugadores
    socket.on('player-move', (data) => {
        // Emitir la acción de un jugador a todos los demás
        socket.broadcast.emit('player-move', data);
    });

    // Desconectar el jugador
    socket.on('disconnect', () => {
        console.log('Un jugador se ha desconectado');
    });
});

// Configurar el puerto del servidor
server.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});
