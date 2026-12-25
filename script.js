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
let messageTimer = 0;
let lastTime = 0;
let snow = [];
let beads = [];
let ripples = [];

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

function drawFjord() {
  const horizon = height * 0.54;
  drawSky();
  drawMountain(width * 0.08, horizon, height * 0.14, "#274858", "#1b3b4a");
  drawMountain(width * 0.30, horizon, height * 0.20, "#315967", "#244753");
  drawMountain(width * 0.66, horizon, height * 0.12, "#2c5363", "#1f4553");
  drawMountain(width * 0.92, horizon, height * 0.20, "#355b67", "#294c57");

  const ice = ctx.createLinearGradient(0, horizon, 0, height);
  ice.addColorStop(0, "#779aa0");
  ice.addColorStop(0.28, "#547c88");
  ice.addColorStop(1, "#173c50");
  ctx.fillStyle = ice;
  ctx.fillRect(0, horizon, width, height - horizon);

  ctx.globalAlpha = 0.28;
  ctx.fillStyle = "#d0dfd4";
  for (let i = 0; i < 18; i++) {
    const y = horizon + 28 + i * i * 1.1;
    const x = (i * 97) % width;
    ctx.fillRect(x, y, 30 + (i % 4) * 18, 2);
  }
  ctx.globalAlpha = 1;

  const shoreY = height * 0.63;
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

  drawPines();
}

function drawPines() {
  const baseY = height * 0.68;
  const pineCount = Math.max(5, Math.floor(width / 170));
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
}

function drawAbacus() {
  const scale = Math.min(width / 920, height / 720);
  const boxW = Math.max(300, Math.min(620, width * 0.68));
  const boxH = Math.max(180, Math.min(300, height * 0.36));
  const cx = width * 0.5;
  const cy = height * (height < 600 ? 0.71 : 0.73);
  const left = cx - boxW / 2;
  const top = cy - boxH / 2;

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

  const rods = 8;
  const rodGap = (boxW - 70) / (rods - 1);
  for (let i = 0; i < rods; i++) {
    const x = left + 35 + i * rodGap;
    px(x - 4, top + 24, 8, boxH - 48, "#6a8178");
    px(x - 2, top + 24, 2, boxH - 48, "#edf0d2");
  }

  const beadSize = Math.max(24, Math.min(42, boxW / 18));
  const slots = 4;
  const gap = (boxW - 70) / (rods - 1);
  for (let i = 0; i < rods; i++) {
    const count = i < 4 ? i : rods - i;
    const x = left + 35 + i * gap;
    for (let j = 0; j < slots; j++) {
      const y = top + 48 + j * ((boxH - 96) / (slots - 1));
      const active = j < count;
      const color = active ? beadColors[i % beadColors.length] : "#d8dcc1";
      drawBead(x, y, beadSize, color, active);
    }
  }

  beads.forEach((bead) => drawBead(bead.x, bead.y, bead.r, bead.color, true));
  return { left, top, right: left + boxW, bottom: top + boxH, cx, cy, boxW, boxH, beadSize };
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

function drawSnow(dt) {
  ctx.fillStyle = "#edf5e8";
  for (const flake of snow) {
    flake.y += flake.speed * dt;
    flake.x += Math.sin(flake.y * 0.012) * 5 * dt;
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
  beads = beads.filter((bead) => !bead.dead);
  for (const bead of beads) {
    bead.vy += 900 * 0.016;
    bead.x += bead.vx * 0.016;
    bead.y += bead.vy * 0.016;
    if (bead.y > height * 0.9) {
      bead.dead = true;
    }
  }
}

function frame(time) {
  const dt = Math.min((time - lastTime) / 1000 || 0, 0.033);
  lastTime = time;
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

function playTone(frequency = 440) {
  if (!soundOn) return;
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    const audio = new AudioContext();
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.07, audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.14);
    oscillator.connect(gain);
    gain.connect(audio.destination);
    oscillator.start();
    oscillator.stop(audio.currentTime + 0.14);
  } catch (_) {
    soundOn = false;
  }
}

function resetGame() {
  score = 0;
  won = false;
  beads = [];
  ripples = [];
  scoreEl.textContent = "000";
  goalEl.textContent = String(GOAL);
  restartButton.hidden = true;
  showMessage("COUNT THE NORTHERN BEADS");
}

function openMenu() {
  gameStarted = false;
  mainMenu.hidden = false;
  hud.hidden = true;
  backButton.hidden = true;
  restartButton.hidden = true;
  messageEl.classList.remove("visible");
  menuSoundButton.hidden = false;
}

function startGame() {
  gameStarted = true;
  mainMenu.hidden = true;
  levelsPanel.hidden = true;
  instructionsPanel.hidden = true;
  hud.hidden = false;
  backButton.hidden = false;
  menuSoundButton.hidden = true;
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
  if (soundOn) playTone(440);
}

canvas.addEventListener("pointerdown", (event) => {
  if (!gameStarted || won) return;
  const rect = canvas.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  const boxW = Math.max(300, Math.min(620, width * 0.68));
  const boxH = Math.max(180, Math.min(300, height * 0.36));
  const left = width * 0.5 - boxW / 2;
  const top = height * (height < 600 ? 0.71 : 0.73) - boxH / 2;

  if (x < left || x > left + boxW || y < top || y > top + boxH) {
    ripples.push({ x, y, age: 0 });
    playTone(180);
    showMessage("PLACE A BEAD ON THE ABACUS");
    return;
  }

  score += 1;
  if (score > GOAL) score = GOAL;
  scoreEl.textContent = String(score).padStart(3, "0");

  const localX = ((x - left - 35) / (boxW - 70));
  const rod = Math.max(0, Math.min(7, Math.round(localX * 7)));
  const rodX = left + 35 + rod * ((boxW - 70) / 7);
  const beadY = top + boxH - 54 - ((score - 1) % 4) * 24;
  beads.push({
    x: rodX,
    y: beadY,
    r: Math.max(12, Math.min(21, boxW / 29)),
    color: beadColors[rod % beadColors.length],
    vx: (Math.random() - 0.5) * 12,
    vy: -10,
    dead: false
  });
  ripples.push({ x: rodX, y: beadY, age: 0 });
  playTone(320 + score * 12);

  if (score === GOAL) {
    won = true;
    showMessage("VOYAGE COMPLETE — TOTAL 24", 3000);
    restartButton.hidden = false;
  } else if (score === 12) {
    showMessage("HALFWAY HOME");
  }
});

playButton.addEventListener("click", startGame);
backButton.addEventListener("click", openMenu);
restartButton.addEventListener("click", startGame);

levelsButton.addEventListener("click", () => {
  levelsPanel.hidden = false;
  playTone(360);
});

instructionsButton.addEventListener("click", () => {
  instructionsPanel.hidden = false;
  playTone(360);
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
    playTone(420);
    levelsPanel.hidden = true;
  });
});

menuToggleSound.addEventListener("click", () => setSound(!soundOn));
menuSoundButton.addEventListener("click", () => setSound(!soundOn));

document.querySelectorAll(".dialog-panel").forEach((panel) => {
  panel.addEventListener("pointerdown", (event) => {
    if (event.target === panel) panel.hidden = true;
  });
});

window.addEventListener("resize", resize);

resize();
openMenu();
document.querySelector('[data-level="24"]').classList.add("selected");
requestAnimationFrame(frame);
