// Configuration & Constants
const TOTAL_FRAMES = 300;
const FRAME_PATH = (index) => `./frames/ezgif-frame-${String(index).padStart(3, '0')}.jpg`;

// DOM Elements
const canvas = document.getElementById('animation-canvas');
const ctx = canvas ? canvas.getContext('2d') : null;
const preloader = document.getElementById('preloader');

// State Variables
const images = [];
let loadedCount = 0;
let currentFrameIndex = 1;
let animReqId = null;

// 1. Preload All 300 Frames
function preloadImages() {
  return new Promise((resolve) => {
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = FRAME_PATH(i);
      img.onload = () => {
        loadedCount++;
        if (loadedCount === TOTAL_FRAMES) {
          if (preloader) preloader.classList.add('hidden');
          resolve();
        }
      };
      img.onerror = () => {
        // Fallback for load errors
        loadedCount++;
        if (loadedCount === TOTAL_FRAMES) {
          if (preloader) preloader.classList.add('hidden');
          resolve();
        }
      };
      images[i] = img;
    }
  });
}

// 2. Canvas Resize & Full Screen Render
function resizeCanvas() {
  if (!canvas || !ctx) return;
  const dpr = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  renderFrame(Math.round(currentFrameIndex));
}

function renderFrame(index) {
  if (!canvas || !ctx) return;
  const img = images[index];
  if (!img || !img.complete) return;

  const cWidth = canvas.width;
  const cHeight = canvas.height;

  ctx.clearRect(0, 0, cWidth, cHeight);

  // Full Page COVER Mode
  const hRatio = cWidth / img.width;
  const vRatio = cHeight / img.height;
  const ratio = Math.max(hRatio, vRatio);

  const centerShift_x = (cWidth - img.width * ratio) / 2;
  const centerShift_y = (cHeight - img.height * ratio) / 2;

  ctx.drawImage(
    img,
    0,
    0,
    img.width,
    img.height,
    centerShift_x,
    centerShift_y,
    img.width * ratio,
    img.height * ratio
  );
}

// 3. Automatic Continuous Loop Engine
function startAutoAnimation() {
  let lastTime = performance.now();
  const fps = 30;
  const interval = 1000 / fps;

  function loop(now) {
    if (now - lastTime >= interval) {
      lastTime = now;
      currentFrameIndex++;
      if (currentFrameIndex > TOTAL_FRAMES) {
        currentFrameIndex = 1;
      }
      renderFrame(currentFrameIndex);
    }
    animReqId = requestAnimationFrame(loop);
  }

  animReqId = requestAnimationFrame(loop);
}

if (canvas) {
  window.addEventListener('resize', resizeCanvas);

  async function init() {
    await preloadImages();
    resizeCanvas();
    startAutoAnimation();
  }

  init();
}
