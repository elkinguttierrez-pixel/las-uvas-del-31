import { memo } from 'react';
import GrapeBunch from './GrapeBunch';
import { MONTHS, QUICK_WISHES } from '../utils/oracle';

const TOTAL_TIMED_MS = 36000;

function RitualScreen({
  gameMode,
  timedPhase,
  currentChime,
  chimePulseKey,
  timeLeftMs,
  results,
  pluckedIds,
  grapeColor,
  soundEnabled,
  playerName,
  wishInput,
  activeOracle,
  lastFlashResult,
  onGoHome,
  onToggleColor,
  onToggleSound,
  onRestart,
  onPluck,
  onChangeWish,
  onToggleQuickWish
}) {
  const nextGrapeNumber = results.length + 1;
  const currentMonth = MONTHS[Math.min(results.length, 11)];
  const isTimedActive = gameMode === 'timed' && timedPhase === 'running';
  const timeProgressPct = Math.max(0, Math.min(100, (timeLeftMs / TOTAL_TIMED_MS) * 100));
  const secondsLeftDisplay = (timeLeftMs / 1000).toFixed(1);
  const paceDelta = results.length - currentChime;
  const trimmedName = playerName.trim();

  return (
    <section className="ritual-screen screen-enter">
      {/* Header + 12-month progress tracker */}
      <header className="ritual-header">
        <div className="ritual-header-row">
          <div className="ritual-title-group">
            <span className="ritual-step-kicker">
              {gameMode === 'timed'
                ? `🔔 CAMPANADA ${Math.max(currentChime, 1)} DE 12 · ${currentMonth.name.toUpperCase()}`
                : `UVA ${Math.min(nextGrapeNumber, 12)} DE 12 · ${currentMonth.name.toUpperCase()}`}
            </span>
            <h2 className="ritual-month-vibe">{currentMonth.vibe}</h2>
          </div>

          <div className="ritual-controls">
            <button
              type="button"
              className="icon-pill"
              onClick={onGoHome}
              aria-label="Volver al inicio"
              title="Volver al inicio"
            >
              🏠
            </button>
            <button
              type="button"
              className="icon-pill"
              onClick={onToggleColor}
              aria-label="Cambiar color de uvas"
              title="Cambiar entre uvas moradas y verdes"
            >
              <span className={`mini-dot mini-dot--${grapeColor}`} />
            </button>
            <button
              type="button"
              className="icon-pill"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Silenciar sonido' : 'Activar sonido'}
            >
              {soundEnabled ? '🔊' : '🔇'}
            </button>
            {(results.length > 0 || gameMode === 'timed') && (
              <button
                type="button"
                className="icon-pill"
                onClick={onRestart}
                aria-label="Reiniciar racimo"
                title="Reiniciar"
              >
                ↺
              </button>
            )}
          </div>
        </div>

        {/* Timed 12 Campanadas Live Bell Bar */}
        {gameMode === 'timed' && (
          <div
            className={`chime-hud ${timeLeftMs <= 9000 && isTimedActive ? 'chime-hud--urgent' : ''}`}
          >
            <div className="chime-hud-top">
              <div className="chime-bell-group">
                <span
                  key={chimePulseKey}
                  className={`chime-bell-icon ${isTimedActive ? 'chime-bell-icon--ring' : ''}`}
                >
                  🔔
                </span>
                <span className="chime-bell-label">
                  {timedPhase === 'prep'
                    ? 'Atención a los cuartos...'
                    : isTimedActive
                      ? `¡DONG! Campanada ${currentChime}`
                      : '¡Fin de las campanadas!'}
                </span>
              </div>
              <div className="chime-hud-metrics">
                {isTimedActive && (
                  <span
                    className={`pace-pill ${
                      paceDelta < -1
                        ? 'pace-pill--behind'
                        : paceDelta >= 0
                          ? 'pace-pill--good'
                          : 'pace-pill--warn'
                    }`}
                  >
                    {paceDelta < -1
                      ? '🔥 ¡Acelera!'
                      : paceDelta >= 0
                        ? '⚡ ¡Al ritmo!'
                        : '🍇 ¡Coge uva!'}
                  </span>
                )}
                <span className="chime-timer">{secondsLeftDisplay}s</span>
              </div>
            </div>
            <div className="chime-bar-track">
              <div
                className="chime-bar-fill"
                style={{ width: `${timeProgressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* 12 month slots */}
        <div className="months-strip" aria-label="Progreso de las 12 uvas">
          {MONTHS.map((m, idx) => {
            const res = results[idx];
            const isCurrent = idx === results.length;
            const isBellReached = gameMode === 'timed' && idx + 1 === currentChime && !res;
            return (
              <div
                key={m.short}
                className={`month-node ${res ? 'month-node--done' : ''} ${
                  isCurrent ? 'month-node--current' : ''
                } ${isBellReached ? 'month-node--bell' : ''}`}
                style={
                  res
                    ? {
                        borderColor: `${res.tier.color}aa`,
                        backgroundColor: `${res.tier.color}26`,
                        color: res.tier.color
                      }
                    : undefined
                }
                title={
                  res
                    ? `${m.name}: ${res.probability}%`
                    : `${m.name} (pendiente)`
                }
              >
                <span className="month-node__txt">
                  {res ? `${res.probability}` : m.short[0]}
                </span>
              </div>
            );
          })}
        </div>
      </header>

      {/* Interactive hanging grape bunch */}
      <GrapeBunch
        pluckedIds={pluckedIds}
        grapeColor={grapeColor}
        disabled={
          gameMode === 'free'
            ? Boolean(activeOracle)
            : timedPhase !== 'running'
        }
        nextNumber={nextGrapeNumber}
        onPluck={onPluck}
      />

      {/* Bottom Dock: Live Oracle Flash Card (Timed) OR Wish Input Dock (Free) */}
      {gameMode === 'timed' ? (
        <footer className="wish-dock wish-dock--timed">
          {lastFlashResult ? (
            <div key={lastFlashResult.flashId} className="flash-oracle">
              <div className="flash-oracle__top">
                <span className="flash-oracle__meta">
                  Uva #{lastFlashResult.grapeNumber} · {lastFlashResult.month}
                </span>
                <span
                  className="flash-oracle__pct"
                  style={{
                    color: lastFlashResult.tier.color,
                    borderColor: `${lastFlashResult.tier.color}66`,
                    backgroundColor: `${lastFlashResult.tier.color}1e`
                  }}
                >
                  {lastFlashResult.probability}% · {lastFlashResult.tier.badge}
                </span>
              </div>
              <p className="flash-oracle__msg">{lastFlashResult.message}</p>
            </div>
          ) : (
            <div className="flash-oracle flash-oracle--idle">
              <p className="flash-oracle__msg">
                🔔 ¡Pide tu deseo y coge 1 uva por campanada! Aquí verás al instante la
                probabilidad de cada deseo.
              </p>
            </div>
          )}

          <div
            className="quick-chips"
            role="list"
            aria-label="Deseo rápido para la siguiente uva"
          >
            {QUICK_WISHES.map((chip) => {
              const selected = wishInput === chip.text;
              return (
                <button
                  key={chip.label}
                  type="button"
                  className={`quick-chip ${selected ? 'quick-chip--active' : ''}`}
                  onClick={() => onToggleQuickWish(chip.text)}
                  disabled={timedPhase !== 'running'}
                >
                  <span>{chip.emoji}</span>
                  <span>{chip.label}</span>
                </button>
              );
            })}
          </div>
        </footer>
      ) : (
        <footer className="wish-dock">
          <div className="wish-input-wrap">
            <span className="wish-input-icon" aria-hidden="true">
              ✨
            </span>
            <input
              type="text"
              className="wish-input"
              value={wishInput}
              onChange={(e) => onChangeWish(e.target.value)}
              placeholder={
                trimmedName
                  ? `${trimmedName}, tu deseo para ${currentMonth.name} (o secreto)...`
                  : `Tu deseo para ${currentMonth.name} (o déjalo secreto)...`
              }
              maxLength={85}
              disabled={Boolean(activeOracle)}
            />
            {wishInput && (
              <button
                type="button"
                className="wish-clear-btn"
                onClick={() => onChangeWish('')}
                aria-label="Borrar deseo"
              >
                ×
              </button>
            )}
          </div>

          <div className="quick-chips" role="list" aria-label="Ideas rápidas de deseos">
            {QUICK_WISHES.map((chip) => {
              const selected = wishInput === chip.text;
              return (
                <button
                  key={chip.label}
                  type="button"
                  className={`quick-chip ${selected ? 'quick-chip--active' : ''}`}
                  onClick={() => onToggleQuickWish(chip.text)}
                  disabled={Boolean(activeOracle)}
                >
                  <span>{chip.emoji}</span>
                  <span>{chip.label}</span>
                </button>
              );
            })}
          </div>
        </footer>
      )}
    </section>
  );
}

export default memo(RitualScreen);
