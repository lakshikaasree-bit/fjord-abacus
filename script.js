"use strict";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score");
const goalEl = document.getElementById("goal");
const messageEl = document.getElementById("message");
const restartButton = document.getElementById("restartButton");
const backButton = document.getElementById("backButton");
const hud = document.getElementById("hud");
const mainMenu = document.getElementById("mainMenu");
const levelsPanel = document.getElementById("levelsPanel");
const instructionsPanel = document.getElementById("instructionsPanel");
const playButton = document.getElementById("playButton");
const levelsButton = document.getElementById("levelsButton");
const instructionsButton = document.getElementById("instructionsButton");
const menuToggleSound = document.getElementById("menuToggleSound");
const menuSoundButton = document.getElementById("menuSoundButton");
const soundLabel = document.getElementById("soundLabel");
const controlsHint = document.getElementById("controlsHint");
const frictionButton = document.getElementById("frictionButton");
const frictionLabel = document.getElementById("frictionLabel");
const timerEl = document.getElementById("timer");
const timerCard = document.getElementById("timerCard");
const pauseButton = document.getElementById("pauseButton");
const pauseIcon = document.getElementById("pauseIcon");
const tutorialCard = document.getElementById("tutorialCard");
const tutorialStep = document.getElementById("tutorialStep");
const tutorialTitle = document.getElementById("tutorialTitle");
const tutorialText = document.getElementById("tutorialText");
const nextTutorial = document.getElementById("nextTutorial");
const skipTutorial = document.getElementById("skipTutorial");
const gameShell = document.querySelector(".game-shell");
const levelComplete = document.getElementById("levelComplete");
const completeTime = document.getElementById("completeTime");
const completeScore = document.getElementById("completeScore");
const completeTitle = document.getElementById("completeTitle");
const completeEyebrow = document.getElementById("completeEyebrow");
const playAgainButton = document.getElementById("playAgainButton");
const nextLevelButton = document.getElementById("nextLevelButton");
const laneProgress = document.getElementById("laneProgress");
const laneAButton = document.getElementById("laneAButton");
const laneBButton = document.getElementById("laneBButton");
const laneASum = document.getElementById("laneASum");
const laneBSum = document.getElementById("laneBSum");
const pausePanel = document.getElementById("pausePanel");
const resumeButton = document.getElementById("resumeButton");
const pauseRestartButton = document.getElementById("pauseRestartButton");
const pauseMenuButton = document.getElementById("pauseMenuButton");
const gameOverPanel = document.getElementById("gameOverPanel");
const gameOverRestartButton = document.getElementById("gameOverRestartButton");
const gameOverMenuButton = document.getElementById("gameOverMenuButton");
const currentLevel = document.getElementById("currentLevel");
const columnSummary = document.getElementById("columnSummary");
const columnSummaryRows = document.getElementById("columnSummaryRows");

const beadColors = ["#e6c96f", "#d77d57", "#75b3a7", "#9caed1", "#d7a7a0"];

let width = 0;
let height = 0;
let dpr = 1;
let score = 0;
let won = false;
let soundOn = true;
let GOAL = 24;
let selectedLevelName = "North Passage";
let gameStarted = false;
let columnTargets = [4, 0, 10, 10, 0];
let laneTargets = [
  [3, 4, 5],
  [1, 6, 5]
];
let messageTimer = 0;
let lastTime = 0;
let snow = [];
let beads = [];
let ripples = [];
let pointerX = 0.5;
let pointerY = 0.5;
let sceneTime = 0;
let draggingBead = null;
let dragOffsetX = 0;
let selectedRail = 0;
let selectedSlot = 0;
let selectedLane = 0;
let tutorialStepIndex = 0;
let tutorialActive = false;
let frictionMode = "high";
let frictionVisual = 0;
let frictionTarget = 0;
let remainingTime = 90;
let timerRunning = false;
let gamePaused = false;
let gameOver = false;
let icebergPhase = 0;

const railValues = [1, 2, 5, 10, 20];
const railBeadCounts = [4, 4, 3, 2, 1];

function resize() {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const count = Math.max(35, Math.round((width * height) / 28000));
  snow = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: 0.5 + Math.random() * 1.8,
    speed: 5 + Math.random() * 18
  }));
}

function px(x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

function drawSky() {
  const horizon = height * 0.54;
  const gradient = ctx.createLinearGradient(0, 0, 0, horizon);
  gradient.addColorStop(0, "#081a2a");
  gradient.addColorStop(0.62, "#31566a");
  gradient.addColorStop(1, "#91aaa9");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, horizon);

  ctx.globalAlpha = 0.13;
  ctx.fillStyle = "#d7e5dc";
  for (let i = 0; i < 5; i++) {
    const y = 25 + i * 36;
    ctx.fillRect(0, y, width, 2);
  }
  ctx.globalAlpha = 1;
}

function drawMountain(x, base, peak, color, shadow) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x - 180, base);
  ctx.lineTo(x - 55, peak + 42);
  ctx.lineTo(x + 12, peak);
  ctx.lineTo(x + 70, peak + 70);
  ctx.lineTo(x + 190, base);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = shadow;
  ctx.beginPath();
  ctx.moveTo(x + 12, peak);
  ctx.lineTo(x + 70, peak + 70);
  ctx.lineTo(x + 190, base);
  ctx.lineTo(x + 80, base);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#dbe6dd";
  ctx.beginPath();
  ctx.moveTo(x - 55, peak + 42);
  ctx.lineTo(x + 12, peak);
  ctx.lineTo(x + 42, peak + 32);
  ctx.lineTo(x + 18, peak + 25);
  ctx.lineTo(x - 5, peak + 48);
  ctx.closePath();
  ctx.fill();
}

