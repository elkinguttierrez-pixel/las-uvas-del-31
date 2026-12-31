export const MONTHS = [
  { name: 'Enero', short: 'ENE', vibe: 'Nuevos comienzos' },
  { name: 'Febrero', short: 'FEB', vibe: 'Chispa y pasión' },
  { name: 'Marzo', short: 'MAR', vibe: 'Impulso y decisiones' },
  { name: 'Abril', short: 'ABR', vibe: 'Cambios a favor' },
  { name: 'Mayo', short: 'MAY', vibe: 'Cosecha temprana' },
  { name: 'Junio', short: 'JUN', vibe: 'Mitad de año brillante' },
  { name: 'Julio', short: 'JUL', vibe: 'Aventura y movimiento' },
  { name: 'Agosto', short: 'AGO', vibe: 'Vientos de suerte' },
  { name: 'Septiembre', short: 'SEP', vibe: 'Crecimiento firme' },
  { name: 'Octubre', short: 'OCT', vibe: 'Sorpresas inesperadas' },
  { name: 'Noviembre', short: 'NOV', vibe: 'Metas cumplidas' },
  { name: 'Diciembre', short: 'DIC', vibe: 'Cierre de oro' }
];

export const QUICK_WISHES = [
  { label: 'Amor', emoji: '💖', text: 'Encontrar o fortalecer un amor bonito' },
  { label: 'Plata', emoji: '💰', text: 'Que me sobre la plata y llegue abundancia' },
  { label: 'Viaje', emoji: '✈️', text: 'Hacer el viaje de mis sueños' },
  { label: 'Salud', emoji: '🩺', text: 'Mucha salud para mí y mi familia' },
  { label: 'Éxito', emoji: '🚀', text: 'Crecer en mi trabajo y proyectos' },
  { label: 'Paz', emoji: '✨', text: 'Tranquilidad, alegría y cero estrés' }
];

