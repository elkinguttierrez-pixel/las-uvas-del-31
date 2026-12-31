// El juego se activa exactamente 10 minutos antes de las 12 del 31 de diciembre de 2026 (23:50:00)
export const UNLOCK_TIME = new Date(2026, 11, 31, 23, 50, 0).getTime();
export const MIDNIGHT_2027 = new Date(2027, 0, 1, 0, 0, 0).getTime();

const pad = (n) => String(n).padStart(2, '0');

export function formatParts(ms) {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const days = Math.floor(totalSec / 86400);
  const hrs = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  return { days, hrs: pad(hrs), mins: pad(mins), secs: pad(secs) };
}

export function getTimeStatus(now = Date.now()) {
  const msUntilUnlock = UNLOCK_TIME - now;
  const msUntilMidnight = MIDNIGHT_2027 - now;
  const isUnlocked = msUntilUnlock <= 0;

  if (!isUnlocked) {
    const unlockParts = formatParts(msUntilUnlock);
    const midnightParts = formatParts(msUntilMidnight);
    const topLabel =
      midnightParts.days > 0
        ? `Faltan ${midnightParts.days}d ${midnightParts.hrs}:${midnightParts.mins}:${midnightParts.secs} para el 2027`
        : `Faltan ${midnightParts.hrs}:${midnightParts.mins}:${midnightParts.secs} para las 12`;
    return {
      isUnlocked: false,
      isFinalTenMin: false,
      isNewYear: false,
      unlockParts,
      topLabel
    };
  }

  if (msUntilMidnight > 0) {
    const midnightParts = formatParts(msUntilMidnight);
    return {
      isUnlocked: true,
      isFinalTenMin: true,
      isNewYear: false,
      unlockParts: formatParts(0),
      topLabel: `🔥 ¡Últimos ${midnightParts.mins}:${midnightParts.secs} para el 2027!`
    };
  }

  return {
    isUnlocked: true,
    isFinalTenMin: false,
    isNewYear: true,
    unlockParts: formatParts(0),
    topLabel: '🎆 ¡Feliz Año Nuevo 2027!'
  };
}
