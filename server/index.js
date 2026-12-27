import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { WebSocketServer } from 'ws';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '../dist');
const PORT = Number(process.env.PORT || 8080);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
};

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  if (urlPath === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: true, rooms: rooms.size }));
    return;
  }
  if (!fs.existsSync(DIST_DIR)) {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('APEX GP Multiplayer Server running. Build frontend with `npm run build` or run `npm run dev`.');
    return;
  }
  let filePath = path.join(DIST_DIR, urlPath === '/' ? 'index.html' : urlPath);
  if (!filePath.startsWith(DIST_DIR) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(DIST_DIR, 'index.html');
  }
  const ext = path.extname(filePath);
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

const wss = new WebSocketServer({ server, path: '/ws' });
const rooms = new Map();

function randomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < 4; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

function randomId() {
  return Math.random().toString(36).slice(2, 10);
}

function broadcastRoom(room, payload, excludeId = null) {
  const msg = JSON.stringify(payload);
  for (const p of room.players.values()) {
    if (p.id !== excludeId && p.ws.readyState === 1) {
      p.ws.send(msg);
    }
  }
}

function serializeRoom(room) {
  return {
    code: room.code,
    trackId: room.trackId,
    weatherMode: room.weatherMode,
    timeOfDay: room.timeOfDay,
    laps: room.laps,
    aiCount: room.aiCount,
    phase: room.phase,
    players: Array.from(room.players.values()).map((p) => ({
      id: p.id,
      name: p.name,
      ready: p.ready,
      isHost: p.id === room.hostId,
      car: p.car,
    })),
  };
}

function leaveRoom(client) {
  if (!client.roomCode) return;
  const room = rooms.get(client.roomCode);
  client.roomCode = null;
  if (!room) return;
  room.players.delete(client.id);
  if (room.players.size === 0) {
    rooms.delete(room.code);
    return;
  }
  if (room.hostId === client.id) {
    room.hostId = room.players.keys().next().value;
  }
  broadcastRoom(room, { type: 'room_state', room: serializeRoom(room) });
}

wss.on('connection', (ws) => {
  const client = {
    id: randomId(),
    ws,
    roomCode: null,
    name: 'DRIVER',
    ready: false,
    car: null,
  };

  ws.send(JSON.stringify({ type: 'welcome', id: client.id }));

  ws.on('message', (raw) => {
    let msg;
    try {
      msg = JSON.parse(raw.toString());
    } catch {
      return;
    }

    switch (msg.type) {
      case 'create_room': {
        leaveRoom(client);
        let code = randomCode();
        while (rooms.has(code)) code = randomCode();
        client.name = String(msg.name || 'DRIVER').slice(0, 18);
        client.car = msg.car || null;
        client.ready = true;
        client.roomCode = code;
        const room = {
          code,
          hostId: client.id,
          trackId: msg.trackId || 'spa',
          weatherMode: msg.weatherMode || 'dynamic',
          timeOfDay: msg.timeOfDay || 'golden',
          laps: Math.max(1, Math.min(20, Number(msg.laps || 3))),
          aiCount: Math.max(0, Math.min(7, Number(msg.aiCount ?? 4))),
          phase: 'lobby',
          players: new Map([[client.id, client]]),
        };
        rooms.set(code, room);
        ws.send(JSON.stringify({ type: 'room_state', room: serializeRoom(room) }));
        break;
      }

      case 'join_room': {
        const code = String(msg.code || '').toUpperCase().trim();
        const room = rooms.get(code);
        if (!room) {
          ws.send(JSON.stringify({ type: 'error', message: `Room ${code} not found.` }));
          return;
        }
        if (room.players.size >= 8) {
          ws.send(JSON.stringify({ type: 'error', message: 'Room is full (max 8 drivers).' }));
          return;
        }
        leaveRoom(client);
        client.name = String(msg.name || 'DRIVER').slice(0, 18);
        client.car = msg.car || null;
        client.ready = false;
        client.roomCode = code;
        room.players.set(client.id, client);
        broadcastRoom(room, { type: 'room_state', room: serializeRoom(room) });
        break;
      }

      case 'leave_room': {
        leaveRoom(client);
        break;
      }

      case 'update_player': {
        const room = rooms.get(client.roomCode);
        if (!room) return;
        if (typeof msg.ready === 'boolean') client.ready = msg.ready;
        if (msg.name) client.name = String(msg.name).slice(0, 18);
        if (msg.car) client.car = msg.car;
        broadcastRoom(room, { type: 'room_state', room: serializeRoom(room) });
        break;
      }

      case 'update_settings': {
        const room = rooms.get(client.roomCode);
        if (!room || room.hostId !== client.id) return;
        if (msg.trackId) room.trackId = msg.trackId;
        if (msg.weatherMode) room.weatherMode = msg.weatherMode;
        if (msg.timeOfDay) room.timeOfDay = msg.timeOfDay;
        if (typeof msg.laps === 'number') room.laps = Math.max(1, Math.min(20, msg.laps));
        if (typeof msg.aiCount === 'number') room.aiCount = Math.max(0, Math.min(7, msg.aiCount));
        broadcastRoom(room, { type: 'room_state', room: serializeRoom(room) });
        break;
      }

      case 'start_race': {
        const room = rooms.get(client.roomCode);
        if (!room || room.hostId !== client.id) return;
        room.phase = 'racing';
        const seed = Math.floor(Math.random() * 1e9);
        broadcastRoom(room, {
          type: 'race_start',
          room: serializeRoom(room),
          seed,
          startAt: Date.now() + 800,
        });
        break;
      }

      case 'car_state': {
        const room = rooms.get(client.roomCode);
        if (!room) return;
        broadcastRoom(room, { type: 'car_state', state: { ...msg.state, id: client.id } }, client.id);
        break;
      }

      case 'weather_sync': {
        const room = rooms.get(client.roomCode);
        if (!room || room.hostId !== client.id) return;
        broadcastRoom(room, { type: 'weather_sync', weather: msg.weather }, client.id);
        break;
      }

      case 'ping': {
        ws.send(JSON.stringify({ type: 'pong', t: msg.t }));
        break;
      }
    }
  });

  ws.on('close', () => leaveRoom(client));
});

server.listen(PORT, () => {
  console.log(`[APEX GP] HTTP + WebSocket multiplayer server listening on http://localhost:${PORT}`);
});
