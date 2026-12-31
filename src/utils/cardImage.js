// Generates a downloadable 1080x1350 festive New Year's postcard PNG with Canvas API

function wrapText(ctx, text, maxWidth) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = '';

  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function buildCardFilename(card) {
  const slug =
    card.recipient
      .toLowerCase()
      .replace(/[^a-z0-9]+/gi, '-')
      .replace(/^-|-$/g, '') || 'ano-nuevo';
  return `tarjeta-ano-nuevo-${card.nextYear}-${slug}.png`;
}

function renderCardCanvas({ card, summary, timedStats }) {
  const width = 1080;
  const height = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  // Deep midnight starry backdrop
  const bg = ctx.createRadialGradient(width * 0.5, height * 0.22, 60, width * 0.5, height * 0.5, 920);
  bg.addColorStop(0, '#2a1859');
  bg.addColorStop(0.55, '#120b2c');
  bg.addColorStop(1, '#070512');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Ambient champagne & violet glow
  const glowGold = ctx.createRadialGradient(880, 180, 20, 880, 180, 380);
  glowGold.addColorStop(0, 'rgba(245, 199, 107, 0.32)');
  glowGold.addColorStop(1, 'rgba(245, 199, 107, 0)');
  ctx.fillStyle = glowGold;
  ctx.fillRect(0, 0, width, height);

  const glowViolet = ctx.createRadialGradient(180, 1140, 20, 180, 1140, 420);
  glowViolet.addColorStop(0, 'rgba(155, 67, 235, 0.28)');
  glowViolet.addColorStop(1, 'rgba(155, 67, 235, 0)');
  ctx.fillStyle = glowViolet;
  ctx.fillRect(0, 0, width, height);

  // Subtle decorative stars
  ctx.fillStyle = '#ffe8b0';
  for (let i = 0; i < 42; i++) {
    const sx = ((i * 197 + 83) % (width - 120)) + 60;
    const sy = ((i * 263 + 71) % (height - 140)) + 70;
    const sr = i % 5 === 0 ? 3.2 : 1.8;
    ctx.globalAlpha = 0.25 + (i % 4) * 0.18;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Outer & inner ornate gold postcard border
  drawRoundedRect(ctx, 56, 56, width - 112, height - 112, 42);
  ctx.strokeStyle = 'rgba(245, 199, 107, 0.58)';
  ctx.lineWidth = 3;
  ctx.stroke();

  drawRoundedRect(ctx, 74, 74, width - 148, height - 148, 32);
  ctx.strokeStyle = 'rgba(245, 199, 107, 0.24)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Header emblem
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f5c76b';
  ctx.font = '700 26px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(`TARJETA DE AÑO NUEVO ${card.nextYear}`, width / 2, 160);

  // Decorative divider
  ctx.strokeStyle = 'rgba(245, 199, 107, 0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 140, 188);
  ctx.lineTo(width / 2 + 140, 188);
  ctx.stroke();

  // Recipient dedication
  ctx.fillStyle = 'rgba(249, 246, 255, 0.72)';
  ctx.font = '600 28px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('Para', width / 2, 248);

  const nameGrad = ctx.createLinearGradient(0, 265, 0, 345);
  nameGrad.addColorStop(0, '#ffffff');
  nameGrad.addColorStop(1, '#ffe49e');
  ctx.fillStyle = nameGrad;
  ctx.font = '800 68px "Fraunces", Georgia, serif';
  const displayName =
    card.recipient.length > 22 ? `${card.recipient.slice(0, 20)}…` : card.recipient;
  ctx.fillText(displayName, width / 2, 326);

  // Peace & love subtitle pill
  drawRoundedRect(ctx, width / 2 - 230, 358, 460, 50, 25);
  ctx.fillStyle = 'rgba(245, 199, 107, 0.14)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(245, 199, 107, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#ffe6a8';
  ctx.font = '700 24px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(`✦  ${card.guidePhrase}  ✦`, width / 2, 391);

  // Personalized peace & love message body (auto-scales slightly so long messages never clip)
  ctx.fillStyle = '#f6f2ff';
  let fontSize = 32;
  let lineHeight = 48;
  ctx.font = `500 ${fontSize}px "Plus Jakarta Sans", system-ui, sans-serif`;
  let lines = wrapText(ctx, `“${card.message}”`, width - 240);
  if (lines.length > 8) {
    fontSize = 27;
    lineHeight = 41;
    ctx.font = `500 ${fontSize}px "Plus Jakarta Sans", system-ui, sans-serif`;
    lines = wrapText(ctx, `“${card.message}”`, width - 220);
  }
  const maxLines = Math.min(lines.length, 10);
  const startY = 470;
  for (let i = 0; i < maxLines; i++) {
    ctx.fillText(lines[i], width / 2, startY + i * lineHeight);
  }

  // Medallion box for Wish Fulfillment Average
  const boxY = Math.min(965, Math.max(910, startY + maxLines * lineHeight + 32));
  drawRoundedRect(ctx, 136, boxY, width - 272, 236, 30);
  ctx.fillStyle = 'rgba(22, 14, 48, 0.84)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(245, 199, 107, 0.48)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#ffe6a8';
  ctx.font = '800 94px "Fraunces", Georgia, serif';
  ctx.fillText(`${summary.avg}%`, width / 2, boxY + 112);

  ctx.fillStyle = 'rgba(249, 246, 255, 0.82)';
  ctx.font = '700 26px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('Promedio de cumplimiento de tus deseos', width / 2, boxY + 158);

  const subMeta = timedStats?.beatClock
    ? `Mes estrella: ${summary.best.month} (${summary.best.probability}%)  ·  12 Campanadas en ${timedStats.elapsedSec}s`
    : `Mes estrella: ${summary.best.month} (${summary.best.probability}%)  ·  ${summary.title}`;
  ctx.fillStyle = '#f5c76b';
  ctx.font = '600 22px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(subMeta, width / 2, boxY + 200);

  // Footer signature
  ctx.fillStyle = 'rgba(238, 232, 255, 0.6)';
  ctx.font = '600 22px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(card.signature, width / 2, height - 104);

  return canvas;
}

export function createNewYearCardFile({ card, summary, timedStats }) {
  return new Promise((resolve) => {
    try {
      const canvas = renderCardCanvas({ card, summary, timedStats });
      const filename = buildCardFilename(card);
      if (!canvas.toBlob || typeof File === 'undefined') {
        resolve(null);
        return;
      }
      canvas.toBlob((blob) => {
        if (!blob) {
          resolve(null);
          return;
        }
        resolve(new File([blob], filename, { type: 'image/png' }));
      }, 'image/png');
    } catch {
      resolve(null);
    }
  });
}

export function downloadNewYearCardImage({ card, summary, timedStats }) {
  const canvas = renderCardCanvas({ card, summary, timedStats });
  const filename = buildCardFilename(card);

  const triggerDownload = (href, revokeAfter = false) => {
    const link = document.createElement('a');
    link.download = filename;
    link.href = href;
    document.body.appendChild(link);
    link.click();
    link.remove();
    if (revokeAfter) {
      setTimeout(() => URL.revokeObjectURL(href), 2000);
    }
  };

  if (canvas.toBlob) {
    canvas.toBlob((blob) => {
      if (blob) {
        triggerDownload(URL.createObjectURL(blob), true);
      } else {
        triggerDownload(canvas.toDataURL('image/png'));
      }
    }, 'image/png');
  } else {
    triggerDownload(canvas.toDataURL('image/png'));
  }
}