const CATEGORIES = [
  {
    id: 'money',
    keywords: ['plata', 'dinero', 'rico', 'millon', 'millón', 'sueldo', 'salario', 'loteria', 'lotería', 'billete', 'abundancia', 'deuda', 'ahorr', 'fortuna', 'premio', 'baloto', 'chance', 'pagar', 'oro'],
    label: 'Abundancia',
    emoji: '💰',
    high: [
      '¡Uff, billete a la vista! El universo ya está firmando ese cheque para ti.',
      'Esta uva viene cargada de prosperidad: te va a rendir la plata como nunca.',
      '¡Agüero de oro! Se abren puertas financieras que ni te imaginabas.'
    ],
    mid: [
      'La platica sí llega, pero toca no gastársela toda en enero en antojos.',
      'Buena señal económica: con un poco de juicio y constancia se te da.',
      'Hay buena energía de abundancia, aunque el universo te pide mover una fichita primero.'
    ],
    low: [
      'Hmm… esta uva salió tacaña. Mejor acompaña el deseo con un puñadito de lentejas en el bolsillo.',
      'El cosmos dice que la lotería está peleada, pero con un plan B inteligente lo logras.',
      'Probabilidad bajita por puro milagro… ¡toca combinar fe con buena estrategia!'
    ],
    tip: 'Tip del 31: guarda unas lentejas o un billete en el bolsillo al sonar las 12.'
  },
  {
    id: 'love',
    keywords: ['amor', 'novi', 'pareja', 'casar', 'boda', 'crush', 'beso', 'enamor', 'querer', 'ex', 'corazon', 'corazón', 'romance', 'relacion', 'relación', 'espos'],
    label: 'Amor',
    emoji: '💖',
    high: [
      '¡Cupido ya afinó la flecha! Este deseo del corazón viene con viento a favor.',
      'Qué uva tan dulce: se siente química, abrazos sinceros y mariposas reales.',
      '¡Fijo se cumple! El próximo año viene con una historia bien bonita para ti.'
    ],
    mid: [
      'Hay chispazo asegurado, solo falta que des el primer paso y no te hagas el difícil.',
      'El amor se ve cerquita, pero el universo dice: cero dramas innecesarios.',
      'Buena probabilidad romántica… sobre todo si sueltas lo que ya no suma.'
    ],
    low: [
      'Mmm… esta uva salió un poquito ácida en el amor. ¡No escribas al ex a la 1 a.m.!',
      'Cupido anda distraído hoy; toca reforzar el agüero con una buena sonrisa y amor propio.',
      'El destino te está cuidando de un mal paso. Tal vez viene alguien aún mejor.'
    ],
    tip: 'Tip del 31: un detalle rojo o un abrazo fuerte apenas cambie el año sube la suerte.'
  },
  {
    id: 'travel',
    keywords: ['viaj', 'avion', 'avión', 'playa', 'mar', 'pasaporte', 'europa', 'paseo', 'vacacion', 'maleta', 'mundo', 'conocer', 'vuelo', 'pais', 'país'],
    label: 'Viajes',
    emoji: '✈️',
    high: [
      '¡Alista el pasaporte! Esta uva grita sellos nuevos y fotos inolvidables.',
      '¡Maletas listas! La energía viajera está disparada para este nuevo año.',
      'Se te ven aeropuertos, paisajes nuevos y muy buena compañía en el camino.'
    ],
    mid: [
      'El viaje está muy posible, solo falta cazar una buena promo de tiquetes.',
      'Se ve escapada segura; quizá primero una cerquita y luego el destino grande.',
      'Las estrellas aprueban las vacaciones, ¡no dejes de planearlas en febrero!'
    ],
    low: [
      'Esta uva dice que el pasaporte sigue dormido… ¡corre a dar la vuelta a la cuadra con maleta!',
      'Toca meterle ahorro juicioso al viaje porque solo con agüero queda embolatado.',
      'El universo ve el viaje más hacia fin de año, ¡no pierdas la fe!'
    ],
    tip: 'Tip del 31: da aunque sea una vueltica con la maleta en la mano para activar el viaje.'
  },
  {
    id: 'health',
    keywords: ['salud', 'sano', 'sana', 'gym', 'gimnasio', 'ejercicio', 'peso', 'adelgaz', 'cuerpo', 'enferm', 'sanar', 'dormir', 'energia', 'energía', 'bienestar', 'paz', 'estres', 'estrés', 'calma'],
    label: 'Salud y Bienestar',
    emoji: '🌿',
    high: [
      '¡Energía renovada al 100%! Esta uva trae vitalidad, descanso y calma para tu vida.',
      'Qué gran deseo: el cuerpo y la mente te van a responder de maravilla.',
      '¡Súper probable! Se viene un año liviano, sano y lleno de buena vibra.'
    ],
    mid: [
      'Muy buen augurio, siempre y cuando no abandones el propósito el 15 de enero.',
      'La salud pinta muy bien; un poquito más de agua y descanso hacen la magia.',
      'Tienes todo a favor para sentirte mejor que nunca, paso a paso.'
    ],
    low: [
      'Esta uva te mira con sospecha… ¡promete que sí vas a dormir temprano y cuidarte!',
      'El universo te apoya, pero dice que la constancia la pones tú desde mañana.',
      'Va a requerir disciplina extra, ¡pero el resultado valdrá cada esfuerzo!'
    ],
    tip: 'Tip del 31: brinda con gratitud y respira profundo al pedir este deseo.'
  },
  {
    id: 'career',
    keywords: ['trabajo', 'empleo', 'ascenso', 'negocio', 'empresa', 'proyecto', 'estudi', 'gradu', 'carrera', 'exito', 'éxito', 'jefe', 'cliente', 'universidad', 'grado', 'tesis', 'emprend', 'carro', 'casa', 'apartamento'],
    label: 'Metas y Éxito',
    emoji: '🚀',
    high: [
      '¡Despegue total! Esta uva brilla con oportunidades grandes y reconocimiento.',
      'Todo apunta a que esa meta se concreta antes de lo que crees.',
      '¡Altísima probabilidad! Tu talento y el momento perfecto se van a encontrar.'
    ],
    mid: [
      'Se cumple si mantienes el enfoque: habrá un reto en el camino, pero sales ganando.',
      'El terreno está fértil para ese logro; confía en tu intuición cuando llegue la señal.',
      'Muy buena racha profesional y personal en camino, ¡atrévete a dar el salto!'
    ],
    low: [
      'Esta uva dice que el camino tendrá un par de curvas, ¡pero no te rindas tan rápido!',
      'Al principio puede parecer lento, pero el universo está cocinando algo mejor detrás.',
      'Necesitarás un empujoncito extra y cero miedo al "qué dirán" para lograrlo.'
    ],
    tip: 'Tip del 31: anota tu meta en un papelito y guárdalo donde lo veas en enero.'
  }
];

