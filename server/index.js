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

const rooms = new Map();

function listPublicRooms() {
  const out = [];
  for (const r of rooms.values()) {
    if (!r.isPublic) continue;
    const host = r.players.get(r.hostId);
    out.push({
      code: r.code,
      trackId: r.trackId,
      raceMode: r.raceMode,
      weatherMode: r.weatherMode,
      laps: r.laps,
      playerCount: r.players.size,
      maxPlayers: 12,
      hostName: host?.name || 'HOST',
      phase: r.phase,
    });
  }
  return out;
}

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (urlPath === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: true, rooms: rooms.size, players: wss.clients.size }));
    return;
  }
  if (urlPath === '/api/rooms') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ rooms: listPublicRooms() }));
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

const wss = new WebSocketServer({ server, path: '/ws', perMessageDeflate: false });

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

function broadcastRoomsList() {
  const payload = JSON.stringify({ type: 'rooms_list', rooms: listPublicRooms() });
  for (const ws of wss.clients) {
    if (ws.readyState === 1) ws.send(payload);
  }
}

function serializeRoom(room) {
  return {
    code: room.code,
    trackId: room.trackId,
    raceMode: room.raceMode,
    difficulty: room.difficulty,
    weatherMode: room.weatherMode,
    timeOfDay: room.timeOfDay,
    laps: room.laps,
    aiCount: room.aiCount,
    isPublic: room.isPublic,
    phase: room.phase,
    players: Array.from(room.players.values()).map((p) => ({
      id: p.id,
      name: p.name,
      ready: p.ready,
      isHost: p.id === room.hostId,
      pingMs: p.pingMs || 0,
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
    broadcastRoomsList();
    return;
  }
  if (room.hostId === client.id) {
    room.hostId = room.players.keys().next().value;
  }
  broadcastRoom(room, { type: 'room_state', room: serializeRoom(room) });
  broadcastRoomsList();
}

// Keepalive heartbeat clears ghost/dropped connections
const heartbeat = setInterval(() => {
  for (const ws of wss.clients) {
    if (ws.isAlive === false) {
      ws.terminate();
      continue;
    }
    ws.isAlive = false;
    try { ws.ping(); } catch {}
  }
}, 20000);
wss.on('close', () => clearInterval(heartbeat));

wss.on('connection', (ws) => {
  ws.isAlive = true;
  ws.on('pong', () => { ws.isAlive = true; });

  const client = {
    id: randomId(),
    ws,
    roomCode: null,
    name: 'DRIVER',
    ready: false,
    pingMs: 0,
    car: null,
  };

  ws.send(JSON.stringify({ type: 'welcome', id: client.id, rooms: listPublicRooms() }));

  ws.on('message', (raw) => {
    let msg;
    try {
      msg = JSON.parse(raw.toString());
    } catch {
      return;
    }

    switch (msg.type) {
      case 'list_rooms': {
        ws.send(JSON.stringify({ type: 'rooms_list', rooms: listPublicRooms() }));
        break;
      }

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
          raceMode: msg.raceMode || 'grand_prix',
          difficulty: msg.difficulty || 'pro',
          weatherMode: msg.weatherMode || 'dynamic',
          timeOfDay: msg.timeOfDay || 'golden',
          laps: Math.max(1, Math.min(20, Number(msg.laps || 3))),
          aiCount: Math.max(0, Math.min(11, Number(msg.aiCount ?? 5))),
          isPublic: msg.isPublic !== false,
          phase: 'lobby',
          players: new Map([[client.id, client]]),
        };
        rooms.set(code, room);
        ws.send(JSON.stringify({ type: 'room_state', room: serializeRoom(room) }));
        broadcastRoomsList();
        break;
      }

      case 'join_room': {
        const code = String(msg.code || '').toUpperCase().trim();
        const room = rooms.get(code);
        if (!room) {
          ws.send(JSON.stringify({ type: 'error', message: `Room ${code} not found.` }));
          return;
        }
        if (room.players.size >= 12) {
          ws.send(JSON.stringify({ type: 'error', message: 'Room is full (max 12 drivers).' }));
          return;
        }
        leaveRoom(client);
        client.name = String(msg.name || 'DRIVER').slice(0, 18);
        client.car = msg.car || null;
        client.ready = false;
        client.roomCode = code;
        room.players.set(client.id, client);
        broadcastRoom(room, { type: 'room_state', room: serializeRoom(room) });
        broadcastRoomsList();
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
        if (typeof msg.pingMs === 'number') client.pingMs = Math.round(msg.pingMs);
        broadcastRoom(room, { type: 'room_state', room: serializeRoom(room) });
        break;
      }

      case 'update_settings': {
        const room = rooms.get(client.roomCode);
        if (!room || room.hostId !== client.id) return;
        if (msg.trackId) room.trackId = msg.trackId;
        if (msg.raceMode) room.raceMode = msg.raceMode;
        if (msg.difficulty) room.difficulty = msg.difficulty;
        if (msg.weatherMode) room.weatherMode = msg.weatherMode;
        if (msg.timeOfDay) room.timeOfDay = msg.timeOfDay;
        if (typeof msg.isPublic === 'boolean') room.isPublic = msg.isPublic;
        if (typeof msg.laps === 'number') room.laps = Math.max(1, Math.min(20, msg.laps));
        if (typeof msg.aiCount === 'number') room.aiCount = Math.max(0, Math.min(11, msg.aiCount));
        broadcastRoom(room, { type: 'room_state', room: serializeRoom(room) });
        broadcastRoomsList();
        break;
      }

      case 'chat': {
        const room = rooms.get(client.roomCode);
        if (!room || !msg.text) return;
        const text = String(msg.text).slice(0, 120);
        broadcastRoom(room, {
          type: 'chat',
          from: client.name,
          color: client.car?.primaryColor || '#00e5ff',
          text,
          t: Date.now(),
        });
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
          startAt: Date.now() + 600,
        });
        broadcastRoomsList();
        break;
      }

      case 'return_lobby': {
        const room = rooms.get(client.roomCode);
        if (!room || room.hostId !== client.id) return;
        room.phase = 'lobby';
        for (const p of room.players.values()) {
          p.ready = p.id === room.hostId;
        }
        broadcastRoom(room, { type: 'room_state', room: serializeRoom(room) });
        broadcastRoomsList();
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

server.listen(PORT, '0.0.0.0', () => {
  console.log(`[APEX GP] HTTP + WebSocket multiplayer server listening on http://0.0.0.0:${PORT}`);
});
