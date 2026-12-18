import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw, Volume2, VolumeX } from 'lucide-react';

const ASCII_CHARS = '.,:;i1tfLCG08#@';
const LETTERING_TEXT = 'semangat nis sempro-nyaa!';

const PINK_PALETTES = [
  { core: [145, 16, 68], mid: [236, 72, 153], tip: [253, 186, 217], edge: [255, 240, 247] },
  { core: [120, 18, 60], mid: [244, 114, 182], tip: [251, 207, 232], edge: [255, 245, 250] },
  { core: [168, 32, 86], mid: [251, 134, 178], tip: [255, 216, 232], edge: [255, 247, 251] },
  { core: [110, 14, 52], mid: [219, 39, 119], tip: [249, 168, 212], edge: [255, 235, 245] },
  { core: [158, 38, 92], mid: [244, 134, 182], tip: [254, 205, 225], edge: [255, 242, 248] },
];

const FLOWERS = [
  { x: -245, y: -275, scale: 0.72, tilt: -0.42, delay: 0.58, palette: 1, depth: 1 },
  { x: 248, y: -270, scale: 0.74, tilt: 0.4, delay: 0.62, palette: 2, depth: 1 },
  { x: -195, y: -365, scale: 0.78, tilt: -0.32, delay: 0.5, palette: 3, depth: 1 },
  { x: 198, y: -360, scale: 0.8, tilt: 0.3, delay: 0.54, palette: 0, depth: 1 },
  { x: -115, y: -445, scale: 0.86, tilt: -0.22, delay: 0.44, palette: 4, depth: 1 },
  { x: 118, y: -442, scale: 0.88, tilt: 0.2, delay: 0.46, palette: 1, depth: 1 },
  { x: -45, y: -492, scale: 0.82, tilt: -0.1, delay: 0.38, palette: 2, depth: 1 },
  { x: 48, y: -488, scale: 0.84, tilt: 0.08, delay: 0.4, palette: 4, depth: 1 },
  { x: 0, y: -512, scale: 0.9, tilt: -0.02, delay: 0.34, palette: 0, depth: 1 },
  { x: -235, y: -175, scale: 0.76, tilt: -0.48, delay: 0.86, palette: 4, depth: 2 },
  { x: 238, y: -172, scale: 0.78, tilt: 0.46, delay: 0.9, palette: 3, depth: 2 },
  { x: -165, y: -295, scale: 0.96, tilt: -0.28, delay: 0.66, palette: 1, depth: 2 },
  { x: 168, y: -290, scale: 0.98, tilt: 0.26, delay: 0.7, palette: 2, depth: 2 },
  { x: -78, y: -375, scale: 1.04, tilt: -0.14, delay: 0.52, palette: 0, depth: 2 },
  { x: 82, y: -372, scale: 1.02, tilt: 0.14, delay: 0.56, palette: 3, depth: 2 },
  { x: 0, y: -415, scale: 1.18, tilt: 0.02, delay: 0.36, palette: 0, depth: 3 },
  { x: -132, y: -210, scale: 0.98, tilt: -0.22, delay: 0.74, palette: 2, depth: 3 },
  { x: 136, y: -206, scale: 1.0, tilt: 0.22, delay: 0.78, palette: 4, depth: 3 },
  { x: -185, y: -130, scale: 0.82, tilt: -0.38, delay: 0.94, palette: 1, depth: 3 },
  { x: 188, y: -128, scale: 0.84, tilt: 0.36, delay: 0.96, palette: 0, depth: 3 },
  { x: -72, y: -235, scale: 1.02, tilt: -0.12, delay: 0.76, palette: 3, depth: 4 },
  { x: 76, y: -232, scale: 1.0, tilt: 0.14, delay: 0.8, palette: 1, depth: 4 },
  { x: 4, y: -305, scale: 1.14, tilt: 0.04, delay: 0.6, palette: 2, depth: 5 },
];

const SIDE_FLOWERS = [
  { baseXFactor: 0.055, endXFactor: 0.11, endYFactor: 0.52, ctrlXFactor: 0.04, scale: 0.92, tilt: 0.24, delay: 0.65, palette: 2, depth: 2 },
  { baseXFactor: 0.095, endXFactor: 0.175, endYFactor: 0.66, ctrlXFactor: 0.115, scale: 0.76, tilt: 0.34, delay: 0.85, palette: 4, depth: 3 },
  { baseXFactor: 0.945, endXFactor: 0.89, endYFactor: 0.52, ctrlXFactor: 0.96, scale: 0.92, tilt: -0.24, delay: 0.68, palette: 1, depth: 2 },
  { baseXFactor: 0.905, endXFactor: 0.825, endYFactor: 0.66, ctrlXFactor: 0.885, scale: 0.76, tilt: -0.34, delay: 0.88, palette: 3, depth: 3 },
];

