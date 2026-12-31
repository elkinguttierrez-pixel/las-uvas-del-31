import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { playDoorOpen } from '../utils/sound';

const DOOR_SPARKLES = [
  { id: 0, left: '50%', top: '34%', tx: '-54px', ty: '-64px', delay: '0.04s', size: 7 },
  { id: 1, left: '50%', top: '42%', tx: '62px', ty: '-52px', delay: '0.08s', size: 6 },
  { id: 2, left: '50%', top: '50%', tx: '-74px', ty: '-12px', delay: '0.06s', size: 8 },
  { id: 3, left: '50%', top: '52%', tx: '76px', ty: '8px', delay: '0.1s', size: 7 },
  { id: 4, left: '50%', top: '60%', tx: '-56px', ty: '52px', delay: '0.12s', size: 6 },
  { id: 5, left: '50%', top: '64%', tx: '58px', ty: '58px', delay: '0.09s', size: 8 },
  { id: 6, left: '50%', top: '28%', tx: '12px', ty: '-78px', delay: '0.05s', size: 5 },
  { id: 7, left: '50%', top: '70%', tx: '-14px', ty: '72px', delay: '0.14s', size: 5 }
];

function EntryDoor({ timeStatus, soundEnabled, onToggleSound, onEnter }) {
  const [opening, setOpening] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleOpen = useCallback(() => {
    if (opening) return;
    setOpening(true);
    playDoorOpen(soundEnabled);
    timerRef.current = setTimeout(() => {
      onEnter();
    }, 3150);
  }, [opening, soundEnabled, onEnter]);

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleOpen();
      }
    },
    [handleOpen]
  );

  return (
    <section
      className={`door-screen ${opening ? 'door-screen--opening' : ''}`}
      aria-label="Puerta de entrada a Las 12 Uvas del 31"
    >
      <div className="top-utility-bar">
        <span
          className={`countdown-chip ${timeStatus.isFinalTenMin ? 'countdown-chip--live' : ''}`}
        >
          <span className="countdown-dot" />
          {timeStatus.topLabel}
        </span>
        <button
          type="button"
          className="icon-pill"
          onClick={onToggleSound}
          aria-label={soundEnabled ? 'Silenciar sonido' : 'Activar sonido'}
          title={soundEnabled ? 'Sonido activado' : 'Sonido desactivado'}
        >
          {soundEnabled ? '🔊' : '🔇'}
        </button>
      </div>

      <div className="door-header">
        <span className="welcome-badge">PORTAL DE AÑO NUEVO · 31 DE DIC.</span>
        <h1 className="door-title">Las 12 Uvas del 31</h1>
      </div>

      {/* Interactive 3D ornate double doorway */}
      <div className="door-stage">
        <div
          className={`door-arch ${opening ? 'door-arch--open' : ''}`}
          role="button"
          tabIndex={opening ? -1 : 0}
          onClick={handleOpen}
          onKeyDown={handleKeyDown}
          aria-label="Toca para abrir la puerta y entrar al proyecto"
          aria-disabled={opening}
        >
          {/* Golden keystone crest at top of archway */}
          <div className="door-arch__keystone" aria-hidden="true">
            <span>✦</span>
            <strong>2027</strong>
            <span>✦</span>
          </div>

          {/* Inner portal frame */}
          <div className="door-viewport">
            {/* Radiant celestial room revealed behind the doors */}
            <div className="door-portal-behind" aria-hidden="true">
              <div className="door-portal-sun" />
              <div className="door-portal-rays" />
              <div className="door-portal-emblem">
                <span className="door-portal-grapes">🍇</span>
                <span className="door-portal-text">¡Bienvenido!</span>
              </div>
            </div>

            {/* Golden sparkle burst when doors unlatch */}
            {opening && (
              <div className="door-sparkles" aria-hidden="true">
                {DOOR_SPARKLES.map((sp) => (
                  <span
                    key={sp.id}
                    className="door-sparkle-dot"
                    style={{
                      left: sp.left,
                      top: sp.top,
                      width: `${sp.size}px`,
                      height: `${sp.size}px`,
                      animationDelay: sp.delay,
                      '--tx': sp.tx,
                      '--ty': sp.ty
                    }}
                  />
                ))}
              </div>
            )}

            {/* Center light seam */}
            <div className="door-seam" aria-hidden="true" />

            {/* 3D Double Door Leaves */}
            <div className="door-leaves" aria-hidden="true">
              <div className="door-leaf door-leaf--left">
                <div className="door-panel door-panel--top">
                  <span className="door-panel__star">✦</span>
                </div>
                <div className="door-panel door-panel--bottom">
                  <span className="door-panel__star">✦</span>
                </div>
                <div className="door-crest door-crest--left">
                  <div className="door-crest__ring">
                    <span className="door-crest__glyph">12</span>
                  </div>
                </div>
                <span className="door-handle door-handle--left" />
              </div>

              <div className="door-leaf door-leaf--right">
                <div className="door-panel door-panel--top">
                  <span className="door-panel__star">✦</span>
                </div>
                <div className="door-panel door-panel--bottom">
                  <span className="door-panel__star">✦</span>
                </div>
                <div className="door-crest door-crest--right">
                  <div className="door-crest__ring">
                    <span className="door-crest__glyph">🍇</span>
                  </div>
                </div>
                <span className="door-handle door-handle--right" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="door-footer">
        <p className="door-hint">
          {opening
            ? '✨ Cruzando hacia tus 12 deseos del 2027...'
            : 'Toca la puerta o pulsa el botón para iniciar el ritual'}
        </p>
        <button
          type="button"
          className="primary-btn door-cta"
          onClick={handleOpen}
          disabled={opening}
        >
          {opening ? '✨ Abriendo la puerta...' : '🚪 Abrir la puerta'}
        </button>
      </div>
    </section>
  );
}

export default memo(EntryDoor);
