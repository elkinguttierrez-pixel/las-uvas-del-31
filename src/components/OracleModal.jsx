import { memo, useEffect, useRef, useState } from 'react';
import { playReveal } from '../utils/sound';

const RING_RADIUS = 56;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

function OracleModal({
  result,
  playerName,
  grapeColor,
  soundEnabled,
  onConfirm,
  onUpdateWish
}) {
  const [displayPct, setDisplayPct] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [editingSecret, setEditingSecret] = useState(false);
  const [secretDraft, setSecretDraft] = useState('');
  const soundRef = useRef(soundEnabled);

  useEffect(() => {
    soundRef.current = soundEnabled;
  }, [soundEnabled]);

  const grapeNumber = result?.grapeNumber;
  const targetProbability = result?.probability;

  useEffect(() => {
    if (!grapeNumber || targetProbability === undefined) return;
    setDisplayPct(0);
    setRevealed(false);
    setEditingSecret(false);
    setSecretDraft(result?.wish || '');

    const duration = 760;
    const start = performance.now();
    let rafId;

    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      // Smooth easeOutCubic
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayPct(Math.round(eased * targetProbability));
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setRevealed(true);
        playReveal(soundRef.current, targetProbability);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
    // Keyed only on grapeNumber + probability so annotating a secret wish doesn't replay the reveal
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [grapeNumber, targetProbability]);

  if (!result) return null;

  const dashOffset =
    RING_CIRCUMFERENCE - (displayPct / 100) * RING_CIRCUMFERENCE;
  const isLast = result.grapeNumber === 12;

  const handleSaveNote = (e) => {
    e.preventDefault();
    onUpdateWish(secretDraft.trim());
    setEditingSecret(false);
  };

  return (
    <div className="oracle-backdrop" role="dialog" aria-modal="true" aria-label="Resultado del oráculo">
      <div className={`oracle-card ${revealed ? 'oracle-card--revealed' : ''}`}>
        <div className="oracle-top-row">
          <span className="oracle-pill">
            <span className={`mini-dot mini-dot--${grapeColor}`} />
            Uva #{result.grapeNumber} de 12
          </span>
          <span className="oracle-month">
            {result.month} · <span>{result.monthVibe}</span>
          </span>
        </div>

        {/* Circular probability gauge */}
        <div className="oracle-meter-wrap">
          <svg className="oracle-meter-svg" viewBox="0 0 140 140" aria-hidden="true">
            <circle
              cx="70"
              cy="70"
              r={RING_RADIUS}
              fill="none"
              stroke="rgba(255,255,255,0.09)"
              strokeWidth="10"
            />
            <circle
              cx="70"
              cy="70"
              r={RING_RADIUS}
              fill="none"
              stroke={result.tier.color}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={dashOffset}
              transform="rotate(-90 70 70)"
              style={{
                filter: revealed ? `drop-shadow(0 0 10px ${result.tier.color})` : 'none',
                transition: 'filter 0.3s ease'
              }}
            />
          </svg>
          <div className="oracle-meter-center">
            <span className="oracle-pct" style={{ color: result.tier.color }}>
              {displayPct}%
            </span>
            <span className="oracle-pct-label">de probabilidad</span>
          </div>
        </div>

        {/* Tier badge & stars */}
        <div className={`oracle-tier ${revealed ? 'oracle-tier--show' : ''}`}>
          <span
            className="oracle-tier-badge"
            style={{
              backgroundColor: `${result.tier.color}22`,
              borderColor: `${result.tier.color}66`,
              color: result.tier.color
            }}
          >
            {result.categoryEmoji} {result.tier.badge}
          </span>
          <div className="oracle-stars" aria-label={`${result.tier.stars} de 5 estrellas`}>
            {Array.from({ length: 5 }, (_, i) => (
              <span
                key={i}
                className={i < result.tier.stars ? 'star star--lit' : 'star'}
              >
                ★
              </span>
            ))}
          </div>
        </div>

        {/* Wish recap or optional note */}
        <div className="oracle-wish-box">
          {!editingSecret ? (
            <>
              <div className="oracle-wish-header">
                <span className="oracle-wish-tag">
                  {result.isSecret ? '🤫 Deseo secreto' : '✨ Tu deseo'}
                </span>
                {result.isSecret && (
                  <button
                    type="button"
                    className="oracle-note-btn"
                    onClick={() => setEditingSecret(true)}
                  >
                    + Anotarlo
                  </button>
                )}
              </div>
              {!result.isSecret && (
                <p className="oracle-wish-text">“{result.wish}”</p>
              )}
            </>
          ) : (
            <form className="oracle-note-form" onSubmit={handleSaveNote}>
              <input
                type="text"
                value={secretDraft}
                onChange={(e) => setSecretDraft(e.target.value)}
                placeholder="Anota tu deseo para recordarlo al final..."
                maxLength={80}
                autoFocus
              />
              <button type="submit">Guardar</button>
            </form>
          )}
        </div>

        {/* Oracle prediction */}
        <p className={`oracle-message ${revealed ? 'oracle-message--show' : ''}`}>
          {playerName?.trim() ? <strong>{playerName.trim()}, </strong> : null}
          {result.message}
        </p>

        <div className="oracle-tip">{result.tip}</div>

        <button
          type="button"
          className="primary-btn oracle-confirm-btn"
          onClick={onConfirm}
        >
          {isLast
            ? '🎆 ¡Comer la última uva y celebrar!'
            : `🍇 ¡Comer uva #${result.grapeNumber} y seguir!`}
        </button>
      </div>
    </div>
  );
}

export default memo(OracleModal);