const BUTTERFLIES = [
  { speed: 0.42, flapSpeed: 10.5, radiusX: 255, radiusY: 110, centerOffsetY: -475, phase: 0.4, scale: 1.25, wingOuter: '#fbcfe8', wingInner: '#f9a8d4', wingHighlight: '#fff1f2', trailColor: '251, 207, 232', glowColor: 'rgba(251, 207, 232, 0.85)', bodyColor: '#fce7f3' },
  { speed: -0.36, flapSpeed: 12.2, radiusX: 195, radiusY: 88, centerOffsetY: -435, phase: 3.1, scale: 1.05, wingOuter: '#fce7f3', wingInner: '#f472b6', wingHighlight: '#ffffff', trailColor: '249, 168, 212', glowColor: 'rgba(251, 207, 232, 0.85)', bodyColor: '#fce7f3' },
  { speed: 0.48, flapSpeed: 11.4, radiusX: 285, radiusY: 130, centerOffsetY: -330, phase: 1.6, scale: 0.92, wingOuter: '#fbcfe8', wingInner: '#ec4899', wingHighlight: '#fff1f2', trailColor: '244, 114, 182', glowColor: 'rgba(244, 114, 182, 0.85)', bodyColor: '#fce7f3' },
  { speed: -0.44, flapSpeed: 13.0, radiusX: 225, radiusY: 105, centerOffsetY: -265, phase: 4.5, scale: 0.88, wingOuter: '#fce7f3', wingInner: '#f9a8d4', wingHighlight: '#ffffff', trailColor: '251, 207, 232', glowColor: 'rgba(251, 207, 232, 0.85)', bodyColor: '#fce7f3' },
  { speed: 0.34, flapSpeed: 9.8, radiusX: 310, radiusY: 120, centerOffsetY: -385, phase: 2.3, scale: 1.1, wingOuter: '#f9a8d4', wingInner: '#f472b6', wingHighlight: '#fff1f2', trailColor: '244, 114, 182', glowColor: 'rgba(251, 207, 232, 0.85)', bodyColor: '#fce7f3' },
  { speed: -0.5, flapSpeed: 13.6, radiusX: 155, radiusY: 75, centerOffsetY: -495, phase: 5.2, scale: 0.78, wingOuter: '#fff1f2', wingInner: '#f9a8d4', wingHighlight: '#ffffff', trailColor: '255, 228, 240', glowColor: 'rgba(251, 207, 232, 0.85)', bodyColor: '#fce7f3' },
  { speed: 0.39, flapSpeed: 11.0, radiusX: 265, radiusY: 95, centerOffsetY: -210, phase: 0.9, scale: 0.82, wingOuter: '#fbcfe8', wingInner: '#f472b6', wingHighlight: '#fff1f2', trailColor: '249, 168, 212', glowColor: 'rgba(251, 207, 232, 0.85)', bodyColor: '#fce7f3' },
  { speed: -0.32, flapSpeed: 10.2, radiusX: 300, radiusY: 115, centerOffsetY: -455, phase: 3.8, scale: 0.96, wingOuter: '#fce7f3', wingInner: '#ec4899', wingHighlight: '#ffffff', trailColor: '244, 114, 182', glowColor: 'rgba(251, 207, 232, 0.85)', bodyColor: '#fce7f3' },
  { speed: 0.56, flapSpeed: 12.6, radiusX: 135, radiusY: 65, centerOffsetY: -355, phase: 0.2, scale: 0.76, wingOuter: '#fbcfe8', wingInner: '#f472b6', wingHighlight: '#ffffff', trailColor: '251, 207, 232', glowColor: 'rgba(251, 207, 232, 0.85)', bodyColor: '#fce7f3' },
  { speed: -0.52, flapSpeed: 13.4, radiusX: 118, radiusY: 58, centerOffsetY: -320, phase: 2.8, scale: 0.72, wingOuter: '#fff1f2', wingInner: '#f9a8d4', wingHighlight: '#ffffff', trailColor: '252, 231, 243', glowColor: 'rgba(251, 207, 232, 0.85)', bodyColor: '#fce7f3' },
  { speed: 0.45, flapSpeed: 11.8, radiusX: 175, radiusY: 85, centerOffsetY: -290, phase: 5.7, scale: 0.84, wingOuter: '#fce7f3', wingInner: '#ec4899', wingHighlight: '#fff1f2', trailColor: '249, 168, 212', glowColor: 'rgba(244, 114, 182, 0.85)', bodyColor: '#fce7f3' },
  { speed: -0.41, flapSpeed: 10.8, radiusX: 205, radiusY: 90, centerOffsetY: -375, phase: 1.9, scale: 0.8, wingOuter: '#fbcfe8', wingInner: '#f9a8d4', wingHighlight: '#ffffff', trailColor: '251, 207, 232', glowColor: 'rgba(251, 207, 232, 0.85)', bodyColor: '#fce7f3' },
  { speed: 0.6, flapSpeed: 14.0, radiusX: 95, radiusY: 52, centerOffsetY: -410, phase: 4.1, scale: 0.68, wingOuter: '#fff1f2', wingInner: '#f472b6', wingHighlight: '#ffffff', trailColor: '252, 231, 243', glowColor: 'rgba(251, 207, 232, 0.85)', bodyColor: '#fce7f3' },
  { speed: -0.46, flapSpeed: 12.0, radiusX: 145, radiusY: 70, centerOffsetY: -250, phase: 0.7, scale: 0.74, wingOuter: '#f9a8d4', wingInner: '#ec4899', wingHighlight: '#fff1f2', trailColor: '244, 114, 182', glowColor: 'rgba(244, 114, 182, 0.85)', bodyColor: '#fce7f3' },
];

