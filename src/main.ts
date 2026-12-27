import './styles.css';
import * as THREE from 'three';
import {
  loadGraphicsSettings,
  loadSavedCarConfig,
  saveCarConfig,
  saveGraphicsSettings,
  type GameMode,
} from './types';
import { PostFXPipeline } from './engine/postfx';
import { AudioEngine } from './engine/audio';
import { GarageScene } from './game/garage';
import { RaceEngine } from './game/game';
import { MultiplayerClient } from './game/multiplayer';
import { ApexUI } from './ui/app';

function bootstrap(): void {
  const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
  const uiRoot = document.getElementById('ui-root') as HTMLElement;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: 'high-performance',
    stencil: false,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.NoToneMapping; // Handled by our custom ACES Filmic Color Grade pass!

  const carConfig = loadSavedCarConfig();
  const graphics = loadGraphicsSettings();
  const postfx = new PostFXPipeline(renderer, window.innerWidth * renderer.getPixelRatio(), window.innerHeight * renderer.getPixelRatio());
  const audio = new AudioEngine();

  let garage = new GarageScene(renderer, window.innerWidth / window.innerHeight);
  garage.setCar(carConfig);
  garage.attachPointerControls(canvas);

  let ui!: ApexUI;
  let race!: RaceEngine;

  const mp = new MultiplayerClient({
    onStatus: (connected, mode, note) => ui?.setMpStatus(connected, mode, note),
    onRoomState: (room) => {
      if (ui) {
        ui.myId = mp.myId;
        ui.setRoom(room);
      }
    },
    onRaceStart: (room) => {
      ui.trackId = room.trackId;
      ui.weatherMode = room.weatherMode;
      ui.timeOfDay = room.timeOfDay;
      ui.laps = room.laps;
      ui.setScreen('racing');
      race.startSession({
        trackId: room.trackId,
        weatherMode: room.weatherMode,
        timeOfDay: room.timeOfDay,
        laps: room.laps,
        aiCount: room.aiCount,
        gameMode: 'multiplayer',
        playerCar: ui.car,
        room,
      });
    },
    onRemoteCarState: (st) => race?.applyRemoteState(st),
    onWeatherSync: (w) => race?.applySyncedWeather(w),
    onError: (msg) => ui?.setMpError(msg),
  });

  race = new RaceEngine(renderer, postfx, audio, mp, {
    onCountdown: (value, label) => ui?.setCountdown(value, label),
    onHUD: (p1, p2, standings, weather, minimap) => ui?.updateHUD(p1, p2, standings, weather, minimap),
    onFinish: (standings) => {
      audio.silenceEngine();
      ui?.showResults(standings);
    },
  });

  ui = new ApexUI(uiRoot, carConfig, graphics, {
    onStartRace: (mode: GameMode) => {
      audio.unlock();
      ui.setScreen('racing');
      race.startSession({
        trackId: ui.trackId,
        weatherMode: ui.weatherMode,
        timeOfDay: ui.timeOfDay,
        laps: ui.laps,
        aiCount: mode === 'splitscreen' ? Math.max(0, Math.min(4, ui.aiCount)) : ui.aiCount,
        gameMode: mode,
        playerCar: ui.car,
      });
    },
    onOpenGarage: () => {
      audio.silenceEngine();
      garage.setFraming(false);
      garage.setCar(ui.car);
      ui.setScreen('garage');
    },
    onOpenLobby: () => {
      audio.silenceEngine();
      ui.myId = mp.myId;
      ui.setScreen('lobby');
    },
    onBackMenu: () => {
      audio.silenceEngine();
      garage.setFraming(true);
      garage.setCar(ui.car);
      ui.setScreen('menu');
    },
    onCarChange: (cfg) => {
      saveCarConfig(cfg);
      garage.setCar(cfg);
      if (mp.room) mp.updatePlayer(cfg, ui.isReady);
    },
    onGraphicsChange: (g) => {
      saveGraphicsSettings(g);
    },
    onSelectTrack: (t) => {
      ui.trackId = t;
    },
    onSelectWeather: (w) => {
      ui.weatherMode = w;
      race.weather.setConfig(w, ui.timeOfDay, ui.screen === 'racing');
    },
    onSelectTime: (tod) => {
      ui.timeOfDay = tod;
      race.weather.setConfig(ui.weatherMode, tod, ui.screen === 'racing');
    },
    onSelectLaps: (laps) => {
      ui.laps = laps;
    },
    onSelectAI: (n) => {
      ui.aiCount = n;
    },
    onToggleMute: () => {
      audio.unlock();
      const next = !audio.isMuted();
      audio.setMuted(next);
      return next;
    },
    onCycleCamera: () => {
      race.cycleCamera();
    },
    onResetCar: () => {
      race.resetPlayerToTrack();
    },
    onCreateRoom: () => {
      ui.isReady = true;
      mp.createRoom(ui.car, ui.trackId, ui.weatherMode, ui.timeOfDay, ui.laps, ui.aiCount);
    },
    onJoinRoom: (code) => {
      mp.joinRoom(code, ui.car);
    },
    onLeaveRoom: () => {
      ui.isReady = false;
      mp.leaveRoom();
    },
    onToggleReady: () => {
      ui.isReady = !ui.isReady;
      mp.updatePlayer(ui.car, ui.isReady);
    },
    onStartMPRace: () => {
      mp.startRace();
    },
    onRoomSettings: (patch) => {
      mp.updateSettings(patch);
    },
  });

  const handleResize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const pr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(pr);
    renderer.setSize(w, h);
    postfx.setSize(w * pr, h * pr);
    garage.setAspect(w / Math.max(1, h));
    race.camera.aspect = w / Math.max(1, h);
    race.camera.updateProjectionMatrix();
  };
  window.addEventListener('resize', handleResize);

  let prev = performance.now();
  let elapsed = 0;

  const animate = (now: number) => {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, Math.max(0.001, (now - prev) / 1000));
    prev = now;
    elapsed += dt;

    if (ui.screen === 'racing' || ui.screen === 'results') {
      race.updateAndRender(dt, elapsed, ui.graphics);
    } else {
      garage.updateAndRender(renderer, dt, elapsed, ui.graphics, (scene, cam) => {
        postfx.render(scene, cam, ui.graphics, garage.sunDir, garage.sunColor, null, 0, 0, elapsed);
      });
    }
  };
  requestAnimationFrame(animate);
}

bootstrap();
