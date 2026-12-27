# APEX // GP

A browser-based Formula racing simulator built with TypeScript, Three.js, and Vite. Race AI across six circuits, tune and customize your car, complete events and a championship, play local split-screen, or host multiplayer rooms.

## About the project

APEX // GP is a client-rendered racing game designed to run entirely in the browser. Its Three.js scene renders the circuits, vehicles, weather, particles, lighting, and post-processing effects, while the game layer handles vehicle physics, AI, race rules, progression, and player input. Browser storage preserves local settings and progress between sessions.

Multiplayer uses a lightweight Node.js server for room coordination, chat, race-start events, and real-time car and weather state. When the server cannot be reached, the client can use `BroadcastChannel` as a same-browser, multi-tab fallback.

## Features

- Six circuits: Monza, Spa, Suzuka, Silverstone, Monaco, and Interlagos
- Grand Prix, Sprint, Time Trial, Elimination, and six-round Championship modes
- Dynamic weather, day/night settings, wet-track effects, DRS, ERS, pit stops, and AI difficulty levels
- Garage for car models, liveries, aero, tyre, and setup customization
- Local split-screen and multiplayer rooms for up to 12 drivers, including public-room browsing and chat
- Persistent local car, graphics, records, and championship progress

## Requirements

- Node.js 18 or later
- A modern browser with WebGL support

## Run locally

Install dependencies and start the Vite development server:

```bash
npm install
npm run dev
```

Open the address printed by Vite (normally `http://localhost:5173`). The game can run in solo mode without the multiplayer server.

To enable WebSocket multiplayer during development, run this in a second terminal:

```bash
npm run server
```

The development server proxies `/ws` to the multiplayer server at port `8080`.

## Production build and hosting

Create a production build:

```bash
npm run build
```

Start the production server, which serves `dist/` and the WebSocket endpoint:

```bash
npm start
```

It listens on port `8080` by default. Set `PORT` to use another port. The server exposes `GET /health` for a basic health check and `GET /api/rooms` for the current public rooms.

For online multiplayer, deploy the frontend and WebSocket server on the same origin, or ensure `/ws` is forwarded to the server. The client automatically falls back to `BroadcastChannel` for same-browser, multi-tab play when a WebSocket connection is unavailable.

## Controls

| Action | Player 1 / solo | Player 2 (split-screen) |
| --- | --- | --- |
| Accelerate | `W` or `Up Arrow` | `Up Arrow` |
| Brake / reverse | `S` or `Down Arrow` | `Down Arrow` |
| Steer | `A`/`D` or `Left`/`Right Arrow` | `Left`/`Right Arrow` |
| DRS | `F` | `L` |
| ERS | `Left Shift` or `Space` | `Right Shift` or `M` |
| Shift up / down* | `E` / `Q` | Not available |

Additional controls: `C` cycles the camera, `R` resets the player car to the track, `P` enters the pit box, and `G` toggles manual gears. *Manual shifting must be enabled in Settings > Controls, or by pressing `G` during a race.*

## Project structure

```text
src/
  engine/       Rendering, audio, post-processing, weather, and particles
  game/         Race physics, AI, tracks, cars, garage, and multiplayer client
  shaders/      Custom GLSL shaders
  ui/           Menu, lobby, HUD, garage, and results UI
  main.ts       Application bootstrap and screen orchestration
server/
  index.js      Static production host and WebSocket multiplayer server
```

## Architecture

```text
Browser client
  main.ts
    |- UI layer (src/ui)              Menus, garage, lobby, HUD, and results
    |- Game layer (src/game)          Race loop, physics, AI, tracks, and cars
    `- Engine layer (src/engine)      Three.js rendering, audio, weather, FX
             |
             |- localStorage          Car configuration, graphics, and progress
             `- WebSocket /ws         Room, chat, race, car, and weather messages
                                      |
Node.js server (server/index.js) -----+
  |- Serves the production dist/ build
  |- Hosts the WebSocket room server
  `- Exposes /health and /api/rooms
```

The UI orchestrates game sessions through callbacks in `main.ts`. During a race, `RaceEngine` advances player/AI physics and updates the Three.js scene each animation frame. The multiplayer client sends compact car-state updates to the server, which relays them to the other drivers in the room.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server on port 5173. |
| `npm run server` | Start the WebSocket/static server on port 8080. |
| `npm run build` | Type-check and build the production frontend into `dist/`. |
| `npm run preview` | Preview the Vite production build locally. |
| `npm start` | Serve `dist/` and start WebSocket multiplayer. |

## Technology stack

| Area | Technology | Purpose |
| --- | --- | --- |
| Language | TypeScript | Type-safe client-side game and UI code. |
| Frontend tooling | Vite | Development server, WebSocket proxy, and production build pipeline. |
| Rendering | Three.js | WebGL scenes, cameras, materials, lighting, and models. |
| Visual effects | Custom GLSL shaders | Car paint, wet asphalt, volumetrics, noise, reflections, and post-processing. |
| Audio | Web Audio API | Procedural engine and in-race sound effects. |
| Networking | WebSocket (`ws`) | Multiplayer rooms, lobby state, chat, and race synchronization. |
| Server | Node.js `http` | Static production hosting, REST-style room endpoints, and WebSocket upgrade handling. |
| Browser persistence | `localStorage` | Car setup, graphics preferences, personal records, and championship state. |
| Local multiplayer fallback | `BroadcastChannel` | Same-browser lobby discovery and synchronization without a WebSocket server. |