const FREE_BLUE_BUTTERFLIES = [
  {
    flapSpeed: 13.5,
    glidePhase: 0.4,
    maxSpeed: 4.8,
    scale: 1.05,
    wingOuter: '#bae6fd',
    wingInner: '#38bdf8',
    wingHighlight: '#f0f9ff',
    trailColor: '125, 211, 252',
    glowColor: 'rgba(56, 189, 248, 0.9)',
    bodyColor: '#e0f2fe',
  },
  {
    flapSpeed: 12.4,
    glidePhase: 2.7,
    maxSpeed: 4.3,
    scale: 0.94,
    wingOuter: '#bfdbfe',
    wingInner: '#60a5fa',
    wingHighlight: '#eff6ff',
    trailColor: '147, 197, 253',
    glowColor: 'rgba(96, 165, 250, 0.9)',
    bodyColor: '#dbeafe',
  },
];

const STARS = Array.from({ length: 95 }, (_, i) => ({
  x: Math.sin(i * 19.31) * 0.5 + 0.5,
  y: Math.cos(i * 47.73) * 0.5 + 0.5,
  speed: 0.55 + (i % 6) * 0.3,
  phase: i * 0.9,
  size: i % 3 === 0 ? 11 : 8,
  char: ['·', '.', '*', '+'][i % 4],
}));

const DRIFT_PETALS = Array.from({ length: 38 }, (_, i) => ({
  x: Math.sin(i * 31.17) * 0.5 + 0.5,
  y: Math.cos(i * 83.21) * 0.5 + 0.5,
  speedY: 0.016 + (i % 5) * 0.008,
  drift: 0.014 + (i % 4) * 0.006,
  phase: i * 1.1,
  char: ['✿', '*', '·', '˚'][i % 4],
}));

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function clamp(v, min = 0, max = 1) {
  return Math.max(min, Math.min(max, v));
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - clamp(t), 3);
}

function mixColor(c1, c2, t) {
  const k = clamp(t);
  const r = Math.round(lerp(c1[0], c2[0], k));
  const g = Math.round(lerp(c1[1], c2[1], k));
  const b = Math.round(lerp(c1[2], c2[2], k));
  return `rgb(${r}, ${g}, ${b})`;
}

function buildAsciiLetteringPoints(width, height) {
  const off = document.createElement('canvas');
  const offW = Math.max(360, Math.min(1320, Math.floor(width * 0.96)));
  const fontSize = Math.max(46, Math.min(118, Math.floor(offW * 0.095)));
  const offH = Math.ceil(fontSize * 1.9);
  off.width = offW;
  off.height = offH;

  const octx = off.getContext('2d');
  if (!octx) return [];

  octx.clearRect(0, 0, offW, offH);
  octx.textAlign = 'center';
  octx.textBaseline = 'middle';
  octx.font = `700 ${fontSize}px "Dancing Script", "Brush Script MT", cursive`;
  octx.lineJoin = 'round';
  octx.strokeStyle = '#ffffff';
  octx.lineWidth = Math.max(2, fontSize * 0.045);
  octx.strokeText(LETTERING_TEXT, offW * 0.5, offH * 0.52);
  octx.fillStyle = '#ffffff';
  octx.fillText(LETTERING_TEXT, offW * 0.5, offH * 0.52);

  const img = octx.getImageData(0, 0, offW, offH).data;
  const step = Math.max(3, Math.floor(fontSize / 20));
  const topY = Math.max(10, Math.floor(height * 0.018));
  const curveDepth = Math.max(16, Math.min(38, height * 0.04));
  const points = [];

  for (let y = 0; y < offH; y += step) {
    for (let x = 0; x < offW; x += step) {
      const a = img[(y * offW + x) * 4 + 3];
      if (a > 45) {
        const density = a / 255;
        const char = density > 0.72 ? '@' : density > 0.45 ? '#' : '*';
        const u = x / offW;
        const nx = (u - 0.5) * 2;
        const curveY = nx * nx * curveDepth;
        points.push({
          x: (width - offW) * 0.5 + x,
          y: topY + y + curveY,
          u,
          char,
          density,
          size: Math.max(6, step + 3),
        });
      }
    }
  }

  return points;
}

