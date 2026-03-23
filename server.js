// server.js — run with: node server.js
// Install deps first: npm install ws

const WebSocket = require('ws');
const wss = new WebSocket.Server({ port: 3000 });

const clients = new Set();

wss.on('connection', (ws) => {
    clients.add(ws);
    console.log(`Client connected. Total: ${clients.size}`);

    ws.on('message', (data) => {
        const msg = data.toString();
        console.log('Received:', msg);

        // Broadcast to ALL other connected clients (the website)
        for (const client of clients) {
            if (client !== ws && client.readyState === WebSocket.OPEN) {
                client.send(msg);
            }
        }
    });

    ws.on('close', () => {
        clients.delete(ws);
        console.log(`Client disconnected. Total: ${clients.size}`);
    });
});

console.log('WebSocket server running on ws://localhost:3000');