function drawIceWater(horizon, time) {
  const ice = ctx.createLinearGradient(0, horizon, 0, height);
  ice.addColorStop(0, "#94b6b9");
  ice.addColorStop(0.35, "#557f8d");
  ice.addColorStop(1, "#173c50");
  ctx.fillStyle = ice;
  ctx.fillRect(0, horizon, width, height - horizon);

  ctx.save();
  ctx.beginPath();
  ctx.rect(0, horizon, width, height - horizon);
  ctx.clip();

  ctx.globalAlpha = 0.34;
  ctx.fillStyle = "#dcebe5";
  for (let i = 0; i < 24; i++) {
    const drift = ((time * (3 + (i % 3))) % (width + 180)) - 180;
    const y = horizon + 18 + i * ((height - horizon) / 24) + (i % 3) * 7;
    const x = (i * 137 + drift) % (width + 180) - 90;
    ctx.fillRect(x, y, 30 + (i % 5) * 16, i % 4 === 0 ? 3 : 2);
  }
  ctx.globalAlpha = 0.16;
  ctx.strokeStyle = "#eaf7ef";
  ctx.lineWidth = 1;
  for (let i = 0; i < 9; i++) {
    const y = horizon + 35 + i * 42;
    ctx.beginPath();
    for (let x = -40; x < width + 40; x += 24) {
      const yy = y + Math.sin(x * 0.012 + i + time * 0.0004) * 3;
      if (x === -40) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  ctx.restore();

  ctx.globalAlpha = 0.12;
  ctx.fillStyle = "#dceee8";
  for (let i = 0; i < 16; i++) {
    const x = (i * 173 + 55) % width;
    const y = horizon + 50 + (i * 47) % Math.max(60, height - horizon - 80);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 26, y + 3);
    ctx.lineTo(x + 18, y + 9);
    ctx.lineTo(x - 9, y + 6);
    ctx.closePath();
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawIcyPlatforms(time) {
  const baseY = height * 0.69;
  const parallax = (pointerX - 0.5) * 18;

  ctx.save();
  ctx.translate(parallax * 0.45, 0);
  const platforms = [
    { x: -width * 0.03, w: width * 0.19, y: baseY + 22, h: 58 },
    { x: width * 0.13, w: width * 0.12, y: baseY + 62, h: 34 },
    { x: width * 0.76, w: width * 0.15, y: baseY + 18, h: 54 },
    { x: width * 0.91, w: width * 0.14, y: baseY + 70, h: 38 }
  ];

  platforms.forEach((platform, index) => {
    ctx.fillStyle = index % 2 ? "#87aaa9" : "#aec5bd";
    ctx.beginPath();
    ctx.moveTo(platform.x, platform.y);
    ctx.lineTo(platform.x + platform.w * 0.16, platform.y - 14);
    ctx.lineTo(platform.x + platform.w * 0.82, platform.y - 10);
    ctx.lineTo(platform.x + platform.w, platform.y + 8);
    ctx.lineTo(platform.x + platform.w * 0.92, platform.y + platform.h);
    ctx.lineTo(platform.x + platform.w * 0.12, platform.y + platform.h);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "rgba(224, 241, 232, 0.58)";
    ctx.beginPath();
    ctx.moveTo(platform.x + platform.w * 0.16, platform.y - 14);
    ctx.lineTo(platform.x + platform.w * 0.82, platform.y - 10);
    ctx.lineTo(platform.x + platform.w * 0.68, platform.y - 2);
    ctx.lineTo(platform.x + platform.w * 0.24, platform.y);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#6f9598";
    ctx.fillRect(
      platform.x + platform.w * 0.18,
      platform.y + platform.h * 0.45,
      platform.w * 0.52,
      3
    );
  });
  ctx.restore();

  ctx.save();
  ctx.translate(parallax * 0.7, 0);
  const pulse = 0.5 + Math.sin(time * 0.001) * 0.5;
  ctx.fillStyle = `rgba(214, 239, 231, ${0.32 + pulse * 0.12})`;
  for (let i = 0; i < 5; i++) {
    const x = (i * 261 + 120) % width;
    ctx.fillRect(x, baseY + 102 + (i % 2) * 28, 18 + i * 4, 3);
  }
  ctx.restore();
}

function drawWoodenStations() {
  const stationY = height * 0.69;
  const parallax = (pointerX - 0.5) * 10;

  ctx.save();
  ctx.translate(parallax, 0);
  const stations = [
    { x: width * 0.08, scale: 0.8 },
    { x: width * 0.90, scale: 0.72 }
  ];
  stations.forEach((station) => {
    const s = station.scale;
    ctx.fillStyle = "rgba(18, 49, 58, 0.42)";
    ctx.fillRect(station.x - 28 * s, stationY + 56 * s, 72 * s, 8 * s);
    ctx.fillStyle = "#5d4935";
    ctx.fillRect(station.x - 34 * s, stationY + 5 * s, 68 * s, 7 * s);
    ctx.fillRect(station.x - 26 * s, stationY + 12 * s, 52 * s, 42 * s);
    ctx.fillStyle = "#8a704c";
    ctx.fillRect(station.x - 20 * s, stationY + 18 * s, 40 * s, 28 * s);
    ctx.fillStyle = "#3e5f61";
    ctx.fillRect(station.x - 15 * s, stationY + 24 * s, 30 * s, 4 * s);
    ctx.fillRect(station.x - 15 * s, stationY + 34 * s, 30 * s, 4 * s);
  });
  ctx.restore();
}

function drawFjord() {
  const horizon = height * 0.54;
  drawSky();
  const farShift = (pointerX - 0.5) * 8;
  ctx.save();
  ctx.translate(farShift, (pointerY - 0.5) * 3);
  drawMountain(width * 0.08, horizon, height * 0.14, "#274858", "#1b3b4a");
  drawMountain(width * 0.30, horizon, height * 0.20, "#315967", "#244753");
  drawMountain(width * 0.66, horizon, height * 0.12, "#2c5363", "#1f4553");
  drawMountain(width * 0.92, horizon, height * 0.20, "#355b67", "#294c57");
  ctx.restore();

  drawIceWater(horizon, sceneTime);

  const shoreY = height * 0.63;
  const nearShift = (pointerX - 0.5) * 26;
  ctx.save();
  ctx.translate(nearShift * 0.7, (pointerY - 0.5) * 2);
  ctx.fillStyle = "#163746";
  ctx.beginPath();
  ctx.moveTo(0, shoreY);
  ctx.lineTo(width * 0.07, shoreY - 28);
  ctx.lineTo(width * 0.18, shoreY - 12);
  ctx.lineTo(width * 0.28, shoreY - 38);
  ctx.lineTo(width * 0.39, shoreY - 18);
  ctx.lineTo(width * 0.49, shoreY - 44);
  ctx.lineTo(width * 0.62, shoreY - 20);
  ctx.lineTo(width * 0.74, shoreY - 38);
  ctx.lineTo(width * 0.86, shoreY - 16);
  ctx.lineTo(width, shoreY - 34);
  ctx.lineTo(width, height);
  ctx.lineTo(0, height);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#aabfb4";
  ctx.beginPath();
  ctx.moveTo(0, shoreY - 3);
  ctx.lineTo(width * 0.07, shoreY - 31);
  ctx.lineTo(width * 0.18, shoreY - 15);
  ctx.lineTo(width * 0.28, shoreY - 41);
  ctx.lineTo(width * 0.39, shoreY - 21);
  ctx.lineTo(width * 0.49, shoreY - 47);
  ctx.lineTo(width * 0.62, shoreY - 23);
  ctx.lineTo(width * 0.74, shoreY - 41);
  ctx.lineTo(width * 0.86, shoreY - 19);
  ctx.lineTo(width, shoreY - 37);
  ctx.lineTo(width, shoreY - 28);
  ctx.lineTo(width * 0.86, shoreY - 8);
  ctx.lineTo(width * 0.74, shoreY - 29);
  ctx.lineTo(width * 0.62, shoreY - 12);
  ctx.lineTo(width * 0.49, shoreY - 35);
  ctx.lineTo(width * 0.39, shoreY - 10);
  ctx.lineTo(width * 0.28, shoreY - 31);
  ctx.lineTo(width * 0.18, shoreY - 5);
  ctx.lineTo(width * 0.07, shoreY - 21);
  ctx.lineTo(0, shoreY + 8);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  drawIcyPlatforms(sceneTime);
  drawWoodenStations();
  drawPines();
}

function drawPines() {
  const baseY = height * 0.68;
  const pineCount = Math.max(5, Math.floor(width / 170));
  ctx.save();
  ctx.translate((pointerX - 0.5) * 14, 0);
  for (let i = 0; i < pineCount; i++) {
    const x = 20 + i * (width / pineCount) + (i % 2) * 28;
    const s = 0.75 + (i % 3) * 0.18;
    const h = 82 * s;
    ctx.fillStyle = "#102f3b";
    px(x - 3, baseY - h * 0.18, 6, h * 0.22, "#102f3b");
    ctx.fillStyle = "#153f48";
    for (let j = 0; j < 4; j++) {
      const yy = baseY - h + j * h * 0.23;
      const hw = h * (0.24 - j * 0.025);
      ctx.beginPath();
      ctx.moveTo(x, yy);
      ctx.lineTo(x - hw, yy + h * 0.32);
      ctx.lineTo(x + hw, yy + h * 0.32);
      ctx.closePath();
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawAbacus() {
  const boxW = Math.max(300, Math.min(620, width * 0.68));
  const boxH = Math.max(180, Math.min(300, height * 0.36));
  const cx = width * 0.5;
  const cy = height * (height < 600 ? 0.71 : 0.73);
  const left = cx - boxW / 2;
  const top = cy - boxH / 2;

  ctx.save();
  ctx.shadowColor = "rgba(5, 27, 35, 0.34)";
  ctx.shadowBlur = 14;
  ctx.shadowOffsetY = 10;
  ctx.fillStyle = "#5d4934";
  ctx.fillRect(left - 42, top + boxH - 5, boxW + 84, 70);
  ctx.fillStyle = "#80684a";
  ctx.fillRect(left - 42, top + boxH - 9, boxW + 84, 12);
  ctx.fillStyle = "#9b8059";
  ctx.fillRect(left - 34, top + boxH + 7, boxW + 68, 5);
  ctx.fillStyle = "#493a2d";
  for (let i = 0; i < 12; i++) {
    const x = left - 32 + i * ((boxW + 64) / 11);
    ctx.fillRect(x, top + boxH + 15, 3, 42);
  }
  ctx.restore();

  ctx.save();
  ctx.shadowColor = "rgba(3, 20, 31, 0.38)";
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 12;
  px(left - 8, top - 8, boxW + 16, boxH + 16, "#9bb8ad");
  ctx.restore();

  px(left, top, boxW, boxH, "#3e6d70");
  px(left + 10, top + 10, boxW - 20, boxH - 20, "#d5d0b2");
  px(left + 18, top + 18, boxW - 36, boxH - 36, "#b4b89f");

  px(left - 14, top - 14, 28, boxH + 28, "#183f4d");
  px(left + boxW - 14, top - 14, 28, boxH + 28, "#183f4d");
  px(left - 14, top - 14, boxW + 28, 28, "#1d4b57");
  px(left - 14, top + boxH - 14, boxW + 28, 28, "#1d4b57");

  const beadSize = Math.max(15, Math.min(26, boxW / 24));
  const railGap = (boxH - 70) / (railValues.length - 1);
  if (GOAL === 24) {
    const laneValues = [1, 2, 5];
    const laneRailGap = (boxH / 2 - 38) / 2;
    laneTargets.forEach((targets, laneIndex) => {
      const laneTop = top + laneIndex * boxH / 2;
      px(left + 18, laneTop + 12, boxW - 36, 2, laneIndex === 0 ? "#89aaa7" : "#6f9998");
      ctx.fillStyle = "#d7e9e3";
      ctx.font = `900 ${Math.max(8, beadSize * 0.42)}px "Courier New"`;
      ctx.textAlign = "left";
      ctx.fillText(laneIndex === 0 ? "LANE A" : "LANE B", left + 62, laneTop + 24);
      ctx.textAlign = "center";

      laneValues.forEach((value, railIndex) => {
        const y = top + 32 + laneIndex * boxH / 2 + railIndex * laneRailGap;
        px(left + 58, y - 4, boxW - 86, 8, "#6a8178");
        px(left + 58, y - 2, boxW - 86, 2, "#edf0d2");

        const columnSum = getRailSum(railIndex, laneIndex);
        const target = targets[railIndex];
        const balanced = columnSum === target;
        const statusWidth = 48;
        const statusX = left + 8;
        ctx.fillStyle = balanced ? "#75c5a1" : "#cf7d78";
        ctx.fillRect(statusX, y - 18, statusWidth, 36);
        ctx.strokeStyle = balanced ? "#b8e8cf" : "#e8aaa2";
        ctx.lineWidth = 2;
        ctx.strokeRect(statusX, y - 18, statusWidth, 36);
        ctx.fillStyle = "#102f3b";
        ctx.font = `900 ${Math.max(8, beadSize * 0.42)}px "Courier New"`;
        ctx.fillText(String(value).padStart(2, "0"), statusX + statusWidth / 2, y - 5);
        ctx.font = `900 ${Math.max(7, beadSize * 0.36)}px "Courier New"`;
        ctx.fillText(`${columnSum}/${target}`, statusX + statusWidth / 2, y + 10);
      });
    });
    drawMovingIcebergs();
  } else {
  railValues.forEach((value, railIndex) => {
    const y = top + 35 + railIndex * railGap;
    if (gameStarted && !won && railIndex === selectedRail) {
      ctx.strokeStyle = "rgba(218, 246, 237, 0.72)";
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      ctx.strokeRect(left + 54, y - 22, boxW - 80, 44);
      ctx.setLineDash([]);
    }
    px(left + 58, y - 4, boxW - 86, 8, "#6a8178");
    px(left + 58, y - 2, boxW - 86, 2, "#edf0d2");

    const columnSum = getRailSum(railIndex);
    const target = columnTargets[railIndex];
    const balanced = columnSum === target;
    const statusWidth = 48;
    const statusX = left + 8;
    ctx.fillStyle = balanced ? "#75c5a1" : "#cf7d78";
    ctx.fillRect(statusX, y - 18, statusWidth, 36);
    ctx.strokeStyle = balanced ? "#b8e8cf" : "#e8aaa2";
    ctx.lineWidth = 2;
    ctx.strokeRect(statusX, y - 18, statusWidth, 36);
    ctx.fillStyle = "#102f3b";
    ctx.font = `900 ${Math.max(8, beadSize * 0.42)}px "Courier New"`;
    ctx.textAlign = "center";
    ctx.fillText(String(value).padStart(2, "0"), statusX + statusWidth / 2, y - 5);
    ctx.font = `900 ${Math.max(7, beadSize * 0.36)}px "Courier New"`;
    ctx.fillText(`${columnSum}/${target}`, statusX + statusWidth / 2, y + 10);

    ctx.textAlign = "center";
  });
  }

  beads.forEach((bead) => drawBead(bead.x, bead.y, bead.r, bead.color, bead.active));
  drawFrictionEffects(left, top, boxW, boxH);
  return { left, top, right: left + boxW, bottom: top + boxH, cx, cy, boxW, boxH, beadSize };
}

function drawFrictionEffects(left, top, boxW, boxH) {
  ctx.save();
  ctx.globalCompositeOperation = "screen";

  if (frictionVisual > 0.02) {
    ctx.strokeStyle = `rgba(122, 212, 238, ${0.18 + frictionVisual * 0.38})`;
    ctx.lineWidth = 1.5;
    for (let rail = 0; rail < railValues.length; rail++) {
      const y = top + 35 + rail * ((boxH - 70) / (railValues.length - 1));
      ctx.beginPath();
      ctx.moveTo(left + 58, y);
      ctx.lineTo(left + boxW - 28, y);
      ctx.stroke();

      ctx.fillStyle = `rgba(176, 232, 248, ${0.12 * frictionVisual})`;
      for (let streak = 0; streak < 3; streak++) {
        const x = left + 70 + ((sceneTime * (0.018 + rail * 0.002) + streak * 83) % (boxW - 110));
        ctx.fillRect(x, y - 1, 18 + streak * 8, 2);
      }
    }
  }

  const frost = 1 - frictionVisual;
  if (frost > 0.02) {
    ctx.globalCompositeOperation = "source-over";
    ctx.strokeStyle = `rgba(214, 239, 231, ${0.18 * frost})`;
    ctx.fillStyle = `rgba(232, 246, 239, ${0.28 * frost})`;
    ctx.lineWidth = 1;
    for (let rail = 0; rail < railValues.length; rail++) {
      const y = top + 35 + rail * ((boxH - 70) / (railValues.length - 1));
      for (let crystal = 0; crystal < 4; crystal++) {
        const x = left + 78 + crystal * ((boxW - 126) / 3);
        ctx.beginPath();
        ctx.moveTo(x - 5, y - 5);
        ctx.lineTo(x, y);
        ctx.lineTo(x - 2, y + 7);
        ctx.moveTo(x, y);
        ctx.lineTo(x + 8, y - 3);
        ctx.stroke();
        ctx.fillRect(x - 7 - (crystal % 2) * 3, y - 8, 3, 3);
      }
    }
  }
  ctx.restore();
}

function drawBead(x, y, r, color, active) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "rgba(12, 42, 50, 0.32)";
  ctx.beginPath();
  ctx.ellipse(4, r * 0.62, r * 0.65, r * 0.22, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(-r * 0.58, -r * 0.72);
  ctx.lineTo(r * 0.58, -r * 0.72);
  ctx.lineTo(r * 0.82, -r * 0.42);
  ctx.lineTo(r * 0.82, r * 0.42);
  ctx.lineTo(r * 0.58, r * 0.72);
  ctx.lineTo(-r * 0.58, r * 0.72);
  ctx.lineTo(-r * 0.82, r * 0.42);
  ctx.lineTo(-r * 0.82, -r * 0.42);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = active ? "rgba(255, 255, 218, 0.55)" : "rgba(255,255,255,0.18)";
  ctx.fillRect(-r * 0.42, -r * 0.48, r * 0.5, r * 0.16);
  ctx.restore();
}

function getAbacusGeometry() {
  const boxW = Math.max(300, Math.min(620, width * 0.68));
  const boxH = Math.max(180, Math.min(300, height * 0.36));
  const left = width * 0.5 - boxW / 2;
  const top = height * (height < 600 ? 0.71 : 0.73) - boxH / 2;
  const beadSize = Math.max(15, Math.min(26, boxW / 24));
  const railGap = (boxH - 70) / (railValues.length - 1);
  const railLeft = left + 58;
  const railRight = left + boxW - 28;
  return { boxW, boxH, left, top, beadSize, railGap, railLeft, railRight };
}

function setColumnTargets() {
  if (GOAL === 8) {
    columnTargets = [4, 4, 0, 0, 0];
  } else if (GOAL === 24) {
    columnTargets = [4, 0, 10, 10, 0];
    laneTargets = [
      [3, 4, 5],
      [1, 6, 5]
    ];
  } else {
    columnTargets = [0, 0, 0, 20, 20];
  }
}

function getLevelTimeLimit() {
  if (GOAL === 8) return 90;
  if (GOAL === 24) return 120;
  return 150;
}

function formatTime(seconds) {
  const safeSeconds = Math.max(0, Math.ceil(seconds));
  const minutes = Math.floor(safeSeconds / 60);
  const remainder = safeSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
}

function showLevelComplete() {
  won = true;
  timerRunning = false;
  draggingBead = null;
  gamePaused = false;
  tutorialCard.hidden = true;
  controlsHint.hidden = true;
  pauseButton.hidden = true;
  columnSummary.hidden = true;
  restartButton.hidden = true;

  const elapsed = getLevelTimeLimit() - Math.max(0, remainingTime);
  completeEyebrow.textContent = GOAL === 24 ? "DUAL-LANE VICTORY" : "VOYAGE COMPLETE";
  completeTitle.textContent = GOAL === 24
    ? "VICTORY"
    : `LEVEL ${GOAL === 8 ? "1" : "3"} COMPLETE`;
  completeTime.textContent = formatTime(elapsed);
  completeScore.textContent = String(score).padStart(3, "0");
  nextLevelButton.textContent = GOAL === 40 ? "MENU" : "NEXT LEVEL";
  if (GOAL === 24) {
    document.querySelector(".complete-subtitle").textContent = "Dual lanes balanced";
  } else if (GOAL === 8) {
    document.querySelector(".complete-subtitle").textContent = "All columns balanced";
  }
  levelComplete.hidden = false;
  playSound("complete");
}

function updateTimerDisplay() {
  timerEl.textContent = formatTime(remainingTime);
  timerCard.classList.toggle("danger", remainingTime <= 15 && remainingTime > 0);
}

function updateTutorialCard(step) {
  if (GOAL !== 8) {
    tutorialCard.hidden = true;
    tutorialActive = false;
    return;
  }

  tutorialStepIndex = step;
  tutorialActive = true;
  tutorialCard.hidden = false;
  const steps = [
    ["Move a bead", "Drag a bead left or right along its rail. Clicking also moves it. Try moving one bead now."],
    ["Read column values", "Each bead on this rail has a value. The 1-column adds 1 per bead and the 2-column adds 2 per bead."],
    ["Balance the target sums", "Move beads until every green column shows its target. The goal is 8: make 4/4 in the 1-column and 4/4 in the 2-column."]
  ];
  tutorialStep.textContent = `STEP ${step + 1} OF 3`;
  tutorialTitle.textContent = steps[step][0];
  tutorialText.textContent = steps[step][1];
  nextTutorial.textContent = step === 2 ? "START" : "NEXT";

  tutorialCard.querySelectorAll(".tutorial-dots i").forEach((dot, index) => {
    dot.classList.toggle("active", index <= step);
  });
}

function advanceTutorial() {
  if (!tutorialActive || GOAL !== 8) return;
}

function getRailSum(railIndex, laneIndex) {
  return beads.reduce((total, bead) => {
    if (typeof laneIndex === "number" && bead.lane !== laneIndex) return total;
    if (bead.rail !== railIndex) return total;
    if (bead === draggingBead && typeof draggingBead.previewActive === "boolean") {
      return total + (draggingBead.previewActive ? bead.value : 0);
    }
    return total + (bead.active ? bead.value : 0);
  }, 0);
}

function getBeadTarget(bead) {
  const geometry = getAbacusGeometry();
  const railIndex = bead.rail;
  if (GOAL === 24) {
    const lane = bead.lane || 0;
    const laneRailGap = (geometry.boxH / 2 - 38) / 2;
    const y = geometry.top + 32 + lane * geometry.boxH / 2 + railIndex * laneRailGap;
    const spacing = geometry.beadSize * 1.35;
    const x = bead.active
      ? geometry.railRight - 32 - bead.slot * spacing
      : geometry.railLeft + 32 + bead.slot * spacing;
    return { x, y };
  }
  const y = geometry.top + 35 + railIndex * geometry.railGap;
  const spacing = geometry.beadSize * 1.35;
  const x = bead.active
    ? geometry.railRight - 32 - bead.slot * spacing
    : geometry.railLeft + 32 + bead.slot * spacing;
  return { x, y };
}

function getSlotPosition(bead, side, slot) {
  const geometry = getAbacusGeometry();
  const spacing = geometry.beadSize * 1.35;
  if (GOAL === 24) {
    const lane = bead.lane || 0;
    const laneRailGap = (geometry.boxH / 2 - 38) / 2;
    const y = geometry.top + 32 + lane * geometry.boxH / 2 + bead.rail * laneRailGap;
    const x = side
      ? geometry.railRight - 32 - slot * spacing
      : geometry.railLeft + 32 + slot * spacing;
    return { x, y };
  }

  function getMovingIcebergs() {
    if (GOAL !== 24) return [];
    const geometry = getAbacusGeometry();
    const cycle = (sceneTime * 0.00018) % 1;
    return [
      {
        lane: 0,
        x: geometry.railLeft + (geometry.railRight - geometry.railLeft) * (0.24 + cycle * 0.52),
        y: geometry.top + 32 + geometry.boxH * 0.25,
        radius: 16
      },
      {
        lane: 1,
        x: geometry.railRight - (geometry.railRight - geometry.railLeft) * (0.24 + cycle * 0.52),
        y: geometry.top + 32 + geometry.boxH * 0.75,
        radius: 16
      }
    ];
  }

  function isRouteBlocked(bead, side, x, y) {
    if (GOAL !== 24) return false;
    const lane = typeof bead.lane === "number" ? bead.lane : 0;
    return getMovingIcebergs().some((iceberg) =>
      iceberg.lane === lane &&
      Math.hypot(iceberg.x - x, iceberg.y - y) < iceberg.radius + bead.r * 0.45
    );
  }

  function drawMovingIcebergs() {
    getMovingIcebergs().forEach((iceberg) => {
      ctx.save();
      ctx.translate(iceberg.x, iceberg.y);
      ctx.fillStyle = "rgba(181, 220, 224, 0.82)";
      ctx.beginPath();
      ctx.moveTo(-20, 8);
      ctx.lineTo(-14, -12);
      ctx.lineTo(-4, -20);
      ctx.lineTo(12, -11);
      ctx.lineTo(21, 7);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#edf8f3";
      ctx.beginPath();
      ctx.moveTo(-4, -20);
      ctx.lineTo(5, -9);
      ctx.lineTo(12, -11);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(213, 239, 235, 0.48)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, iceberg.radius + 5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    });
  }
  const y = geometry.top + 35 + bead.rail * geometry.railGap;
  const x = side
    ? geometry.railRight - 32 - slot * spacing
    : geometry.railLeft + 32 + slot * spacing;
  return { x, y };
}

function getMovingIcebergs() {
  if (GOAL !== 24) return [];
  const geometry = getAbacusGeometry();
  const cycle = (sceneTime * 0.00018) % 1;
  return [
    {
      lane: 0,
      x: geometry.railLeft + (geometry.railRight - geometry.railLeft) * (0.24 + cycle * 0.52),
      y: geometry.top + 32 + geometry.boxH * 0.25,
      radius: 16
    },
    {
      lane: 1,
      x: geometry.railRight - (geometry.railRight - geometry.railLeft) * (0.24 + cycle * 0.52),
      y: geometry.top + 32 + geometry.boxH * 0.75,
      radius: 16
    }
  ];
}

function isRouteBlocked(bead, side, x, y) {
  if (GOAL !== 24) return false;
  const lane = typeof bead.lane === "number" ? bead.lane : 0;
  return getMovingIcebergs().some((iceberg) =>
    iceberg.lane === lane &&
    Math.hypot(iceberg.x - x, iceberg.y - y) < iceberg.radius + bead.r * 0.45
  );
}

function drawMovingIcebergs() {
  getMovingIcebergs().forEach((iceberg) => {
    ctx.save();
    ctx.translate(iceberg.x, iceberg.y);
    ctx.fillStyle = "rgba(181, 220, 224, 0.82)";
    ctx.beginPath();
    ctx.moveTo(-20, 8);
    ctx.lineTo(-14, -12);
    ctx.lineTo(-4, -20);
    ctx.lineTo(12, -11);
    ctx.lineTo(21, 7);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#edf8f3";
    ctx.beginPath();
    ctx.moveTo(-4, -20);
    ctx.lineTo(5, -9);
    ctx.lineTo(12, -11);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(213, 239, 235, 0.48)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, iceberg.radius + 5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  });
}

function isSlotOccupied(bead, side, slot) {
  return beads.some((other) =>
    other !== bead &&
    (typeof bead.lane !== "number" || other.lane === bead.lane) &&
    other.rail === bead.rail &&
    other.active === side &&
    other.slot === slot
  );
}

function isSlotBlocked(bead, side, slot) {
  if (GOAL !== 24) return false;
  const position = getSlotPosition(bead, side, slot);
  return isRouteBlocked(bead, side, position.x, position.y);
}

function findNearestFreeSlot(bead, side, x) {
  const count = GOAL === 24
    ? (bead.rail === 0 ? 3 : bead.rail === 1 ? 3 : 1)
    : railBeadCounts[bead.rail];
  let nearestSlot = 0;
  let nearestDistance = Infinity;

  for (let slot = 0; slot < count; slot++) {
    if (isSlotOccupied(bead, side, slot)) continue;
    if (isSlotBlocked(bead, side, slot)) continue;
    const position = getSlotPosition(bead, side, slot);
    const distance = Math.abs(position.x - x);
    if (distance < nearestDistance) {
      nearestDistance = distance;
      nearestSlot = slot;
    }
  }

  if (nearestDistance === Infinity) return bead.slot;
  return nearestSlot;
}

function updateScore() {
  score = beads.reduce((total, bead) => total + (bead.active ? bead.value : 0), 0);
  scoreEl.textContent = String(score).padStart(3, "0");
  updateLaneProgress();
  updateColumnSummary();
  return score;
}

function getLaneSum(laneIndex) {
  return beads.reduce((total, bead) =>
    total + (
      bead.lane === laneIndex && bead.active
        ? bead.value
        : 0
    ), 0);
}

function isLaneBalanced(laneIndex) {
  return laneTargets[laneIndex].every((target, railIndex) =>
    getRailSum(railIndex, laneIndex) === target
  );
}

function updateLaneProgress() {
  if (GOAL !== 24) {
    laneProgress.hidden = true;
    return;
  }

  laneProgress.hidden = false;
  const laneAScore = getLaneSum(0);
  const laneBScore = getLaneSum(1);
  laneASum.textContent = `${laneAScore} / 12`;
  laneBSum.textContent = `${laneBScore} / 12`;
  laneAButton.classList.toggle("active", selectedLane === 0);
  laneBButton.classList.toggle("active", selectedLane === 1);
  laneAButton.classList.toggle("correct", isLaneBalanced(0));
  laneBButton.classList.toggle("correct", isLaneBalanced(1));
}

function updateColumnSummary() {
  if (!gameStarted) {
    columnSummary.hidden = true;
    return;
  }

  columnSummary.hidden = false;
  columnSummaryRows.innerHTML = "";

  if (GOAL === 24) {
    laneTargets.forEach((targets, laneIndex) => {
      targets.forEach((target, railIndex) => {
        const current = getRailSum(railIndex, laneIndex);
        const value = [1, 2, 5][railIndex];
        const row = document.createElement("div");
        row.className = `column-summary-row ${current === target ? "correct" : "incorrect"}`;
        row.innerHTML = `<span>L${laneIndex + 1} · ${value}</span><strong>${current}/${target}</strong>`;
        columnSummaryRows.appendChild(row);
      });
    });
  } else {
    railValues.forEach((value, railIndex) => {
      const current = getRailSum(railIndex);
      const target = columnTargets[railIndex];
      const row = document.createElement("div");
      row.className = `column-summary-row ${current === target ? "correct" : "incorrect"}`;
      row.innerHTML = `<span>COL ${railIndex + 1} · ${value}</span><strong>${current}/${target}</strong>`;
      columnSummaryRows.appendChild(row);
    });
  }
}

function switchLane(laneIndex) {
  if (GOAL !== 24) return;
  selectedLane = laneIndex;
  selectedSlot = Math.min(selectedSlot, 2);
  updateLaneProgress();
  updateColumnSummary();
  playSound("lane");
  showMessage(laneIndex === 0 ? "LANE A SELECTED" : "LANE B SELECTED", 900);
}

function isPuzzleBalanced() {
  if (GOAL === 24) {
    return laneTargets.every((targets, laneIndex) =>
      targets.every((target, railIndex) =>
        getRailSum(railIndex, laneIndex) === target
      )
    );
  }
  return railValues.every((_, railIndex) =>
    getRailSum(railIndex) === columnTargets[railIndex]
  );
}

function initializeAbacusBeads() {
  beads = [];
  selectedRail = 0;
  selectedSlot = 0;
  selectedLane = 0;
  if (GOAL === 24) {
    const laneValues = [1, 2, 5];
    const laneCounts = [3, 3, 1];
    laneValues.forEach((value, railIndex) => {
      for (let lane = 0; lane < 2; lane++) {
        for (let slot = 0; slot < laneCounts[railIndex]; slot++) {
          const bead = {
            lane,
            rail: railIndex,
            slot,
            value,
            active: false,
            r: getAbacusGeometry().beadSize,
            x: 0,
            y: 0,
            vx: 0,
            vy: 0,
            color: beadColors[(railIndex + lane * 2) % beadColors.length]
          };
          const target = getBeadTarget(bead);
          bead.x = target.x;
          bead.y = target.y;
          beads.push(bead);
        }
      }
    });
    return;
  }
  railValues.forEach((value, railIndex) => {
    const count = railBeadCounts[railIndex];
    for (let slot = 0; slot < count; slot++) {
      const bead = {
        rail: railIndex,
        slot,
        value,
        active: false,
        r: 0,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        color: beadColors[railIndex % beadColors.length]
      };
      const target = getBeadTarget(bead);
      bead.r = getAbacusGeometry().beadSize;
      bead.x = target.x;
      bead.y = target.y;
      beads.push(bead);
    }
  });
}

function drawSnow(dt) {
  ctx.fillStyle = "#edf5e8";
  for (const flake of snow) {
    const drift = gamePaused ? 0 : 1;
    flake.y += flake.speed * dt * drift;
    flake.x += Math.sin(flake.y * 0.012) * 5 * dt * drift;
    if (flake.y > height + 4) {
      flake.y = -4;
      flake.x = Math.random() * width;
    }
    if (flake.x < 0) flake.x = width;
    if (flake.x > width) flake.x = 0;
    ctx.fillRect(Math.round(flake.x), Math.round(flake.y), flake.r, flake.r);
  }
}

function drawRipples(dt) {
  for (let i = ripples.length - 1; i >= 0; i--) {
    const ripple = ripples[i];
    ripple.age += dt;
    ctx.strokeStyle = `rgba(220, 239, 225, ${Math.max(0, 1 - ripple.age * 1.8)})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(ripple.x, ripple.y, ripple.age * 38, ripple.age * 10, 0, 0, Math.PI * 2);
    ctx.stroke();
    if (ripple.age > 0.55) ripples.splice(i, 1);
  }
}

function updateBeadPositions() {
  for (const bead of beads) {
    if (draggingBead !== bead) {
      const target = getBeadTarget(bead);
      if (frictionMode === "high") {
        bead.x += (target.x - bead.x) * 0.34;
        bead.y += (target.y - bead.y) * 0.34;
        bead.vx *= 0.62;
        bead.vy *= 0.62;
        if (Math.abs(target.x - bead.x) < 0.5) bead.x = target.x;
        if (Math.abs(target.y - bead.y) < 0.5) bead.y = target.y;
      } else {
        bead.vx += (target.x - bead.x) * 0.035;
        bead.vy += (target.y - bead.y) * 0.035;
        bead.vx *= 0.92;
        bead.vy *= 0.92;
        bead.x += bead.vx;
        bead.y += bead.vy;

        const geometry = getAbacusGeometry();
        bead.x = Math.max(
          geometry.railLeft + bead.r,
          Math.min(geometry.railRight - bead.r, bead.x)
        );
      }
    }
    bead.r += (getAbacusGeometry().beadSize - bead.r) * 0.18;
  }
}

function frame(time) {
  const dt = Math.min((time - lastTime) / 1000 || 0, 0.033);
  lastTime = time;
  sceneTime = time;
  frictionVisual += (frictionTarget - frictionVisual) * 0.07;
  if (timerRunning && !gamePaused && !won && !gameOver) {
    remainingTime -= dt;
    updateTimerDisplay();
    if (remainingTime <= 0) {
      remainingTime = 0;
      gameOver = true;
      timerRunning = false;
      draggingBead = null;
      updateTimerDisplay();
      showMessage("TIME EXPIRED — VOYAGE FAILED", 3000);
      playSound("gameOver");
      restartButton.hidden = false;
      pausePanel.hidden = true;
      levelComplete.hidden = true;
      gameOverPanel.hidden = false;
    }
  }
  ctx.clearRect(0, 0, width, height);
  drawFjord();
  drawAbacus();
  drawRipples(dt);
  updateBeadPositions();
  drawSnow(dt);
  requestAnimationFrame(frame);
}

function showMessage(text, duration = 1100) {
  messageEl.textContent = text;
  messageEl.classList.add("visible");
  clearTimeout(messageTimer);
  messageTimer = setTimeout(() => messageEl.classList.remove("visible"), duration);
}

let audioContext = null;

function getAudioContext() {
  if (!soundOn) return null;
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!audioContext) audioContext = new AudioContext();
    if (audioContext.state === "suspended") audioContext.resume();
    return audioContext;
  } catch (_) {
    soundOn = false;
    setSound(false);
    return null;
  }
}

function playTone(frequency = 440, duration = 0.12, type = "sine", volume = 0.055, delay = 0) {
  const audio = getAudioContext();
  if (!audio) return;
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();
  const start = audio.currentTime + delay;
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.018);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain);
  gain.connect(audio.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.02);
}

function playSound(kind) {
  if (!soundOn) return;
  if (kind === "button") {
    playTone(330, 0.08, "triangle", 0.04);
  } else if (kind === "bead") {
    playTone(520, 0.10, "sine", 0.045);
    playTone(390, 0.08, "triangle", 0.025, 0.055);
  } else if (kind === "lane") {
    playTone(260, 0.08, "triangle", 0.035);
    playTone(390, 0.10, "sine", 0.035, 0.05);
  } else if (kind === "complete") {
    [440, 554, 659, 880].forEach((frequency, index) => {
      playTone(frequency, 0.24, "triangle", 0.052, index * 0.09);
    });
  } else if (kind === "gameOver") {
    [220, 174, 130].forEach((frequency, index) => {
      playTone(frequency, 0.28, "sawtooth", 0.032, index * 0.16);
    });
  } else if (kind === "switch") {
    playTone(180, 0.12, "triangle", 0.025);
    playTone(410, 0.16, "sine", 0.035, 0.07);
  } else if (kind === "pause") {
    playTone(310, 0.10, "triangle", 0.035);
  }
}

function resetGame() {
  score = 0;
  won = false;
  gameOver = false;
  gamePaused = false;
  draggingBead = null;
  selectedRail = 0;
  selectedSlot = 0;
  selectedLane = 0;
  ripples = [];
  lastTime = 0;
  timerRunning = true;
  remainingTime = getLevelTimeLimit();
  updateTimerDisplay();
  levelComplete.hidden = true;
  pausePanel.hidden = true;
  gameOverPanel.hidden = true;
  pauseIcon.textContent = "Ⅱ";
  pauseButton.setAttribute("aria-label", "Pause game");
  draggingBead = null;
  setColumnTargets();
  initializeAbacusBeads();
  updateLaneProgress();
  updateColumnSummary();
  scoreEl.textContent = "000";
  goalEl.textContent = String(GOAL);
  restartButton.hidden = true;
  tutorialStepIndex = 0;
  tutorialActive = GOAL === 8;
  if (GOAL === 8) {
    updateTutorialCard(0);
    showMessage("WELCOME TO THE BEGINNER VOYAGE", 1600);
  } else {
    tutorialCard.hidden = true;
    showMessage("COUNT THE NORTHERN BEADS");
  }
}

function openMenu() {
  gameStarted = false;
  timerRunning = false;
  gamePaused = false;
  gameOver = false;
  mainMenu.hidden = false;
  hud.hidden = true;
  backButton.hidden = true;
  restartButton.hidden = true;
  messageEl.classList.remove("visible");
  menuSoundButton.hidden = false;
  controlsHint.hidden = true;
  tutorialCard.hidden = true;
  tutorialActive = false;
  pauseButton.hidden = true;
  laneProgress.hidden = true;
  columnSummary.hidden = true;
  pausePanel.hidden = true;
  gameOverPanel.hidden = true;
  levelComplete.hidden = true;
}

function startGame() {
  gameStarted = true;
  mainMenu.hidden = true;
  levelsPanel.hidden = true;
  instructionsPanel.hidden = true;
  hud.hidden = false;
  backButton.hidden = false;
  menuSoundButton.hidden = true;
  controlsHint.hidden = false;
  pauseButton.hidden = false;
  currentLevel.textContent = GOAL === 8 ? "LEVEL 1" : GOAL === 24 ? "LEVEL 2" : "LEVEL 3";
  resetGame();
  showMessage(`${selectedLevelName.toUpperCase()} — GOAL ${GOAL}`, 1500);
}

function setSound(enabled) {
  soundOn = enabled;
  soundLabel.textContent = soundOn ? "SOUND ON" : "SOUND OFF";
  menuToggleSound.classList.toggle("muted", !soundOn);
  menuToggleSound.setAttribute("aria-label", soundOn ? "Turn sound off" : "Turn sound on");
  menuSoundButton.querySelector("span").textContent = soundOn ? "SOUND ON" : "SOUND OFF";
  menuSoundButton.setAttribute("aria-label", soundOn ? "Turn sound off" : "Turn sound on");
  if (soundOn) playSound("button");
}

canvas.addEventListener("pointermove", (event) => {
  const rect = canvas.getBoundingClientRect();
  pointerX = (event.clientX - rect.left) / rect.width;
  pointerY = (event.clientY - rect.top) / rect.height;
  if (draggingBead) {
    const geometry = getAbacusGeometry();
    const x = event.clientX - rect.left;
    const previousX = draggingBead.x;
    const y = GOAL === 24
      ? geometry.top + 32 + (draggingBead.lane || 0) * geometry.boxH / 2 +
        draggingBead.rail * ((geometry.boxH / 2 - 38) / 2)
      : geometry.top + 35 + draggingBead.rail * geometry.railGap;
    const clampedX = Math.max(
      geometry.railLeft + draggingBead.r,
      Math.min(geometry.railRight - draggingBead.r, x - dragOffsetX)
    );
    const side = clampedX >= geometry.left + geometry.boxW * 0.5;
    const previewSlot = findNearestFreeSlot(draggingBead, side, clampedX);
    const preview = getSlotPosition(draggingBead, side, previewSlot);
    draggingBead.previewActive = side;
    draggingBead.previewSlot = previewSlot;
    if (frictionMode === "high") {
      draggingBead.x += (preview.x - draggingBead.x) * 0.58;
      draggingBead.y += (y - draggingBead.y) * 0.58;
      draggingBead.vx = 0;
    } else {
      draggingBead.vx = (clampedX - previousX) * 0.18;
      draggingBead.x += (preview.x - draggingBead.x) * 0.22;
      draggingBead.y += (y - draggingBead.y) * 0.22;
    }
    const previewScore = beads.reduce((total, bead) => {
      const isPreviewBead = bead === draggingBead;
      return total + ((isPreviewBead ? side : bead.active) ? bead.value : 0);
    }, 0);
    scoreEl.textContent = String(previewScore).padStart(3, "0");
  }
});

canvas.addEventListener("pointerdown", (event) => {
  if (!gameStarted || won || gameOver || gamePaused) return;
  const rect = canvas.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  const hit = beads.find((bead) => {
    const distance = Math.hypot(bead.x - x, bead.y - y);
    return distance <= bead.r + 8;
  });

  if (!hit) {
    ripples.push({ x, y, age: 0 });
    playSound("button");
    showMessage("MOVE A BEAD ALONG ITS RAIL");
    return;
  }

  draggingBead = hit;
  draggingBead.dragStartX = x;
  draggingBead.dragMoved = false;
  dragOffsetX = x - hit.x;
  selectedRail = hit.rail;
  selectedSlot = hit.slot;
  selectedLane = typeof hit.lane === "number" ? hit.lane : 0;
  updateLaneProgress();
  canvas.setPointerCapture(event.pointerId);
});

function releaseBead(event) {
  if (!draggingBead) return;
  const rect = canvas.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const geometry = getAbacusGeometry();
  const moved = Math.abs(x - draggingBead.dragStartX) > 7;
  let side = draggingBead.previewActive;
  let slot = draggingBead.previewSlot;

  if (typeof side !== "boolean") {
    side = moved
      ? x >= geometry.left + geometry.boxW * 0.5
      : !draggingBead.active;
  }

  if (!moved) {
    side = !draggingBead.active;
  }

  slot = findNearestFreeSlot(draggingBead, side, x);
  draggingBead.active = side;
  draggingBead.slot = slot;
  draggingBead.previewActive = undefined;
  draggingBead.previewSlot = undefined;

  ripples.push({ x: draggingBead.x, y: draggingBead.y, age: 0 });
  score = updateScore();
  advanceTutorial();
  playSound("bead");

  const allBalanced = isPuzzleBalanced();

  if (score === GOAL && allBalanced) {
    showLevelComplete();
  } else if (score === GOAL) {
    showMessage("TOTAL REACHED — BALANCE EACH COLUMN");
  } else if (score > GOAL) {
    showMessage(`TOTAL ${score} — MOVE BEADS BACK`);
  } else if (score === Math.floor(GOAL / 2)) {
    showMessage("HALFWAY HOME");
  }

  draggingBead = null;
  if (canvas.hasPointerCapture && canvas.hasPointerCapture(event.pointerId)) {
    canvas.releasePointerCapture(event.pointerId);
  }
}

canvas.addEventListener("pointerup", releaseBead);
canvas.addEventListener("pointercancel", releaseBead);

function moveSelectedBeadKeyboard(active) {
  const candidates = beads.filter((bead) =>
    bead.rail === selectedRail &&
    (typeof bead.lane !== "number" || bead.lane === selectedLane) &&
    bead.slot >= 0
  );
  const bead = candidates.find((item) => item.slot === selectedSlot) || candidates[0];
  if (!bead) return;

  bead.slot = findNearestFreeSlot(bead, active, getSlotPosition(bead, active, 0).x);
  bead.active = active;
  selectedSlot = bead.slot;
  ripples.push({ x: bead.x, y: bead.y, age: 0 });
  score = updateScore();
  advanceTutorial();
  playSound("bead");

  const allBalanced = isPuzzleBalanced();
  if (score === GOAL && allBalanced) {
    showLevelComplete();
  } else if (score === GOAL) {
    showMessage("TOTAL REACHED — BALANCE EACH COLUMN");
  } else if (score > GOAL) {
    showMessage(`TOTAL ${score} — MOVE BEADS BACK`);
  }
}

window.addEventListener("keydown", (event) => {
  if (!gameStarted || won || gameOver) return;
  if (event.key === "Escape") {
    event.preventDefault();
    pauseButton.click();
    return;
  }
  if (event.key.toLowerCase() === "p" && !gamePaused) {
    event.preventDefault();
    pauseButton.click();
    return;
  }
  if (gamePaused) return;
  if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Tab", " "].includes(event.key)) {
    event.preventDefault();
  }

  if (event.key === "Tab" && GOAL === 24) {
    selectedLane = selectedLane === 0 ? 1 : 0;
    selectedSlot = 0;
    updateLaneProgress();
    updateColumnSummary();
    playSound("lane");
  } else if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    const direction = event.key === "ArrowLeft" ? -1 : 1;
    const columnCount = GOAL === 24 ? 3 : railValues.length;
    selectedRail = (selectedRail + direction + columnCount) % columnCount;
    selectedSlot = Math.min(
      selectedSlot,
      (GOAL === 24
        ? selectedRail === 0 ? 3 : selectedRail === 1 ? 3 : 1
        : railBeadCounts[selectedRail]) - 1
    );
    playSound("lane");
  } else if (event.key === "ArrowUp" || event.key === "ArrowDown") {
    const direction = event.key === "ArrowUp" ? -1 : 1;
    const slotCount = GOAL === 24
      ? (selectedRail === 0 ? 3 : selectedRail === 1 ? 3 : 1)
      : railBeadCounts[selectedRail];
    selectedSlot = (selectedSlot + direction + slotCount) % slotCount;
    playSound("lane");
  } else if (event.key === " ") {
    const bead = beads.find((item) =>
      item.rail === selectedRail &&
      item.slot === selectedSlot &&
      (typeof item.lane !== "number" || item.lane === selectedLane)
    );
    if (bead) moveSelectedBeadKeyboard(!bead.active);
  }
});

playButton.addEventListener("click", startGame);
backButton.addEventListener("click", openMenu);
restartButton.addEventListener("click", startGame);

resumeButton.addEventListener("click", () => {
  if (!gamePaused) return;
  gamePaused = false;
  pausePanel.hidden = true;
  pauseIcon.textContent = "Ⅱ";
  pauseButton.setAttribute("aria-label", "Pause game");
  playSound("pause");
  showMessage("VOYAGE RESUMED", 1100);
});

pauseRestartButton.addEventListener("click", startGame);
gameOverRestartButton.addEventListener("click", startGame);
pauseMenuButton.addEventListener("click", openMenu);
gameOverMenuButton.addEventListener("click", openMenu);

playAgainButton.addEventListener("click", startGame);

nextLevelButton.addEventListener("click", () => {
  if (GOAL === 40) {
    openMenu();
    return;
  }
  GOAL = GOAL === 8 ? 24 : 40;
  selectedLevelName = GOAL === 24 ? "North Passage" : "White Horizon";
  startGame();
});

pauseButton.addEventListener("click", () => {
  if (!gameStarted || won || gameOver) return;
  gamePaused = !gamePaused;
  pauseIcon.textContent = gamePaused ? "▶" : "Ⅱ";
  pauseButton.setAttribute("aria-label", gamePaused ? "Resume game" : "Pause game");
  pausePanel.hidden = !gamePaused;
  playSound("pause");
  showMessage(gamePaused ? "VOYAGE PAUSED" : "VOYAGE RESUMED", 1100);
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden && gameStarted && !won && !gameOver) {
    gamePaused = true;
    pauseIcon.textContent = "▶";
    pauseButton.setAttribute("aria-label", "Resume game");
    pausePanel.hidden = false;
    showMessage("VOYAGE PAUSED", 1100);
  }
});

nextTutorial.addEventListener("click", () => {
  if (!tutorialActive) return;
  if (tutorialStepIndex < 2) {
    updateTutorialCard(tutorialStepIndex + 1);
  } else {
    tutorialActive = false;
    tutorialCard.hidden = true;
    showMessage("BEGIN YOUR VOYAGE!", 1400);
  }
});

skipTutorial.addEventListener("click", () => {
  tutorialActive = false;
  tutorialCard.hidden = true;
  showMessage("TUTORIAL SKIPPED", 1200);
});

levelsButton.addEventListener("click", () => {
  levelsPanel.hidden = false;
  playSound("button");
});

instructionsButton.addEventListener("click", () => {
  instructionsPanel.hidden = false;
  playSound("button");
});

document.querySelectorAll("[data-close]").forEach((button) => {
  button.addEventListener("click", () => {
    document.getElementById(button.dataset.close).hidden = true;
  });
});

document.querySelectorAll(".level-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".level-button").forEach((item) => item.classList.remove("selected"));
    button.classList.add("selected");
    GOAL = Number(button.dataset.level);
    selectedLevelName = button.dataset.name;
    tutorialActive = GOAL === 8;
    if (GOAL !== 8) tutorialCard.hidden = true;
    playSound("button");
    levelsPanel.hidden = true;
  });
});

menuToggleSound.addEventListener("click", () => setSound(!soundOn));
menuSoundButton.addEventListener("click", () => setSound(!soundOn));

laneAButton.addEventListener("click", () => switchLane(0));
laneBButton.addEventListener("click", () => switchLane(1));

frictionButton.addEventListener("click", () => {
  frictionMode = frictionMode === "high" ? "zero" : "high";
  const zeroMode = frictionMode === "zero";
  frictionTarget = zeroMode ? 1 : 0;
  gameShell.classList.toggle("zero-friction", zeroMode);
  gameShell.classList.toggle("high-friction", !zeroMode);
  frictionLabel.textContent = zeroMode ? "ZERO FRICTION" : "HIGH FRICTION";
  frictionButton.classList.toggle("zero", zeroMode);
  frictionButton.setAttribute(
    "aria-label",
    zeroMode ? "Switch to high-friction mode" : "Switch to zero-friction mode"
  );
  for (const bead of beads) {
    bead.vx = 0;
    bead.vy = 0;
  }
  playSound("switch");
  showMessage(zeroMode ? "ZERO-FRICTION ROOM" : "HIGH-FRICTION ROOM", 1300);
});

document.querySelectorAll(".dialog-panel").forEach((panel) => {
  panel.addEventListener("pointerdown", (event) => {
    if (event.target === panel) panel.hidden = true;
  });
});

window.addEventListener("resize", resize);

resize();
openMenu();
gameShell.classList.add("high-friction");
initializeAbacusBeads();
document.querySelector('[data-level="24"]').classList.add("selected");
requestAnimationFrame(frame);
