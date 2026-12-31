import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import EntryDoor from './components/EntryDoor';
import FireworksCanvas from './components/FireworksCanvas';
import OracleModal from './components/OracleModal';
import RitualScreen from './components/RitualScreen';
import StarrySky from './components/StarrySky';
import SummaryScreen from './components/SummaryScreen';
import WelcomeScreen from './components/WelcomeScreen';
import { evaluateGrapeWish } from './utils/oracle';
import {
  playBellChime,
  playBite,
  playCelebrationFanfare,
  playPluck,
  playQuarterChime,
  playReveal,
  playTimeUp
} from './utils/sound';
import { getTimeStatus } from './utils/time';

const STORAGE_KEY = 'las_12_uvas_31_v1';
const CHIME_INTERVAL_MS = 3000;
const TOTAL_CHIMES = 12;
const TOTAL_TIMED_MS = CHIME_INTERVAL_MS * TOTAL_CHIMES; // 36s total (12 bells, 3s each)

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.results) || !Array.isArray(parsed.pluckedIds)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export default function App() {
  const saved = useMemo(() => loadSavedState(), []);

  const [timeStatus, setTimeStatus] = useState(() => getTimeStatus());
  const isUnlocked = timeStatus.isUnlocked;

  // Starts at the animated Entry Door portal ('door' -> 'welcome' | 'ritual' | 'summary')
  const [screen, setScreen] = useState('door');
  const [gameMode, setGameMode] = useState(saved?.gameMode || 'free');
  const [playerName, setPlayerName] = useState(saved?.playerName || '');
  const [nameError, setNameError] = useState(false);
  const [grapeColor, setGrapeColor] = useState(saved?.grapeColor || 'purple');
  const [soundEnabled, setSoundEnabled] = useState(
    saved?.soundEnabled !== undefined ? saved.soundEnabled : true
  );
  const [pluckedIds, setPluckedIds] = useState(saved?.pluckedIds || []);
  const [results, setResults] = useState(saved?.results || []);
  const [wishInput, setWishInput] = useState('');
  const [activeOracle, setActiveOracle] = useState(null);
  const [burstTrigger, setBurstTrigger] = useState(0);
  const [installPrompt, setInstallPrompt] = useState(null);

  // Timed "12 Campanadas" state
  const [timedPhase, setTimedPhase] = useState('idle'); // 'idle' | 'prep' | 'running' | 'timeup'
  const [prepCount, setPrepCount] = useState(3);
  const [currentChime, setCurrentChime] = useState(0);
  const [chimePulseKey, setChimePulseKey] = useState(0);
  const [timeLeftMs, setTimeLeftMs] = useState(TOTAL_TIMED_MS);
  const [lastFlashResult, setLastFlashResult] = useState(null);
  const [timedStats, setTimedStats] = useState(saved?.timedStats || null);

  const startedAtRef = useRef(null);
  const lastChimeFiredRef = useRef(0);
  const soundRef = useRef(soundEnabled);
  const resultsLenRef = useRef(results.length);
  const prevUnlockedRef = useRef(isUnlocked);
  const pendingTimersRef = useRef(new Set());

  const scheduleTimeout = useCallback((fn, delay) => {
    const id = setTimeout(() => {
      pendingTimersRef.current.delete(id);
      fn();
    }, delay);
    pendingTimersRef.current.add(id);
    return id;
  }, []);

  useEffect(() => {
    const timers = pendingTimersRef.current;
    return () => {
      timers.forEach((id) => clearTimeout(id));
      timers.clear();
    };
  }, []);

  useEffect(() => {
    soundRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    resultsLenRef.current = results.length;
  }, [results.length]);

  // Live unlock & NYE midnight countdown ticker (pauses once unlocked on ritual/summary or after midnight)
  useEffect(() => {
    const needsTicker =
      !isUnlocked ||
      (!timeStatus.isNewYear && (screen === 'door' || screen === 'welcome'));
    if (!needsTicker) return;

    const id = setInterval(() => {
      const nextStatus = getTimeStatus();
      setTimeStatus(nextStatus);
      if (!prevUnlockedRef.current && nextStatus.isUnlocked) {
        prevUnlockedRef.current = true;
        playCelebrationFanfare(soundRef.current);
      } else {
        prevUnlockedRef.current = nextStatus.isUnlocked;
      }
    }, 1000);
    return () => clearInterval(id);
  }, [isUnlocked, timeStatus.isNewYear, screen]);

  // Keep locked users on door or welcome screen
  useEffect(() => {
    if (!isUnlocked && screen !== 'welcome' && screen !== 'door') {
      setTimedPhase('idle');
      setActiveOracle(null);
      setScreen('welcome');
    }
  }, [isUnlocked, screen]);

  // Capture Android/Chrome PWA install prompt
  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  // Debounced persistence to avoid synchronous localStorage writes on every keystroke
  useEffect(() => {
    const id = setTimeout(() => {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            gameMode,
            playerName,
            grapeColor,
            soundEnabled,
            pluckedIds,
            results,
            timedStats
          })
        );
      } catch {
        // Ignore storage quota issues
      }
    }, 180);
    return () => clearTimeout(id);
  }, [gameMode, playerName, grapeColor, soundEnabled, pluckedIds, results, timedStats]);

  // Prep 3-2-1 ("Cuartos") effect for Timed Mode
  useEffect(() => {
    if (screen !== 'ritual' || gameMode !== 'timed' || timedPhase !== 'prep') return;

    playQuarterChime(soundRef.current, prepCount);

    const timer = setTimeout(() => {
      if (prepCount > 1) {
        setPrepCount((c) => c - 1);
      } else {
        startedAtRef.current = performance.now();
        lastChimeFiredRef.current = 1;
        setCurrentChime(1);
        setChimePulseKey((k) => k + 1);
        setTimeLeftMs(TOTAL_TIMED_MS);
        setTimedPhase('running');
        playBellChime(soundRef.current, 1);
      }
    }, 880);

    return () => clearTimeout(timer);
  }, [screen, gameMode, timedPhase, prepCount]);

  // Active 12 Campanadas clock effect
  useEffect(() => {
    if (screen !== 'ritual' || gameMode !== 'timed' || timedPhase !== 'running') return;

    const tick = setInterval(() => {
      if (!startedAtRef.current) return;
      const elapsed = performance.now() - startedAtRef.current;
      const remaining = Math.max(0, TOTAL_TIMED_MS - elapsed);
      setTimeLeftMs(remaining);

      const expectedChime = Math.min(
        TOTAL_CHIMES,
        Math.floor(elapsed / CHIME_INTERVAL_MS) + 1
      );
      if (expectedChime > lastChimeFiredRef.current) {
        lastChimeFiredRef.current = expectedChime;
        setCurrentChime(expectedChime);
        setChimePulseKey((k) => k + 1);
        playBellChime(soundRef.current, expectedChime);
      }

      if (elapsed >= TOTAL_TIMED_MS) {
        clearInterval(tick);
        if (resultsLenRef.current < 12) {
          setTimedPhase('timeup');
          playTimeUp(soundRef.current);
        }
      }
    }, 50);

    return () => clearInterval(tick);
  }, [screen, gameMode, timedPhase]);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((s) => !s);
  }, []);

  const handleToggleColor = useCallback(() => {
    setGrapeColor((c) => (c === 'purple' ? 'green' : 'purple'));
  }, []);

  const handleChangeName = useCallback((value) => {
    setPlayerName(value);
    if (value.trim()) setNameError(false);
  }, []);

  const handleEnterDoor = useCallback(() => {
    setScreen(isUnlocked && resultsLenRef.current >= 12 ? 'summary' : 'welcome');
  }, [isUnlocked]);

  const handleInstallApp = useCallback(async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    try {
      await installPrompt.userChoice;
    } catch {
      // Ignore
    }
    setInstallPrompt(null);
  }, [installPrompt]);

  const startTimedRitual = useCallback(() => {
    if (!isUnlocked) return;
    setGameMode('timed');
    setPluckedIds([]);
    setResults([]);
    setWishInput('');
    setActiveOracle(null);
    setLastFlashResult(null);
    setTimedStats(null);
    setCurrentChime(0);
    setTimeLeftMs(TOTAL_TIMED_MS);
    setPrepCount(3);
    setTimedPhase('prep');
    setScreen('ritual');
  }, [isUnlocked]);

  const startFreeRitual = useCallback(
    (fresh = false) => {
      if (!isUnlocked) return;
      setGameMode('free');
      setTimedPhase('idle');
      setLastFlashResult(null);
      if (fresh) {
        setPluckedIds([]);
        setResults([]);
        setWishInput('');
        setActiveOracle(null);
        setTimedStats(null);
      }
      setScreen('ritual');
    },
    [isUnlocked]
  );

  const handleStartFromWelcome = useCallback(
    (missingName) => {
      if (!isUnlocked) return;
      if (missingName) {
        setNameError(true);
        return;
      }
      setNameError(false);
      if (gameMode === 'timed') {
        startTimedRitual();
      } else {
        startFreeRitual(resultsLenRef.current >= 12);
      }
    },
    [isUnlocked, gameMode, startTimedRitual, startFreeRitual]
  );

  const handleStartFreshFree = useCallback(() => {
    startFreeRitual(true);
  }, [startFreeRitual]);

  const handleGoHome = useCallback(() => {
    setTimedPhase('idle');
    setActiveOracle(null);
    setScreen('welcome');
  }, []);

  const handlePluck = useCallback(
    (grapeId) => {
      if (!isUnlocked || results.length >= 12) return;
      const nextGrapeNumber = results.length + 1;

      if (gameMode === 'timed') {
        if (timedPhase !== 'running') return;
        playPluck(soundRef.current, nextGrapeNumber);
        const evaluation = evaluateGrapeWish({
          grapeNumber: nextGrapeNumber,
          wishText: wishInput
        });

        const updatedPlucked = [...pluckedIds, grapeId];
        const updatedResults = [...results, evaluation];

        setPluckedIds(updatedPlucked);
        setResults(updatedResults);
        setWishInput('');
        setLastFlashResult({ ...evaluation, flashId: Date.now() + Math.random() });

        if (updatedResults.length >= 12) {
          const elapsedSec = startedAtRef.current
            ? Number(((performance.now() - startedAtRef.current) / 1000).toFixed(1))
            : 36;
          setTimedPhase('idle');
          setTimedStats({ beatClock: true, elapsedSec, eatenCount: 12 });
          setScreen('summary');
          scheduleTimeout(() => {
            playCelebrationFanfare(soundRef.current);
            setBurstTrigger((n) => n + 1);
          }, 220);
        } else {
          scheduleTimeout(() => playReveal(soundRef.current, evaluation.probability), 110);
        }
        return;
      }

      if (activeOracle) return;
      playPluck(soundRef.current, nextGrapeNumber);
      const evaluation = evaluateGrapeWish({
        grapeNumber: nextGrapeNumber,
        wishText: wishInput
      });
      setActiveOracle({ grapeId, result: evaluation });
    },
    [isUnlocked, results, gameMode, timedPhase, wishInput, pluckedIds, activeOracle, scheduleTimeout]
  );

  const handleUpdateActiveWish = useCallback((newText) => {
    setActiveOracle((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        result: {
          ...prev.result,
          wish: newText,
          isSecret: newText.length === 0
        }
      };
    });
  }, []);

  const handleConfirmGrape = useCallback(() => {
    if (!activeOracle) return;
    playBite(soundRef.current);

    const updatedPlucked = [...pluckedIds, activeOracle.grapeId];
    const updatedResults = [...results, activeOracle.result];

    setPluckedIds(updatedPlucked);
    setResults(updatedResults);
    setWishInput('');
    setActiveOracle(null);

    if (updatedResults.length >= 12) {
      setTimedStats(null);
      setScreen('summary');
      scheduleTimeout(() => {
        playCelebrationFanfare(soundRef.current);
        setBurstTrigger((n) => n + 1);
      }, 220);
    }
  }, [activeOracle, pluckedIds, results, scheduleTimeout]);

  const handleRestart = useCallback(() => {
    if (gameMode === 'timed') {
      startTimedRitual();
    } else {
      startFreeRitual(true);
    }
  }, [gameMode, startTimedRitual, startFreeRitual]);

  const handleContinueRelaxedAfterTimeUp = useCallback(() => {
    setGameMode('free');
    setTimedPhase('idle');
    setLastFlashResult(null);
  }, []);

  const handleFinishPartialTimed = useCallback(() => {
    setTimedPhase('idle');
    setTimedStats({
      beatClock: false,
      elapsedSec: 36,
      eatenCount: resultsLenRef.current
    });
    setScreen('summary');
    scheduleTimeout(() => {
      playCelebrationFanfare(soundRef.current);
      setBurstTrigger((n) => n + 1);
    }, 200);
  }, [scheduleTimeout]);

  const handleToggleQuickWish = useCallback((chipText) => {
    setWishInput((prev) => (prev === chipText ? '' : chipText));
  }, []);

  const handleMoreFireworks = useCallback(() => {
    setBurstTrigger((n) => n + 1);
  }, []);

  return (
    <div className="app-viewport">
      <StarrySky />

      {/* Live celebration fireworks on summary screen */}
      {screen === 'summary' && (
        <FireworksCanvas
          active
          soundEnabled={soundEnabled}
          burstTrigger={burstTrigger}
        />
      )}

      {/* Mobile app shell */}
      <main className="phone-shell">
        {screen === 'door' && (
          <EntryDoor
            timeStatus={timeStatus}
            soundEnabled={soundEnabled}
            onToggleSound={handleToggleSound}
            onEnter={handleEnterDoor}
          />
        )}

        {screen === 'welcome' && (
          <WelcomeScreen
            timeStatus={timeStatus}
            isUnlocked={isUnlocked}
            soundEnabled={soundEnabled}
            onToggleSound={handleToggleSound}
            playerName={playerName}
            onChangeName={handleChangeName}
            nameError={nameError}
            gameMode={gameMode}
            onChangeMode={setGameMode}
            grapeColor={grapeColor}
            onChangeColor={setGrapeColor}
            resultsCount={results.length}
            onStart={handleStartFromWelcome}
            onStartFreshFree={handleStartFreshFree}
            installPrompt={installPrompt}
            onInstallApp={handleInstallApp}
          />
        )}

        {screen === 'ritual' && (
          <RitualScreen
            gameMode={gameMode}
            timedPhase={timedPhase}
            currentChime={currentChime}
            chimePulseKey={chimePulseKey}
            timeLeftMs={timeLeftMs}
            results={results}
            pluckedIds={pluckedIds}
            grapeColor={grapeColor}
            soundEnabled={soundEnabled}
            playerName={playerName}
            wishInput={wishInput}
            activeOracle={activeOracle}
            lastFlashResult={lastFlashResult}
            onGoHome={handleGoHome}
            onToggleColor={handleToggleColor}
            onToggleSound={handleToggleSound}
            onRestart={handleRestart}
            onPluck={handlePluck}
            onChangeWish={setWishInput}
            onToggleQuickWish={handleToggleQuickWish}
          />
        )}

        {screen === 'summary' && (
          <SummaryScreen
            playerName={playerName}
            results={results}
            timedStats={timedStats}
            onMoreFireworks={handleMoreFireworks}
            onRestart={handleRestart}
            onGoHome={handleGoHome}
          />
        )}
      </main>

      {/* Prep 3-2-1 Overlay for 12 Campanadas */}
      {screen === 'ritual' && gameMode === 'timed' && timedPhase === 'prep' && (
        <div className="prep-overlay" role="status" aria-live="polite">
          <div className="prep-card">
            <span className="prep-kicker">🔔 ¡ATENCIÓN A LOS CUARTOS!</span>
            <div key={prepCount} className="prep-number">
              {prepCount}
            </div>
            <p className="prep-sub">
              Prepara tu dedo sobre el racimo · 1 uva por campanada
            </p>
          </div>
        </div>
      )}

      {/* Time-Up Overlay if 12 bells ended before eating all 12 grapes */}
      {screen === 'ritual' && gameMode === 'timed' && timedPhase === 'timeup' && (
        <div
          className="oracle-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Fin de las campanadas"
        >
          <div className="oracle-card timeup-card">
            <span className="timeup-emoji">🔔😅</span>
            <h3 className="timeup-title">¡Se acabaron las 12 campanadas!</h3>
            <p className="timeup-score">
              Alcanzaste a comerte <strong>{results.length} de 12 uvas</strong>
            </p>
            <p className="timeup-msg">
              {results.length >= 9
                ? '¡Uy, casi casi! Te faltó un suspiro para coronar las 12 a tiempo.'
                : results.length >= 5
                  ? '¡Buen ritmo! Te atragantaste un poquito pero varios deseos quedaron pedidos.'
                  : '¡Las campanadas te cogieron desprevenido! Inténtalo otra vez con el dedo listo.'}
            </p>

            <div className="timeup-actions">
              <button type="button" className="primary-btn" onClick={startTimedRitual}>
                🔄 Reintentar las 12 campanadas
              </button>
              <button
                type="button"
                className="ghost-btn"
                onClick={handleContinueRelaxedAfterTimeUp}
              >
                🍇 Terminar las {12 - results.length} que faltan sin afán
              </button>
              {results.length > 0 && (
                <button
                  type="button"
                  className="text-link-btn"
                  onClick={handleFinishPartialTimed}
                >
                  🎆 Ver resumen con mis {results.length} uvas
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Oracle probability reveal modal (Free Mode) */}
      {activeOracle && (
        <OracleModal
          result={activeOracle.result}
          playerName={playerName}
          grapeColor={grapeColor}
          soundEnabled={soundEnabled}
          onConfirm={handleConfirmGrape}
          onUpdateWish={handleUpdateActiveWish}
        />
      )}
    </div>
  );
}
