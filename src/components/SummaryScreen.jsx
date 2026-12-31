import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { createNewYearCardFile, downloadNewYearCardImage } from '../utils/cardImage';
import {
  buildPeaceAndLoveCard,
  buildShareText,
  buildYearSummary
} from '../utils/oracle';

function SummaryScreen({
  playerName,
  results,
  timedStats,
  onMoreFireworks,
  onRestart,
  onGoHome
}) {
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const copiedTimerRef = useRef(null);
  const downloadTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      clearTimeout(copiedTimerRef.current);
      clearTimeout(downloadTimerRef.current);
    };
  }, []);

  const summary = useMemo(
    () => buildYearSummary(results, timedStats),
    [results, timedStats]
  );

  const card = useMemo(() => {
    if (!summary) return null;
    return buildPeaceAndLoveCard({ playerName, results, summary, timedStats });
  }, [playerName, results, summary, timedStats]);

  if (!summary || !card) return null;

  const handleShare = async () => {
    const text = buildShareText(results, summary, timedStats, playerName, card);
    try {
      if (navigator.share) {
        const cardFile = await createNewYearCardFile({ card, summary, timedStats });
        if (cardFile && navigator.canShare?.({ files: [cardFile] })) {
          await navigator.share({
            title: card.headline,
            text,
            files: [cardFile]
          });
          return;
        }
        await navigator.share({
          title: card.headline,
          text
        });
        return;
      }
    } catch {
      // Fall through to clipboard if cancelled/unsupported
    }

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      clearTimeout(copiedTimerRef.current);
      copiedTimerRef.current = setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadCard = () => {
    downloadNewYearCardImage({ card, summary, timedStats });
    setDownloaded(true);
    clearTimeout(downloadTimerRef.current);
    downloadTimerRef.current = setTimeout(() => setDownloaded(false), 2600);
  };

  return (
    <div className="summary-screen screen-enter">
      {/* Ornate Personalized New Year's Eve Card of Peace & Love */}
      <article className="ny-postcard" aria-label="Tarjeta personalizada de Año Nuevo">
        <div className="ny-postcard__inner">
          <div className="ny-postcard__corners" aria-hidden="true">
            <span>✦</span>
            <span>✦</span>
          </div>

          <span className="ny-postcard__eyebrow">
            🕊️ TARJETA DE AÑO NUEVO {card.nextYear} ✨
          </span>

          <div className="ny-postcard__dedication">
            <span className="ny-postcard__for">Para</span>
            <h2 className="ny-postcard__name">{card.recipient}</h2>
          </div>

          <span className="ny-postcard__guide">✦ {card.guidePhrase} ✦</span>

          <p className="ny-postcard__message">“{card.message}”</p>

          {/* Wish Fulfillment Average Medallion */}
          <div className="ny-postcard__seal">
            <div className="ny-postcard__seal-main">
              <span className="ny-postcard__avg">{summary.avg}%</span>
              <span className="ny-postcard__avg-label">
                Promedio de cumplimiento de deseos
                {summary.bonusApplied ? ' · +5% bono ⚡' : ''}
              </span>
            </div>

            <div className="summary-stats-grid">
              <div className="summary-stat">
                <span className="summary-stat-label">Mes estrella</span>
                <strong className="summary-stat-val">
                  {summary.best.month} ({summary.best.probability}%)
                </strong>
              </div>
              <div className="summary-stat">
                <span className="summary-stat-label">Deseos top (74%+)</span>
                <strong className="summary-stat-val">
                  {summary.highCount} de {results.length}
                </strong>
              </div>
            </div>
          </div>

          {timedStats && (
            <div
              className={`timed-badge-banner ${
                timedStats.beatClock ? 'timed-badge-banner--win' : 'timed-badge-banner--partial'
              }`}
            >
              {timedStats.beatClock ? (
                <>
                  <span className="timed-badge-icon">🏆</span>
                  <div>
                    <strong>¡Reto de las 12 Campanadas superado!</strong>
                    <span>
                      Completado en {timedStats.elapsedSec}s · Bono +5% activado
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <span className="timed-badge-icon">🔔</span>
                  <div>
                    <strong>Modo 12 Campanadas</strong>
                    <span>Alcanzaste {timedStats.eatenCount} de 12 uvas a tiempo</span>
                  </div>
                </>
              )}
            </div>
          )}

          <span className="ny-postcard__signature">{card.signature} 🍇🥂</span>
        </div>
      </article>

      {/* Action buttons */}
      <div className="summary-actions">
        <button type="button" className="primary-btn" onClick={handleDownloadCard}>
          {downloaded ? '✅ ¡Tarjeta guardada (PNG)!' : '🖼️ Descargar tarjeta de Año Nuevo'}
        </button>
        <button type="button" className="ghost-btn ghost-btn--share" onClick={handleShare}>
          {copied ? '✅ ¡Mensaje y deseos copiados!' : '📲 Compartir mensaje y deseos'}
        </button>
        <div className="summary-secondary-row">
          <button type="button" className="ghost-btn" onClick={onMoreFireworks}>
            🎆 Más pólvora
          </button>
          <button type="button" className="ghost-btn" onClick={onRestart}>
            🍇 Repetir
          </button>
          <button type="button" className="ghost-btn ghost-btn--compact" onClick={onGoHome}>
            🏠 Inicio
          </button>
        </div>
      </div>

      {/* Full wish list */}
      <div className="summary-list-wrap">
        <h3 className="summary-list-heading">
          Los {results.length} deseos de {card.recipient} · Enero a{' '}
          {results[results.length - 1]?.month}
        </h3>
        <div className="summary-list">
          {results.map((item) => (
            <div key={item.grapeNumber} className="summary-item">
              <div className="summary-item-left">
                <span className="summary-item-month">
                  {item.grapeNumber}. {item.month}
                </span>
                <span className="summary-item-wish">
                  {item.isSecret ? '🤫 Deseo secreto' : item.wish}
                </span>
              </div>
              <span
                className="summary-item-pct"
                style={{
                  color: item.tier.color,
                  borderColor: `${item.tier.color}55`,
                  backgroundColor: `${item.tier.color}18`
                }}
              >
                {item.probability}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default memo(SummaryScreen);