const SECRET_MESSAGES = {
  high: [
    '¡Ese deseo secreto hizo vibrar la uva! Los astros lo escucharon fuerte y claro.',
    'Aunque no lo dijiste en voz alta, el universo ya dijo que SÍ con sonrisa cómplice.',
    '¡Agüero bendecido! Esta uva dulce trae una señal clarísima de que se cumple.',
    '¡Puro fuego astral! Lo que pediste en silencio tiene todas las fichas a favor.'
  ],
  mid: [
    'Tu deseo secreto está en trámite cósmico: con un empujoncito tuyo, sale ganador.',
    'El oráculo siente buena vibra; se cumple si te animas a aprovechar la oportunidad.',
    'Hay muy buenas chances, aunque podría llegar de una forma distinta a la que imaginas.',
    'Mitad magia del 31, mitad ganas tuyas: ¡esa combinación no falla!'
  ],
  low: [
    '¡Uy! Esta uva salió traviesa y misteriosa… toca pedirlo con el doble de fe.',
    'El universo levantó una ceja con ese deseo secreto. ¡Sorpréndelo y demuéstrale que sí se puede!',
    'Probabilidad tímida por ahora, pero en Año Nuevo los milagros siempre rompen las estadísticas.'
  ]
};

const SECRET_TIPS = [
  'Tip del 31: no se lo cuentes a nadie hasta que se cumpla.',
  'Tip del 31: cierra los ojos 3 segundos mientras saboreas esta uva.',
  'Tip del 31: sonríe al pedirlo, el buen humor duplica el agüero.',
  'Tip del 31: dicen las abuelas que los deseos secretos son los más poderosos.'
];

const CUSTOM_MESSAGES = {
  high: [
    '¡Se siente poderosísimo! Esta uva confirma que ese deseo viene directico para ti.',
    '¡Qué buena energía! Los astros del 31 ya le pusieron sello de aprobado.',
    '¡Va con toda! Tu deseo resonó fuerte con la energía del año que entra.'
  ],
  mid: [
    'Muy buenas vibras para tu deseo: si le metes corazón en los primeros meses, se logra.',
    'El oráculo dice que está al alcance de tu mano, solo falta el momento justo.',
    'Promete bastante: mantén la intención clara y verás cómo se acomodan las cosas.'
  ],
  low: [
    'Esta uva salió medio escéptica… ¡perfecto para demostrarle al destino que sí puedes!',
    'Va a necesitar una dosis extra de fe y terquedad buena, pero nunca digas nunca.',
    'Difícil no significa imposible: los mejores logros empiezan contra todo pronóstico.'
  ]
};

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function detectCategory(wishText) {
  const normalized = wishText.trim().toLowerCase();
  if (!normalized) return null;
  for (const cat of CATEGORIES) {
    if (cat.keywords.some((kw) => normalized.includes(kw))) {
      return cat;
    }
  }
  return null;
}

/**
 * Generates an entertaining, emotionally satisfying probability between 14% and 99%.
 * Weighted so most grapes feel exciting & hopeful, with occasional dramatic low rolls.
 */
function rollProbability(grapeNumber) {
  const roll = Math.random();
  let min, max;
  if (roll < 0.14) {
    // Spicy / hilarious low probability
    min = 14;
    max = 39;
  } else if (roll < 0.44) {
    // Intriguing medium probability
    min = 44;
    max = 72;
  } else if (roll < 0.84) {
    // Strong high probability
    min = 74;
    max = 92;
  } else {
    // Legendary jackpot wish
    min = 93;
    max = 99;
  }

  // Slight lucky boost on grape #12 (final midnight chime!)
  let value = Math.floor(min + Math.random() * (max - min + 1));
  if (grapeNumber === 12 && value < 78) {
    value = Math.min(99, value + 18);
  }
  return value;
}

export function getProbabilityTier(probability) {
  if (probability >= 90) {
    return {
      key: 'legendary',
      badge: '¡Fijo se cumple!',
      color: '#ffd666',
      accent: '#ff9f43',
      stars: 5
    };
  }
  if (probability >= 74) {
    return {
      key: 'high',
      badge: 'Astros alineados',
      color: '#4ee6a8',
      accent: '#20bf6b',
      stars: 4
    };
  }
  if (probability >= 50) {
    return {
      key: 'medium',
      badge: 'Con un empujoncito',
      color: '#7cc4ff',
      accent: '#4b7bec',
      stars: 3
    };
  }
  if (probability >= 32) {
    return {
      key: 'tricky',
      badge: 'Agüero misterioso',
      color: '#d99bff',
      accent: '#9b59b6',
      stars: 2
    };
  }
  return {
    key: 'wild',
    badge: 'Reto con fe',
    color: '#ff7b9c',
    accent: '#eb3b5a',
    stars: 1
  };
}

