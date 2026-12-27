import './styles.css';
import * as THREE from 'three';
import {
  FIA_POINTS,
  RACE_EVENTS,
  TRACK_LIST,
  loadGraphicsSettings,
  loadPlayerRecords,
  loadSavedCarConfig,
  saveCarConfig,
  saveGraphicsSettings,
  savePlayerRecords,
  type AIDifficulty,
  type GameMode,
  type RaceEventMeta,
  type StandingEntry,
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
  renderer.toneMapping = THREE.NoToneMapping;

  const carConfig = loadSavedCarConfig();
  const graphics = loadGraphicsSettings();
  const records = loadPlayerRecords();
  const postfx = new PostFXPipeline(renderer, window.innerWidth * renderer.getPixelRatio(), window.innerHeight * renderer.getPixelRatio());
  const audio = new AudioEngine();

  const garage = new GarageScene(renderer, window.innerWidth / window.innerHeight);
  garage.setCar(carConfig);
  garage.attachPointerControls(canvas);

  let ui!: ApexUI;
  let race!: RaceEngine;

  const applyRaceResultsToRecords = (standings: StandingEntry[]) => {
    const p1 = standings.find((s) => s.isPlayer);
    if (p1) {
      if (p1.bestLapMs > 0) {
        const prev = records.bestLaps[ui.trackId];
        if (!prev || p1.bestLapMs < prev) records.bestLaps[ui.trackId] = p1.bestLapMs;
      }
      if (p1.position === 1) records.totalWins++;
    }

    let earnedMedal: 'gold' | 'silver' | 'bronze' | null = null;
    if (ui.activeEvent && p1) {
      const ev = ui.activeEvent;
      if (ev.raceMode === 'time_trial' && ev.goldLapMs) {
        if (p1.bestLapMs > 0 && p1.bestLapMs <= ev.goldLapMs) earnedMedal = 'gold';
        else if (p1.bestLapMs > 0 && p1.bestLapMs <= ev.goldLapMs * 1.12) earnedMedal = 'silver';
        else earnedMedal = 'bronze';
      } else {
        if (p1.position === 1) earnedMedal = 'gold';
        else if (p1.position <= 3) earnedMedal = 'silver';
        else earnedMedal = 'bronze';
      }
      const rank = { gold: 3, silver: 2, bronze: 1 };
      const prev = records.eventMedals[ev.id];
      if (!prev || rank[earnedMedal] > rank[prev]) {
        records.eventMedals[ev.id] = earnedMedal;
      }
    }

    if (ui.raceMode === 'championship' && records.championship.active) {
      const stMap = records.championship.standings;
      standings.forEach((s, idx) => {
        const key = s.isPlayer ? 'PLAYER' : s.name;
        const pts = (FIA_POINTS[idx] ?? 0) + (s.isFastestLap && idx < 10 ? 1 : 0);
        if (!stMap[key]) {
          stMap[key] = { name: s.name, number: s.number, color: s.color, points: 0, wins: 0, isPlayer: s.isPlayer };
        }
        stMap[key].points += pts;
        if (idx === 0) stMap[key].wins += 1;
      });
      records.championship.lastTrack = ui.trackId;
      records.championship.round += 1;
      if (records.championship.round >= TRACK_LIST.length) {
        records.championship.active = false;
      }
    }

    savePlayerRecords(records);
    return earnedMedal;
  };

  const mp = new MultiplayerClient({
    onStatus: (connected, mode, note) => ui?.setMpStatus(connected, mode, note),
    onRoomState: (room) => {
      if (ui) {
        ui.myId = mp.myId;
        ui.setRoom(room);
      }
    },
    onRoomsList: (rooms) => ui?.setPublicRooms(rooms),
    onPing: (ms) => ui?.setPing(ms),
    onChat: (msg) => ui?.addChatMessage(msg),
    onRaceStart: (room) => {
      ui.activeEvent = null;
      ui.trackId = room.trackId;
      ui.raceMode = room.raceMode || 'grand_prix';
      ui.difficulty = room.difficulty || 'pro';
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
        raceMode: room.raceMode || 'grand_prix',
        difficulty: room.difficulty || 'pro',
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
      const medal = applyRaceResultsToRecords(standings);
      ui?.showResults(standings, medal);
    },
  });

  ui = new ApexUI(uiRoot, carConfig, graphics, records, {
    onStartRace: (mode: GameMode) => {
      audio.unlock();
      if (mode !== 'solo') ui.activeEvent = null;
      ui.setScreen('racing');
      race.startSession({
        trackId: ui.trackId,
        weatherMode: ui.weatherMode,
        timeOfDay: ui.timeOfDay,
        laps: ui.laps,
        aiCount: mode === 'splitscreen' ? Math.max(0, Math.min(4, ui.aiCount)) : ui.aiCount,
        gameMode: mode,
        raceMode: ui.raceMode,
        difficulty: ui.difficulty,
        playerCar: ui.car,
      });
    },
    onStartEvent: (ev: RaceEventMeta) => {
      audio.unlock();
      ui.activeEvent = ev;
      ui.trackId = ev.trackId;
      ui.raceMode = ev.raceMode;
      ui.difficulty = ev.difficulty;
      ui.weatherMode = ev.weatherMode;
      ui.timeOfDay = ev.timeOfDay;
      ui.laps = ev.laps;
      ui.aiCount = ev.aiCount;
      const eventCar = { ...ui.car, carModel: ev.carModel, tireCompound: ev.tireCompound };
      ui.setScreen('racing');
      race.startSession({
        trackId: ev.trackId,
        weatherMode: ev.weatherMode,
        timeOfDay: ev.timeOfDay,
        laps: ev.laps,
        aiCount: ev.aiCount,
        gameMode: 'solo',
        raceMode: ev.raceMode,
        difficulty: ev.difficulty,
        playerCar: eventCar,
      });
    },
    onStartChampionship: (difficulty: AIDifficulty, reset: boolean) => {
      audio.unlock();
      if (reset || !records.championship.active) {
        records.championship = { active: true, round: 0, difficulty, standings: {} };
        savePlayerRecords(records);
      }
      const roundIdx = Math.min(TRACK_LIST.length - 1, records.championship.round);
      const trackMeta = TRACK_LIST[roundIdx];
      ui.activeEvent = null;
      ui.raceMode = 'championship';
      ui.difficulty = records.championship.difficulty;
      ui.trackId = trackMeta.id;
      ui.weatherMode = trackMeta.defaultWeather;
      ui.timeOfDay = trackMeta.defaultTime;
      ui.laps = 3;
      ui.aiCount = 9;
      ui.setScreen('racing');
      race.startSession({
        trackId: trackMeta.id,
        weatherMode: trackMeta.defaultWeather,
        timeOfDay: trackMeta.defaultTime,
        laps: 3,
        aiCount: 9,
        gameMode: 'solo',
        raceMode: 'championship',
        difficulty: records.championship.difficulty,
        playerCar: ui.car,
      });
    },
    onOpenEvents: () => {
      audio.silenceEngine();
      ui.setScreen('events');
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
      mp.requestRoomsList();
      ui.setScreen('lobby');
    },
    onBackMenu: () => {
      audio.silenceEngine();
      ui.activeEvent = null;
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
    onPitStop: () => {
      race.triggerPitBox();
    },
    onCreateRoom: (isPublic: boolean) => {
      ui.isReady = true;
      mp.createRoom(ui.car, ui.trackId, ui.weatherMode, ui.timeOfDay, ui.laps, ui.aiCount, ui.raceMode, ui.difficulty, isPublic);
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
    onReconnectMP: () => {
      mp.reconnectNow();
    },
    onRefreshRooms: () => {
      mp.requestRoomsList();
    },
    onSendChat: (text) => {
      mp.sendChat(text, ui.car);
    },
  });

  // Expose RACE_EVENTS count touch check cleanly
  void RACE_EVENTS;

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
