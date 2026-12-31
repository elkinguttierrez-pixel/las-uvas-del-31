import { memo, useEffect, useRef } from 'react';
import { playFirework, vibrate } from '../utils/sound';

const PALETTES = [
  ['#ffe49e', '#f5c76b', '#ff9f43', '#ffffff'],
  ['#e39bff', '#b762ff', '#ff74b8', '#fff0ff'],
  ['#5ef2b6', '#2ed573', '#ffe49e', '#ffffff'],
  ['#70d6ff', '#5352ed', '#ff7eb6', '#ffffff']
];

const MAX_PARTICLES = 420;

function FireworksCanvas({ active, soundEnabled, burstTrigger }) {
  const canvasRef = useRef(null);
  const soundRef = useRef(soundEnabled);
  const launchRef = useRef(null);

  useEffect(() => {
    soundRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = (canvas.width = window.innerWidth * dpr);
    let height = (canvas.height = window.innerHeight * dpr);

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.width = window.innerWidth * dpr;
      height = canvas.height = window.innerHeight * dpr;
    };
    window.addEventListener('resize', resize);

    const rockets = [];
    const particles = [];
    const timers = new Set();

    const schedule = (fn, ms) => {
      const id = setTimeout(() => {
        timers.delete(id);
        fn();
      }, ms);
      timers.add(id);
    };

    function explode(x, y, silent = false) {
      const colors = PALETTES[Math.floor(Math.random() * PALETTES.length)];
      const room = Math.max(12, MAX_PARTICLES - particles.length);
      const count = Math.min(room, 42 + Math.floor(Math.random() * 24));
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = (1.6 + Math.random() * 4.4) * dpr;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.012 + Math.random() * 0.016,
          size: (1.8 + Math.random() * 2.4) * dpr,
          color: colors[Math.floor(Math.random() * colors.length)],
          sparkle: Math.random() > 0.55
        });
      }
      if (!silent) {
        playFirework(soundRef.current);
      }
    }

    function launchRocket(targetX, targetY) {
      const startX = targetX !== undefined ? targetX : (0.15 + Math.random() * 0.7) * width;
      const goalY = targetY !== undefined ? targetY : (0.14 + Math.random() * 0.36) * height;
      rockets.push({
        x: startX,
        y: height + 10,
        vx: (Math.random() - 0.5) * 1.4 * dpr,
        vy: -(8.5 + Math.random() * 3.5) * dpr,
        goalY,
        color: '#ffe49e'
      });
    }

    launchRef.current = (clientX, clientY) => {
      if (clientX !== undefined && clientY !== undefined) {
        explode(clientX * dpr, clientY * dpr, false);
        vibrate(18);
      } else {
        launchRocket();
        schedule(() => launchRocket(), 180);
        schedule(() => launchRocket(), 360);
        vibrate([25, 40, 25]);
      }
    };

    // Initial celebratory volley
    launchRocket(width * 0.3, height * 0.24);
    schedule(() => launchRocket(width * 0.7, height * 0.22), 260);
    schedule(() => launchRocket(width * 0.5, height * 0.18), 520);

    const interval = setInterval(() => {
      if (document.visibilityState === 'visible') {
        launchRocket();
      }
    }, 1350);

    let rafId = null;
    function loop() {
      rafId = null;
      if (document.visibilityState !== 'visible') return;

      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.18)';
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.08 * dpr;

        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.5 * dpr, 0, Math.PI * 2);
        ctx.fillStyle = r.color;
        ctx.fill();

        if (r.y <= r.goalY || r.vy >= -0.8) {
          explode(r.x, r.y);
          rockets.splice(i, 1);
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.985;
        p.vy = p.vy * 0.985 + 0.065 * dpr;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        const flicker = p.sparkle ? 0.6 + Math.random() * 0.4 : 1;
        ctx.globalAlpha = Math.max(0, p.alpha * flicker);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(loop);
    }

    const startLoop = () => {
      if (rafId === null && document.visibilityState === 'visible') {
        rafId = requestAnimationFrame(loop);
      }
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        startLoop();
      } else if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    startLoop();

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', handleVisibility);
      clearInterval(interval);
      timers.forEach((id) => clearTimeout(id));
      timers.clear();
      launchRef.current = null;
      window.removeEventListener('resize', resize);
      ctx.clearRect(0, 0, width, height);
    };
  }, [active]);

  useEffect(() => {
    if (active && burstTrigger > 0 && launchRef.current) {
      launchRef.current();
    }
  }, [active, burstTrigger]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fireworks-canvas"
      aria-hidden="true"
    />
  );
}

export default memo(FireworksCanvas);