export function evaluateGrapeWish({ grapeNumber, wishText }) {
  const cleanWish = (wishText || '').trim();
  const isSecret = cleanWish.length === 0;
  const month = MONTHS[(grapeNumber - 1) % 12];
  const probability = rollProbability(grapeNumber);
  const tier = getProbabilityTier(probability);
  const category = detectCategory(cleanWish);

  const bucket = probability >= 74 ? 'high' : probability >= 44 ? 'mid' : 'low';

  let message;
  let tip;
  let categoryLabel;
  let categoryEmoji;

  if (category) {
    message = pickRandom(category[bucket]);
    tip = category.tip;
    categoryLabel = category.label;
    categoryEmoji = category.emoji;
  } else if (isSecret) {
    message = pickRandom(SECRET_MESSAGES[bucket]);
    tip = pickRandom(SECRET_TIPS);
    categoryLabel = 'Deseo secreto';
    categoryEmoji = '🤫';
  } else {
    // Custom wish outside predefined keywords
    message = pickRandom(CUSTOM_MESSAGES[bucket]);
    tip = pickRandom(SECRET_TIPS);
    categoryLabel = 'Deseo personal';
    categoryEmoji = '🌟';
  }

  return {
    grapeNumber,
    month: month.name,
    monthShort: month.short,
    monthVibe: month.vibe,
    wish: isSecret ? '' : cleanWish,
    isSecret,
    probability,
    tier,
    categoryId: category ? category.id : isSecret ? 'secret' : 'custom',
    categoryLabel,
    categoryEmoji,
    message,
    tip
  };
}

export function buildYearSummary(results, timedStats = null) {
  if (!results || results.length === 0) {
    return null;
  }
  const baseAvg = Math.round(
    results.reduce((sum, r) => sum + r.probability, 0) / results.length
  );
  const bonusApplied = Boolean(timedStats && timedStats.beatClock);
  const avg = bonusApplied ? Math.min(99, baseAvg + 5) : baseAvg;
  const best = results.reduce((top, r) => (r.probability > top.probability ? r : top), results[0]);
  const highCount = results.filter((r) => r.probability >= 74).length;

  let title;
  let subtitle;
  if (avg >= 82) {
    title = '¡Año Legendario!';
    subtitle = 'Las uvas te bañaron en oro. Prepárate para un año inolvidable.';
  } else if (avg >= 68) {
    title = 'Año Bendecido y Afortunado';
    subtitle = 'La suerte está claramente de tu lado; la mayoría de tus deseos brillan fuerte.';
  } else if (avg >= 54) {
    title = 'Año de Sorpresas y Logros';
    subtitle = 'Tendrás momentos mágicos y retos que te harán celebrar el doble.';
  } else {
    title = 'Año de Giros Inesperados';
    subtitle = 'Las uvas salieron rebeldes, pero los mejores años son los que nadie predice.';
  }

  return { avg, baseAvg, bonusApplied, best, highCount, title, subtitle };
}

/**
 * Crafts a deeply personalized New Year's Eve message of peace & love
 * using the player's name, their detected wish themes, written wishes,
 * star month, fulfillment average, and timed challenge outcome.
 */
