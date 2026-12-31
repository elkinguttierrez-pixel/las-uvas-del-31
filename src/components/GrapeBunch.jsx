import { memo, useEffect, useMemo, useRef, useState } from 'react';

// Classic 2-4-3-2-1 grape cluster geometry (12 grapes total)
const GRAPE_LAYOUT = [
  { id: 0, x: 38.5, y: 23.5, z: 3, delay: '0s' },
  { id: 1, x: 61.5, y: 23.5, z: 3, delay: '0.25s' },
  { id: 2, x: 22.5, y: 38.5, z: 4, delay: '0.1s' },
  { id: 3, x: 40.5, y: 37.5, z: 5, delay: '0.4s' },
  { id: 4, x: 59.5, y: 37.5, z: 5, delay: '0.2s' },
  { id: 5, x: 77.5, y: 38.5, z: 4, delay: '0.5s' },
  { id: 6, x: 31.5, y: 54.0, z: 6, delay: '0.15s' },
  { id: 7, x: 50.0, y: 53.0, z: 7, delay: '0.35s' },
  { id: 8, x: 68.5, y: 54.0, z: 6, delay: '0.55s' },
  { id: 9, x: 40.5, y: 69.5, z: 8, delay: '0.3s' },
  { id: 10, x: 59.5, y: 69.5, z: 8, delay: '0.45s' },
  { id: 11, x: 50.0, y: 84.5, z: 9, delay: '0.6s' }
];