export default function PinkLilyBouquet() {
  const canvasRef = useRef(null);
  const audioRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const burstsRef = useRef([]);
  const butterflyTrailsRef = useRef([]);
  const ribbonHistoriesRef = useRef([]);
  const freeRibbonHistoriesRef = useRef([]);
  const freeStatesRef = useRef([]);
  const manualPauseRef = useRef(false);

  const [replayKey, setReplayKey] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    audio.volume = 0.55;
    audio.muted = false;

    const tryPlay = () => {
      if (manualPauseRef.current) return;
      if (!audio.paused) return;
      audio.muted = false;
      audio.play().catch(() => {});
    };

    tryPlay();

    const unlock = () => {
      tryPlay();
    };

    window.addEventListener('click', unlock, { passive: true });
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('touchstart', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
    window.addEventListener('wheel', unlock, { passive: true });

    return () => {
      window.removeEventListener('click', unlock);
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('touchstart', unlock);
      window.removeEventListener('keydown', unlock);
      window.removeEventListener('wheel', unlock);
    };
  }, []);

  const toggleMusic = async (e) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;

    try {
      if (!audio.paused) {
        manualPauseRef.current = true;
        audio.pause();
      } else {
        manualPauseRef.current = false;
        audio.muted = false;
        audio.volume = 0.55;
        await audio.play();
      }
    } catch {
      setIsPlaying(false);
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animId = 0;
    const startTime = performance.now();
    let lastTime = startTime;
    const cell = 7;
    let lastTrailTime = 0;
    let textPoints = [];
    ribbonHistoriesRef.current = BUTTERFLIES.map(() => []);
    freeRibbonHistoriesRef.current = FREE_BLUE_BUTTERFLIES.map(() => []);
    freeStatesRef.current = FREE_BLUE_BUTTERFLIES.map((bf, i) => ({
      x: window.innerWidth * (i === 0 ? 0.18 : 0.82),
      y: window.innerHeight * (i === 0 ? 0.36 : 0.54),
      vx: i === 0 ? 2.8 : -2.8,
      vy: -0.9,
      angle: 0,
      targetX: window.innerWidth * (i === 0 ? 0.78 : 0.22),
      targetY: window.innerHeight * (i === 0 ? 0.42 : 0.3),
      nextTurn: 2.2 + i * 0.9,
      seed: i * 17.3 + 1.5,
      flapAngle: i * 1.7,
    }));

    const rebuildText = () => {
      textPoints = buildAsciiLetteringPoints(window.innerWidth, window.innerHeight);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      rebuildText();
    };

    resize();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(rebuildText);
    }
    window.addEventListener('resize', resize);

    const handlePointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerRef.current.targetX = nx;
      pointerRef.current.targetY = ny;
    };

    const handleClick = (e) => {
      for (let i = 0; i < 20; i += 1) {
        const angle = (Math.PI * 2 * i) / 20 + Math.random() * 0.2;
        const speed = 1.4 + Math.random() * 2.8;
        burstsRef.current.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.8,
          life: 1,
          char: ['*', '+', '·', '˚', '✦'][i % 5],
          color: i % 2 === 0 ? '#fbcfe8' : '#f472b6',
        });
      }
    };

    window.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerdown', handleClick);

    const drawChar = (x, y, char, color, alpha = 1, size = 9) => {
      const gx = Math.round(x / cell) * cell;
      const gy = Math.round(y / cell) * cell;
      ctx.globalAlpha = clamp(alpha);
      ctx.fillStyle = color;
      ctx.font = `600 ${size}px "Courier New", monospace`;
      ctx.fillText(char, gx, gy);
    };

    const drawAsciiLettering = (t) => {
      if (t < 1.8 || textPoints.length === 0) return;
      const revealT = easeOutCubic((t - 1.8) / 2.2);
      const pulseGlow = 10 + 9 * (0.5 + 0.5 * Math.sin(t * 2.1));
      const shimmerCenter = ((t * 0.32) % 1.6) - 0.3;

      ctx.save();
      ctx.shadowColor = 'rgba(244, 114, 182, 0.92)';
      ctx.shadowBlur = pulseGlow;

      for (let i = 0; i < textPoints.length; i += 1) {
        const pt = textPoints[i];
        if (pt.u > revealT) continue;
        const edgeFade = clamp((revealT - pt.u) * 8);
        const waveY = Math.sin(t * 2.2 - pt.u * 6.5) * 4.5;
        const waveX = Math.cos(t * 1.4 - pt.u * 4.0) * 1.2;
        const distShimmer = Math.abs(pt.u - shimmerCenter);
        const highlight = clamp(1 - distShimmer / 0.14);
        const shimmer = 0.84 + 0.16 * Math.sin(t * 2.6 - pt.u * 7.5);
        const baseCol =
          pt.u < 0.5
            ? mixColor([255, 240, 247], [251, 130, 192], pt.u * 2)
            : mixColor([251, 130, 192], [255, 245, 250], (pt.u - 0.5) * 2);
        const col =
          highlight > 0.01
            ? mixColor(
                pt.u < 0.5
                  ? [
                      Math.round(lerp(255, 251, pt.u * 2)),
                      Math.round(lerp(240, 130, pt.u * 2)),
                      Math.round(lerp(247, 192, pt.u * 2)),
                    ]
                  : [
                      Math.round(lerp(251, 255, (pt.u - 0.5) * 2)),
                      Math.round(lerp(130, 245, (pt.u - 0.5) * 2)),
                      Math.round(lerp(192, 250, (pt.u - 0.5) * 2)),
                    ],
                [255, 255, 255],
                highlight * 0.9
              )
            : baseCol;

        ctx.globalAlpha = clamp(edgeFade * shimmer * (0.8 + pt.density * 0.2) + highlight * 0.2);
        ctx.fillStyle = col;
        ctx.font = `700 ${pt.size}px "Courier New", monospace`;
        ctx.fillText(pt.char, pt.x + waveX, pt.y + waveY);
      }

      ctx.restore();
    };

    const drawStemCurve = (sx, sy, cx, cy, ex, ey, depth, growT, scaleAll) => {
      const steps = 68;
      for (let i = 0; i <= steps; i += 1) {
        const u = i / steps;
        if (u > growT) break;
        const x = (1 - u) * (1 - u) * sx + 2 * (1 - u) * u * cx + u * u * ex;
        const y = (1 - u) * (1 - u) * sy + 2 * (1 - u) * u * cy + u * u * ey;

        const shade = u * 0.7;
        const color = mixColor([38, 88, 44], [134, 212, 110], shade);
        drawChar(x, y, i % 2 === 0 ? '|' : ':', color, 0.92, 9);
        drawChar(x + cell * 0.5, y, '.', mixColor([28, 62, 34], [88, 152, 74], shade), 0.65, 8);

        if (u > 0.16 && u < 0.8 && (i === 14 || i === 26 || i === 38 || i === 48)) {
          const dir = (i + depth) % 2 === 0 ? 1 : -1;
          const leafGrow = easeOutCubic((growT - u) * 3.6);
          const leafLen = (38 + (i % 3) * 16) * scaleAll * leafGrow;
          for (let l = 1; l <= 13; l += 1) {
            const lu = l / 13;
            const lx = x + dir * lu * leafLen * 0.98;
            const ly = y - lu * leafLen * 0.85 + lu * lu * 25 * scaleAll;
            const lc = mixColor([36, 84, 40], [166, 226, 124], lu);
            const ch = lu > 0.78 ? '.' : lu > 0.42 ? '/' : 'i';
            drawChar(lx, ly, ch, lc, 0.88 - lu * 0.22, 8);
          }
        }
      }
    };

    const drawStemAndLeaves = (baseX, baseY, flower, growT, sway, scaleAll) => {
      const endX = baseX + (flower.x + sway * (12 + flower.depth * 3)) * scaleAll;
      const endY = baseY + flower.y * scaleAll;
      const ctrlX = baseX + flower.x * 0.24 * scaleAll + sway * 7;
      const ctrlY = baseY + flower.y * 0.52 * scaleAll;
      drawStemCurve(baseX, baseY, ctrlX, ctrlY, endX, endY, flower.depth, growT, scaleAll);
    };

    const drawLily = (cx, cy, flower, bloomT, scaleAll) => {
      if (bloomT <= 0.01) return;
      const pal = PINK_PALETTES[flower.palette];
      const petalCount = 6;
      const maxLen = 80 * flower.scale * scaleAll * easeOutCubic(bloomT);

      if (bloomT < 0.22) {
        const budR = 15 * scaleAll * (bloomT / 0.22);
        for (let r = 0; r < budR; r += cell * 0.8) {
          for (let a = 0; a < Math.PI * 2; a += 0.65) {
            drawChar(
              cx + Math.cos(a) * r * 0.7,
              cy + Math.sin(a) * r,
              ':',
              mixColor(pal.core, pal.mid, r / budR),
              0.92,
              9
            );
          }
        }
        return;
      }

      for (let p = 0; p < petalCount; p += 1) {
        const layerOffset = p % 2 === 0 ? 0.04 : 0.16;
        const baseAngle = (p / petalCount) * Math.PI * 2 - Math.PI / 2 + flower.tilt;
        const len = maxLen * (p % 2 === 0 ? 1.0 : 0.88);
        const maxWidth = len * (0.3 + 0.08 * bloomT);
        const lenSteps = Math.max(8, Math.floor(len / (cell * 0.85)));

        for (let i = 1; i <= lenSteps; i += 1) {
          const u = i / lenSteps;
          const arch = Math.sin(u * Math.PI * 0.9) * (p % 2 === 0 ? 0.06 : -0.06);
          const angle = baseAngle + arch;
          const width = Math.sin(Math.pow(u, 0.7) * Math.PI) * maxWidth;
          const wSteps = Math.max(1, Math.floor(width / (cell * 0.9)));

          for (let j = -wSteps; j <= wSteps; j += 1) {
            const v = wSteps === 0 ? 0 : j / wSteps;
            const dist = u * len;
            const px = cx + Math.cos(angle) * dist - Math.sin(angle) * (v * width * 0.95);
            const py = cy + Math.sin(angle) * dist + Math.cos(angle) * (v * width * 0.95);

            const density = clamp(1 - Math.abs(v) * 0.62 - Math.pow(u, 2.2) * 0.34 + layerOffset);
            const charIdx = clamp(
              Math.floor(density * (ASCII_CHARS.length - 1)),
              0,
              ASCII_CHARS.length - 1
            );
            const ch = ASCII_CHARS[charIdx];

            let col;
            if (Math.abs(v) < 0.16 && u > 0.14 && u < 0.86) {
              col = mixColor(pal.tip, pal.edge, 0.72);
            } else if (u < 0.28) {
              col = mixColor(pal.core, pal.mid, u / 0.28);
            } else if (u < 0.75) {
              col = mixColor(pal.mid, pal.tip, (u - 0.28) / 0.47);
            } else {
              col = mixColor(pal.tip, pal.edge, (u - 0.75) / 0.25);
            }

            drawChar(px, py, ch, col, 0.95, 9);
          }
        }
      }

      if (bloomT > 0.35) {
        const stT = clamp((bloomT - 0.35) / 0.65);
        for (let s = 0; s < 5; s += 1) {
          const sa = (s / 5) * Math.PI * 2 + flower.tilt;
          const slen = 23 * flower.scale * scaleAll * stT;
          const sx = cx + Math.cos(sa) * slen;
          const sy = cy + Math.sin(sa) * slen;
          drawChar((cx + sx) * 0.5, (cy + sy) * 0.5, ':', '#fce7f3', 0.88, 8);
          drawChar(sx, sy, '*', '#fde68a', 1, 10);
        }
        drawChar(cx, cy, '@', '#fff1f2', 1, 9);
      }
    };

    const drawRibbonTail = (history, rgb, alpha, maxWidth) => {
      if (history.length < 2) return;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.shadowColor = `rgba(${rgb}, 0.85)`;
      ctx.shadowBlur = 10;

      for (let i = 1; i < history.length; i += 1) {
        const ratio = i / history.length;
        const p0 = history[i - 1];
        const p1 = history[i];
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.strokeStyle = `rgba(${rgb}, ${clamp(ratio * ratio * 0.65 * alpha)})`;
        ctx.lineWidth = Math.max(0.8, ratio * maxWidth);
        ctx.stroke();
      }

      ctx.restore();
    };

    const drawButterfly = (x, y, rotation, flapValue, bf, alpha, scaleAll) => {
      const s = 18 * bf.scale * scaleAll;

      ctx.save();
      ctx.globalAlpha = clamp(alpha);
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.shadowColor = bf.glowColor;
      ctx.shadowBlur = 14;

      [-1, 1].forEach((side) => {
        ctx.save();
        ctx.scale(side * flapValue, 1);

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(s * 0.9, -s * 1.15, s * 1.55, -s * 0.55, s * 0.95, s * 0.08);
        ctx.closePath();
        const topGrad = ctx.createRadialGradient(
          s * 0.4,
          -s * 0.3,
          s * 0.1,
          s * 0.6,
          -s * 0.4,
          s * 1.1
        );
        topGrad.addColorStop(0, bf.wingHighlight);
        topGrad.addColorStop(0.45, bf.wingOuter);
        topGrad.addColorStop(1, bf.wingInner);
        ctx.fillStyle = topGrad;
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(0, s * 0.05);
        ctx.bezierCurveTo(s * 0.9, s * 0.05, s * 0.95, s * 0.85, s * 0.28, s * 0.72);
        ctx.closePath();
        ctx.fillStyle = bf.wingOuter;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(s * 0.62, -s * 0.42, s * 0.14, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
        ctx.fill();

        ctx.restore();
      });

      ctx.shadowBlur = 4;
      ctx.fillStyle = bf.bodyColor;
      ctx.beginPath();
      ctx.ellipse(0, s * 0.12, s * 0.1, s * 0.42, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = bf.bodyColor;
      ctx.lineWidth = Math.max(1, s * 0.055);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-s * 0.04, -s * 0.25);
      ctx.quadraticCurveTo(-s * 0.25, -s * 0.65, -s * 0.36, -s * 0.58);
      ctx.moveTo(s * 0.04, -s * 0.25);
      ctx.quadraticCurveTo(s * 0.25, -s * 0.65, s * 0.36, -s * 0.58);
      ctx.stroke();

      ctx.restore();
    };

    const render = (now) => {
      const t = (now - startTime) / 1000;
      const dt = Math.min((now - lastTime) / 16.67, 2.5);
      lastTime = now;
      const w = window.innerWidth;
      const h = window.innerHeight;

      pointerRef.current.x = lerp(pointerRef.current.x, pointerRef.current.targetX, 0.05);
      pointerRef.current.y = lerp(pointerRef.current.y, pointerRef.current.targetY, 0.05);

      ctx.globalAlpha = 1;
      ctx.fillStyle = '#060308';
      ctx.fillRect(0, 0, w, h);

      const glowCenterX = w * 0.5 + pointerRef.current.x * 24;
      const glowCenterY = h * 0.5 + pointerRef.current.y * 14;
      const bgGlow = ctx.createRadialGradient(
        glowCenterX,
        glowCenterY,
        24,
        glowCenterX,
        glowCenterY,
        Math.min(w, h) * 0.68
      );
      bgGlow.addColorStop(0, 'rgba(236, 72, 153, 0.28)');
      bgGlow.addColorStop(0.45, 'rgba(131, 24, 67, 0.12)');
      bgGlow.addColorStop(1, 'rgba(6, 3, 8, 0)');
      ctx.fillStyle = bgGlow;
      ctx.fillRect(0, 0, w, h);

      STARS.forEach((st) => {
        const twinkle = 0.2 + 0.8 * Math.abs(Math.sin(t * st.speed + st.phase));
        drawChar(st.x * w, st.y * h, st.char, '#fbcfe8', twinkle * 0.58, st.size);
      });

      const scaleAll = Math.min(w / 680, h / 820, 1.08);
      const baseX = w * 0.5 + pointerRef.current.x * 16;
      const baseY = h * 0.99 + pointerRef.current.y * 6;
      const sway = Math.sin(t * 1.05) * 0.72 + pointerRef.current.x * 0.9;

      const sorted = [...FLOWERS].sort((a, b) => a.depth - b.depth);

      sorted.forEach((f) => {
        const growT = easeOutCubic((t - 0.15) / 2.65);
        drawStemAndLeaves(baseX, baseY, f, growT, sway, scaleAll);
      });

      if (w >= 760) {
        SIDE_FLOWERS.forEach((sf) => {
          const growT = easeOutCubic((t - 0.35) / 2.55);
          const sx = w * sf.baseXFactor + pointerRef.current.x * 8;
          const sy = h * 1.02;
          const cx = w * sf.ctrlXFactor + sway * 10;
          const cy = h * ((sf.endYFactor + 1.02) * 0.52);
          const ex = w * sf.endXFactor + sway * 14 * scaleAll;
          const ey = h * sf.endYFactor + pointerRef.current.y * 5;
          drawStemCurve(sx, sy, cx, cy, ex, ey, sf.depth, growT, scaleAll * 0.95);
        });
      }

      if (t > 1.1) {
        const ribbonAlpha = clamp((t - 1.1) / 1.1);
        const ry = baseY - 108 * scaleAll;
        for (let rx = -28; rx <= 28; rx += cell) {
          drawChar(baseX + rx * scaleAll * 0.72, ry, '=', '#f472b6', ribbonAlpha * 0.92, 9);
          drawChar(baseX + rx * scaleAll * 0.6, ry + cell, '~', '#fbcfe8', ribbonAlpha * 0.86, 8);
        }
        drawChar(baseX, ry, 'X', '#fff1f2', ribbonAlpha, 10);
      }

      ctx.save();
      ctx.shadowColor = 'rgba(244, 114, 182, 0.5)';
      ctx.shadowBlur = 12;
      sorted.forEach((f) => {
        const bloomT = clamp((t - (1.85 + f.delay * 1.45)) / 2.25);
        const fx = baseX + (f.x + sway * (12 + f.depth * 3)) * scaleAll;
        const fy = baseY + f.y * scaleAll;
        drawLily(fx, fy, f, bloomT, scaleAll);
      });

      if (w >= 760) {
        SIDE_FLOWERS.forEach((sf) => {
          const bloomT = clamp((t - (2.15 + sf.delay * 1.35)) / 2.15);
          const fx = w * sf.endXFactor + sway * 14 * scaleAll;
          const fy = h * sf.endYFactor + pointerRef.current.y * 5;
          drawLily(fx, fy, sf, bloomT, scaleAll * 0.92);
        });
      }
      ctx.restore();

      butterflyTrailsRef.current = butterflyTrailsRef.current.filter((tr) => tr.life > 0.02);
      butterflyTrailsRef.current.forEach((tr) => {
        tr.y += tr.vy * dt;
        tr.life -= 0.024 * dt;
        drawChar(tr.x, tr.y, tr.char, tr.color, tr.life * 0.88, 8);
      });

      if (t > 2.2) {
        const bfAlpha = clamp((t - 2.2) / 1.4);
        const emitTrail = now - lastTrailTime > 55;
        if (emitTrail) lastTrailTime = now;

        BUTTERFLIES.forEach((bf, idx) => {
          const angle = t * bf.speed + bf.phase;
          const x = baseX + Math.sin(angle) * bf.radiusX * scaleAll;
          const y =
            baseY +
            (bf.centerOffsetY +
              Math.sin(angle * 2) * bf.radiusY * 0.45 +
              Math.cos(t * 2.4 + bf.phase) * 14) *
              scaleAll;

          const vx = Math.cos(angle) * bf.speed * 5;
          const vy = Math.cos(angle * 2) * bf.speed * 2;

          const hist = ribbonHistoriesRef.current[idx];
          hist.push({ x, y });
          if (hist.length > 22) hist.shift();
          drawRibbonTail(hist, bf.trailColor, bfAlpha, 4.2 * bf.scale * scaleAll);

          if (emitTrail && idx % 3 === Math.floor(now / 70) % 3) {
            butterflyTrailsRef.current.push({
              x: x + (Math.random() - 0.5) * 6,
              y: y + (Math.random() - 0.5) * 6,
              vy: 0.25 + Math.random() * 0.2,
              life: 0.85,
              color: '#fbcfe8',
              char: Math.random() > 0.5 ? '·' : '˚',
            });
          }

          const flap = 0.24 + 0.76 * Math.abs(Math.sin(t * bf.flapSpeed + bf.phase));
          const tilt = clamp(vx * 0.08, -0.35, 0.35) + vy * 0.03;
          drawButterfly(x, y, tilt, flap, bf, bfAlpha, scaleAll);
        });

        FREE_BLUE_BUTTERFLIES.forEach((bf, idx) => {
          const st = freeStatesRef.current[idx];
          if (!st) return;

          const dx = st.targetX - st.x;
          const dy = st.targetY - st.y;
          const dist = Math.hypot(dx, dy) || 1;

          if (dist < 110 || t > st.nextTurn) {
            const padX = Math.max(60, w * 0.08);
            const padY = Math.max(110, h * 0.14);
            st.targetX = padX + Math.random() * Math.max(80, w - padX * 2);
            st.targetY = padY + Math.random() * Math.max(80, h - padY * 1.85);
            st.nextTurn = t + 1.8 + Math.random() * 2.1;
          }

          const glideWave = Math.sin(t * 0.85 + bf.glidePhase);
          const isGliding = glideWave > 0.78;
          const flapRate = isGliding
            ? bf.flapSpeed * 0.35
            : bf.flapSpeed * (0.9 + 0.3 * Math.sin(t * 1.9 + st.seed));
          st.flapAngle += flapRate * 0.016 * dt;
          const flap = isGliding
            ? 0.85 + 0.1 * Math.sin(st.flapAngle)
            : 0.18 + 0.82 * Math.abs(Math.sin(st.flapAngle));

          const steerStrength = isGliding ? 0.055 : 0.095;
          const desiredVx = (dx / dist) * bf.maxSpeed;
          const desiredVy = (dy / dist) * bf.maxSpeed;

          st.vx += (desiredVx - st.vx) * steerStrength * dt;
          st.vy += (desiredVy - st.vy) * steerStrength * dt;

          const flutterX = Math.sin(t * 3.4 + st.seed) * 0.11 * dt;
          const flutterLift = (isGliding ? 0.03 : (0.5 - flap) * 0.28) * dt;
          st.vx += flutterX;
          st.vy += flutterLift + Math.cos(t * 2.6 + st.seed) * 0.07 * dt;

          const speed = Math.hypot(st.vx, st.vy) || 1;
          const minS = bf.maxSpeed * 0.58;
          const maxS = isGliding ? bf.maxSpeed * 0.95 : bf.maxSpeed * 1.25;
          if (speed > maxS) {
            st.vx = (st.vx / speed) * maxS;
            st.vy = (st.vy / speed) * maxS;
          } else if (speed < minS) {
            st.vx = (st.vx / speed) * minS;
            st.vy = (st.vy / speed) * minS;
          }

          st.x += st.vx * dt;
          st.y += st.vy * dt;

          const targetAngle = Math.atan2(st.vy, st.vx) + Math.PI * 0.5;
          let angleDiff = targetAngle - st.angle;
          while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
          while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;
          st.angle += angleDiff * Math.min(1, 0.15 * dt);

          const hist = freeRibbonHistoriesRef.current[idx];
          hist.push({ x: st.x, y: st.y });
          if (hist.length > 36) hist.shift();
          drawRibbonTail(hist, bf.trailColor, bfAlpha, 4.8 * bf.scale * scaleAll);

          if (emitTrail) {
            butterflyTrailsRef.current.push({
              x: st.x + (Math.random() - 0.5) * 8,
              y: st.y + (Math.random() - 0.5) * 8,
              vy: 0.2 + Math.random() * 0.25,
              life: 0.92,
              color: '#bae6fd',
              char: Math.random() > 0.45 ? '·' : '*',
            });
          }

          drawButterfly(st.x, st.y, st.angle, flap, bf, bfAlpha, scaleAll);
        });
      }

      if (t > 2.6) {
        const driftAlpha = clamp((t - 2.6) / 1.5);
        DRIFT_PETALS.forEach((pt) => {
          const py = ((pt.y + t * pt.speedY) % 1) * h;
          const px = (pt.x + Math.sin(t * 0.8 + pt.phase) * pt.drift) * w;
          const pulse = 0.35 + 0.65 * Math.abs(Math.sin(t * 1.4 + pt.phase));
          drawChar(px, py, pt.char, '#f9a8d4', pulse * driftAlpha * 0.75, 10);
        });
      }

      drawAsciiLettering(t);

      burstsRef.current = burstsRef.current.filter((b) => b.life > 0.02);
      burstsRef.current.forEach((b) => {
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.vy += 0.04 * dt;
        b.life -= 0.02 * dt;
        drawChar(b.x, b.y, b.char, b.color, b.life, 11);
      });

      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerdown', handleClick);
    };
  }, [replayKey]);

  return (
    <main className="relative w-screen h-screen bg-[#060308] overflow-hidden select-none">
      <audio
        ref={audioRef}
        autoPlay
        loop
        playsInline
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      >
        <source src="/Cause%20You%20Have%20To.mpeg" type="audio/mpeg" />
      </audio>

      <canvas ref={canvasRef} className="w-full h-full block cursor-pointer" />

      <div className="fixed bottom-5 right-5 flex items-center gap-2 z-10">
        <button
          type="button"
          onClick={() => setReplayKey((k) => k + 1)}
          aria-label="Replay"
          className="p-2.5 rounded-full bg-[#ec4899]/20 hover:bg-[#ec4899]/35 backdrop-blur-md border border-[#f472b6]/40 text-[#fce7f3] transition cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={toggleMusic}
          aria-label="Toggle music"
          className={`p-2.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-[#f472b6]/35 text-[#fce7f3] transition cursor-pointer ${
            !isPlaying ? 'animate-pulse' : ''
          }`}
        >
          {isPlaying ? (
            <Volume2 className="w-4 h-4 text-[#f9a8d4]" />
          ) : (
            <VolumeX className="w-4 h-4 text-[#fbcfe8]/70" />
          )}
        </button>
      </div>
    </main>
  );
}