export function buildPeaceAndLoveCard({ playerName, results, summary, timedStats = null }) {
  const safeName = (playerName || '').trim() || 'alma bonita';
  const nextYear = new Date().getFullYear() + 1;

  // Analyze themes from the user's actual wishes
  const counts = {};
  const writtenWishes = [];
  for (const r of results || []) {
    const cid = r.categoryId || (r.isSecret ? 'secret' : 'custom');
    counts[cid] = (counts[cid] || 0) + 1;
    if (!r.isSecret && r.wish) {
      writtenWishes.push(r);
    }
  }

  const themeOrder = ['love', 'health', 'money', 'travel', 'career'];
  const presentThemes = themeOrder
    .filter((id) => counts[id] > 0)
    .sort((a, b) => counts[b] - counts[a]);

  const themeBlessings = {
    love: 'que el amor verdadero te abrace sin prisas y llene tus días de ternura',
    health: 'que la salud, la calma y la paz interior cuiden cada latido de tu hogar',
    money: 'que la abundancia llegue con generosidad y tranquilidad a tu mesa',
    travel: 'que los caminos se abran para regalarte paisajes, aventuras y recuerdos inolvidables',
    career: 'que cada sueño y proyecto en el que pongas el corazón florezca con propósito'
  };

  let middleClause;
  if (presentThemes.length >= 2) {
    middleClause = `${themeBlessings[presentThemes[0]]}, y ${themeBlessings[presentThemes[1]]}`;
  } else if (presentThemes.length === 1) {
    middleClause = `${themeBlessings[presentThemes[0]]}, siempre acompañado de paz en el alma y amor sincero`;
  } else if (writtenWishes.length > 0) {
    const featured = writtenWishes.reduce(
      (best, cur) => (cur.probability > best.probability ? cur : best),
      writtenWishes[0]
    );
    const shortWish =
      featured.wish.length > 52 ? `${featured.wish.slice(0, 49).trim()}…` : featured.wish;
    middleClause = `que ese anhelo tan especial (“${shortWish}”) florezca en el momento perfecto, rodeado de amor bonito y serenidad`;
  } else {
    middleClause =
      'que cada deseo que guardaste en silencio encuentre su camino en la luz, rodeado de abrazos sinceros, armonía y paz profunda';
  }

  let closingTone;
  if (summary.avg >= 80) {
    closingTone = `Las estrellas te auguran un ${summary.avg}% de cumplimiento: recibe este ${nextYear} con el corazón abierto, gratitud infinita y la certeza de que lo mejor ya viene en camino.`;
  } else if (summary.avg >= 62) {
    closingTone = `Con un ${summary.avg}% de cumplimiento a tu favor y ${summary.best.month} brillando como tu mes estrella (${summary.best.probability}%), que nunca te falte amor bonito, serenidad ni motivos para sonreír.`;
  } else {
    closingTone = `Más allá de cualquier porcentaje (${summary.avg}%), el verdadero agüero vive en la bondad de tu corazón: que ${summary.best.month} te sorprenda con luz y que cada día del ${nextYear} te regale paz, amor y abrazos que sanan.`;
  }

  const timedExtra = timedStats?.beatClock
    ? ` Además, al vencer las 12 campanadas en ${timedStats.elapsedSec}s, entras al ${nextYear} con energía imparable.`
    : '';

  const guideWordsMap = {
    love: 'Amor, Paz y Luz',
    health: 'Serenidad, Salud y Armonía',
    money: 'Paz, Amor y Abundancia',
    travel: 'Libertad, Amor y Aventura',
    career: 'Propósito, Paz y Éxito'
  };
  const guidePhrase = presentThemes[0]
    ? guideWordsMap[presentThemes[0]]
    : 'Paz, Amor y Esperanza';

  const message = `Querido/a ${safeName}, al cerrar este año te deseamos un ${nextYear} colmado de paz en el corazón y amor del bueno: ${middleClause}. ${closingTone}${timedExtra}`;

  return {
    recipient: safeName,
    nextYear,
    guidePhrase,
    headline: `¡Feliz Año Nuevo ${nextYear}, ${safeName}!`,
    message,
    signature: `Con paz, amor y los mejores augurios · 31 de Diciembre`
  };
}

export function buildShareText(
  results,
  summary,
  timedStats = null,
  playerName = '',
  precomputedCard = null
) {
  const card =
    precomputedCard || buildPeaceAndLoveCard({ playerName, results, summary, timedStats });
  const timedLine = timedStats?.beatClock
    ? `🔔 Reto 12 Campanadas superado en ${timedStats.elapsedSec}s (+5% bono)`
    : timedStats
      ? `🔔 Modo 12 Campanadas: ${timedStats.eatenCount}/12 uvas`
      : null;

  const lines = [
    `🕊️✨ ${card.headline} ✨🍇`,
    '',
    `“${card.message}”`,
    '',
    `🌟 Promedio de cumplimiento de deseos: ${summary.avg}% (${summary.title})`,
    `📅 Mes estrella: ${summary.best.month} (${summary.best.probability}%)`,
    `💛 Palabra guía ${card.nextYear}: ${card.guidePhrase}`,
    ...(timedLine ? [timedLine] : []),
    '',
    ...results.map((r) => {
      const label = r.isSecret ? '🤫 Deseo secreto' : r.wish;
      return `${r.grapeNumber}. ${r.monthShort}: ${r.probability}% — ${label}`;
    }),
    '',
    '¡Paz, amor y Feliz Año Nuevo! 🎆🥂'
  ];
  return lines.join('\n');
}