function GrapeBunch({
  pluckedIds,
  grapeColor,
  disabled,
  nextNumber,
  onPluck
}) {
  const [dragging, setDragging] = useState(null); // { id, dx, dy }
  const [poppingId, setPoppingId] = useState(null);
  const [sparks, setSparks] = useState([]);
  const startRef = useRef(null);
  const timersRef = useRef(new Set());

  const pluckedSet = useMemo(() => new Set(pluckedIds), [pluckedIds]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((id) => clearTimeout(id));
      timers.clear();
    };
  }, []);

  const schedule = (fn, ms) => {
    const id = setTimeout(() => {
      timersRef.current.delete(id);
      fn();
    }, ms);
    timersRef.current.add(id);
  };

  const spawnSparks = (xPercent, yPercent) => {
    const batchId = Date.now() + Math.random();
    const colors =
      grapeColor === 'green'
        ? ['#9bff9c', '#ffe49e', '#5ef2b6', '#ffffff']
        : ['#e6a8ff', '#ffe49e', '#ff85d0', '#ffffff'];

    const newSparks = Array.from({ length: 12 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 12 + (Math.random() - 0.5) * 0.4;
      const dist = 36 + Math.random() * 44;
      return {
        key: `${batchId}-${i}`,
        x: xPercent,
        y: yPercent,
        tx: Math.cos(angle) * dist,
        ty: Math.sin(angle) * dist,
        color: colors[i % colors.length],
        size: 5 + Math.random() * 5
      };
    });

    setSparks((prev) => [...prev, ...newSparks]);
    schedule(() => {
      setSparks((prev) => prev.filter((s) => !s.key.startsWith(`${batchId}-`)));
    }, 650);
  };

  const triggerPluck = (grape) => {
    if (disabled || pluckedSet.has(grape.id) || poppingId !== null) return;
    setPoppingId(grape.id);
    spawnSparks(grape.x, grape.y);
    schedule(() => {
      setPoppingId(null);
      onPluck(grape.id);
    }, 170);
  };

  const handlePointerDown = (e, grape) => {
    if (disabled || pluckedSet.has(grape.id) || poppingId !== null) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    startRef.current = {
      id: grape.id,
      clientX: e.clientX,
      clientY: e.clientY,
      moved: false
    };
    setDragging({ id: grape.id, dx: 0, dy: 0 });
  };

  const handlePointerMove = (e, grape) => {
    if (!startRef.current || startRef.current.id !== grape.id) return;
    const rawDx = e.clientX - startRef.current.clientX;
    const rawDy = e.clientY - startRef.current.clientY;
    const dist = Math.hypot(rawDx, rawDy);
    if (dist > 6) startRef.current.moved = true;

    // Elastic pull limit
    const clamp = (v, lim) => Math.max(-lim, Math.min(lim, v));
    setDragging({
      id: grape.id,
      dx: clamp(rawDx * 0.65, 28),
      dy: clamp(rawDy * 0.75, 42)
    });

    // If pulled downward decisively, pluck immediately for tactile satisfaction
    if (rawDy > 34 || dist > 48) {
      startRef.current = null;
      setDragging(null);
      triggerPluck(grape);
    }
  };

  const handlePointerUp = (e, grape) => {
    if (!startRef.current || startRef.current.id !== grape.id) return;
    const wasTap = !startRef.current.moved;
    const dy = e.clientY - startRef.current.clientY;
    startRef.current = null;
    setDragging(null);

    if (wasTap || dy > 16) {
      triggerPluck(grape);
    }
  };

  const handlePointerCancel = () => {
    startRef.current = null;
    setDragging(null);
  };

  const remaining = 12 - pluckedIds.length;

  return (
    <div className="bunch-stage">
      <div className={`bunch-sway ${remaining <= 3 ? 'bunch-sway--light' : ''}`}>
        {/* Wooden vine stem, tendrils & leaves */}
        <svg
          className="bunch-vine-svg"
          viewBox="0 0 320 340"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="stemGrad" x1="160" y1="8" x2="160" y2="115" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#9c7350" />
              <stop offset="100%" stopColor="#5a3c25" />
            </linearGradient>
            <linearGradient id="leafMain" x1="160" y1="22" x2="256" y2="80" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#5de098" />
              <stop offset="100%" stopColor="#1b6b46" />
            </linearGradient>
            <linearGradient id="leafLeft" x1="158" y1="30" x2="72" y2="76" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#48c784" />
              <stop offset="100%" stopColor="#17573a" />
            </linearGradient>
          </defs>

          {/* Main vertical vine stem */}
          <path
            d="M162 6 C161 28 160 48 160 72"
            stroke="url(#stemGrad)"
            strokeWidth="10"
            strokeLinecap="round"
          />
          {/* Subtle inner branches visible as grapes get plucked */}
          <path
            d="M160 66 L124 90 M160 66 L196 90 M160 72 L160 220 M160 112 L94 134 M160 112 L226 134 M160 158 L112 184 M160 158 L208 184 M160 202 L134 236 M160 202 L186 236"
            stroke="#5a3f2d"
            strokeWidth="4.5"
            strokeLinecap="round"
            opacity="0.65"
          />
          {/* Curled tendril */}
          <path
            d="M160 36 C140 16 112 14 104 32 C98 44 114 52 122 42 C128 34 118 26 111 31"
            stroke="#6ad494"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
            opacity="0.85"
          />
          {/* Left leaf */}
          <path
            d="M154 54 C132 32 88 26 70 52 C88 74 128 74 154 54 Z"
            fill="url(#leafLeft)"
          />
          <path
            d="M150 54 C126 52 102 52 80 53"
            stroke="#8ef2b8"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.55"
          />
          {/* Right leaf */}
          <path
            d="M164 52 C192 24 238 22 254 52 C232 76 190 74 164 52 Z"
            fill="url(#leafMain)"
          />
          <path
            d="M168 52 C194 49 218 48 242 52"
            stroke="#9ef7c4"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.6"
          />
        </svg>

        {/* Sparkle bursts */}
        {sparks.map((s) => (
          <span
            key={s.key}
            className="pluck-spark"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              background: s.color,
              '--tx': `${s.tx}px`,
              '--ty': `${s.ty}px`
            }}
          />
        ))}

        {/* The 12 interactive grapes */}
        {GRAPE_LAYOUT.map((grape) => {
          if (pluckedSet.has(grape.id)) return null;

          const isPopping = poppingId === grape.id;
          const isDragging = dragging && dragging.id === grape.id;

          return (
            <button
              key={grape.id}
              type="button"
              className={`grape-orb grape-orb--${grapeColor} ${isPopping ? 'grape-orb--pop' : ''} ${
                isDragging ? 'grape-orb--dragging' : ''
              }`}
              style={{
                left: `${grape.x}%`,
                top: `${grape.y}%`,
                zIndex: isDragging ? 30 : grape.z,
                animationDelay: grape.delay,
                transform: isDragging
                  ? `translate(calc(-50% + ${dragging.dx}px), calc(-50% + ${dragging.dy}px)) scale(1.12)`
                  : undefined
              }}
              onPointerDown={(e) => handlePointerDown(e, grape)}
              onPointerMove={(e) => handlePointerMove(e, grape)}
              onPointerUp={(e) => handlePointerUp(e, grape)}
              onPointerCancel={handlePointerCancel}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  triggerPluck(grape);
                }
              }}
              disabled={disabled}
              aria-label={`Coger uva para el deseo número ${nextNumber}`}
            >
              <span className="grape-orb__shine" />
              <span className="grape-orb__rim" />
              <span className="grape-orb__sparkle" />
            </button>
          );
        })}
      </div>

      <p className="bunch-hint">
        {remaining === 12
          ? 'Toca o hala cualquier uva del racimo'
          : remaining === 1
            ? '¡Última uva! Pide tu deseo más grande'
            : `Te quedan ${remaining} uvas · Toca o hala una`}
      </p>
    </div>
  );
}

export default memo(GrapeBunch);
