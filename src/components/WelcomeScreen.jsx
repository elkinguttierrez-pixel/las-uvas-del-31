import { memo, useRef } from 'react';

function WelcomeScreen({
  timeStatus,
  isUnlocked,
  soundEnabled,
  onToggleSound,
  playerName,
  onChangeName,
  nameError,
  gameMode,
  onChangeMode,
  grapeColor,
  onChangeColor,
  resultsCount,
  onStart,
  onStartFreshFree,
  installPrompt,
  onInstallApp
}) {
  const nameInputRef = useRef(null);

  const handleStartClick = () => {
    if (!isUnlocked) return;
    if (!playerName.trim()) {
      onStart(true);
      nameInputRef.current?.focus();
      return;
    }
    onStart(false);
  };

  const trimmedName = playerName.trim();

  return (
    <section className="welcome-screen screen-enter">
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

      <div className="welcome-center">
        <div className="hero-emblem" aria-hidden="true">
          <div className={`hero-orb hero-orb--1 hero-orb--${grapeColor}`} />
          <div className={`hero-orb hero-orb--2 hero-orb--${grapeColor}`} />
          <div className={`hero-orb hero-orb--3 hero-orb--${grapeColor}`} />
          <span className="hero-sparkle hero-sparkle--a">✦</span>
          <span className="hero-sparkle hero-sparkle--b">✦</span>
        </div>

        <span className="welcome-badge">AGÜERO DEL 31 DE DICIEMBRE</span>
        <h1 className="welcome-title">Las 12 Uvas del 31</h1>
        <p className="welcome-desc">
          {trimmedName
            ? `Hola, ${trimmedName} ✨ Prepara tus 12 deseos para recibir tu tarjeta personalizada del 2027.`
            : 'Escribe tu nombre, coge las 12 uvas y recibe al final tu tarjeta personalizada de paz y amor.'}
        </p>

        {/* Player Name Input */}
        <div className={`name-field ${nameError ? 'name-field--error' : ''}`}>
          <span className="name-field__icon" aria-hidden="true">
            👤
          </span>
          <input
            ref={nameInputRef}
            type="text"
            className="name-field__input"
            value={playerName}
            onChange={(e) => onChangeName(e.target.value)}
            placeholder="¿Cómo te llamas? (para tu tarjeta)"
            maxLength={32}
            aria-label="Tu nombre"
          />
          {playerName && (
            <button
              type="button"
              className="wish-clear-btn"
              onClick={() => onChangeName('')}
              aria-label="Borrar nombre"
            >
              ×
            </button>
          )}
        </div>
        {nameError && (
          <span className="name-field__hint">
            Escribe tu nombre para personalizar tu tarjeta de Año Nuevo ✨
          </span>
        )}

        {/* Mode Selector: Modo Libre vs 12 Campanadas */}
        <div className="mode-selector" role="group" aria-label="Modo de juego">
          <button
            type="button"
            className={`mode-card ${gameMode === 'free' ? 'mode-card--active' : ''}`}
            onClick={() => onChangeMode('free')}
          >
            <span className="mode-card__icon">✨</span>
            <strong className="mode-card__title">Modo Libre</strong>
            <span className="mode-card__sub">Sin afán y oráculo detallado</span>
          </button>
          <button
            type="button"
            className={`mode-card ${gameMode === 'timed' ? 'mode-card--active' : ''}`}
            onClick={() => onChangeMode('timed')}
          >
            <span className="mode-card__icon">🔔</span>
            <strong className="mode-card__title">12 Campanadas</strong>
            <span className="mode-card__sub">Contrarreloj · 36s + bono</span>
          </button>
        </div>

        {/* Grape variety toggle */}
        <div className="variety-picker" role="group" aria-label="Tipo de uvas">
          <button
            type="button"
            className={`variety-btn ${grapeColor === 'purple' ? 'variety-btn--active' : ''}`}
            onClick={() => onChangeColor('purple')}
          >
            <span className="mini-dot mini-dot--purple" />
            Moradas
          </button>
          <button
            type="button"
            className={`variety-btn ${grapeColor === 'green' ? 'variety-btn--active' : ''}`}
            onClick={() => onChangeColor('green')}
          >
            <span className="mini-dot mini-dot--green" />
            Verdes
          </button>
        </div>
      </div>

      <div className="welcome-footer">
        {!isUnlocked ? (
          <>
            <div className="lock-banner" role="status" aria-live="polite">
              <span className="lock-banner__kicker">
                🔒 SE ACTIVA 10 MIN ANTES DE LAS 12
              </span>
              <div className="lock-clock" aria-label="Tiempo restante para activar el juego">
                {timeStatus.unlockParts.days > 0 && (
                  <>
                    <div className="lock-unit">
                      <strong>{timeStatus.unlockParts.days}</strong>
                      <span>días</span>
                    </div>
                    <span className="lock-sep">:</span>
                  </>
                )}
                <div className="lock-unit">
                  <strong>{timeStatus.unlockParts.hrs}</strong>
                  <span>hrs</span>
                </div>
                <span className="lock-sep">:</span>
                <div className="lock-unit">
                  <strong>{timeStatus.unlockParts.mins}</strong>
                  <span>min</span>
                </div>
                <span className="lock-sep">:</span>
                <div className="lock-unit">
                  <strong>{timeStatus.unlockParts.secs}</strong>
                  <span>seg</span>
                </div>
              </div>
              <span className="lock-banner__sub">
                Apertura automática: 31 de dic. 2026 · 11:50 p.m.
              </span>
            </div>

            <button
              type="button"
              className="primary-btn primary-btn--locked"
              disabled
              aria-disabled="true"
            >
              🔒 Disponible a las 11:50 p.m.
            </button>
          </>
        ) : (
          <>
            <button type="button" className="primary-btn" onClick={handleStartClick}>
              {gameMode === 'timed'
                ? '🔔 Empezar las 12 campanadas'
                : resultsCount > 0 && resultsCount < 12
                  ? `🍇 Continuar (${resultsCount}/12 uvas)`
                  : '🍇 Empezar el agüero'}
            </button>

            {gameMode === 'free' && resultsCount > 0 && resultsCount < 12 && (
              <button
                type="button"
                className="text-link-btn"
                onClick={onStartFreshFree}
              >
                Empezar un racimo nuevo
              </button>
            )}
          </>
        )}

        {installPrompt && (
          <button type="button" className="install-pill-btn" onClick={onInstallApp}>
            📲 Instalar app en mi celular
          </button>
        )}
      </div>
    </section>
  );
}

export default memo(WelcomeScreen);
