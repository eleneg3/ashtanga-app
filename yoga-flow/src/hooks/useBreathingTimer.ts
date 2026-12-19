import { useEffect, useState } from 'react';

export type BreathingPhase =
  | 'idle'
  | 'inhale'
  | 'exhale'
  | 'complete';

export function useBreathingTimer() {
  const [phase, setPhase] = useState<BreathingPhase>('idle');
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [currentBreath, setCurrentBreath] = useState(0);
  const [totalBreaths, setTotalBreaths] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const [inhaleSeconds, setInhaleSeconds] = useState(4);
  const [exhaleSeconds, setExhaleSeconds] = useState(4);

  useEffect(() => {
    if (!isRunning) return;

    const timer = window.setTimeout(() => {
      if (remainingSeconds > 1) {
        setRemainingSeconds((seconds) => seconds - 1);
        return;
      }

      if (phase === 'inhale') {
        setPhase('exhale');
        setRemainingSeconds(exhaleSeconds);
        return;
      }

      if (phase === 'exhale') {
        if (currentBreath < totalBreaths) {
          setCurrentBreath((breath) => breath + 1);
          setPhase('inhale');
          setRemainingSeconds(inhaleSeconds);
        } else {
          setPhase('complete');
          setRemainingSeconds(0);
          setIsRunning(false);
        }
      }
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [
    isRunning,
    phase,
    remainingSeconds,
    currentBreath,
    totalBreaths,
    inhaleSeconds,
    exhaleSeconds,
  ]);

  function start(
    breaths: number,
    inhale: number,
    exhale: number
  ) {
    if (breaths <= 0 || inhale <= 0 || exhale <= 0) return;

    setTotalBreaths(breaths);
    setCurrentBreath(1);
    setInhaleSeconds(inhale);
    setExhaleSeconds(exhale);
    setPhase('inhale');
    setRemainingSeconds(inhale);
    setIsRunning(true);
  }

  function pause() {
    setIsRunning(false);
  }

  function resume() {
    if (phase !== 'idle' && phase !== 'complete') {
      setIsRunning(true);
    }
  }

  function reset() {
    setIsRunning(false);
    setPhase('idle');
    setRemainingSeconds(0);
    setCurrentBreath(0);
    setTotalBreaths(0);
  }

  return {
    phase,
    remainingSeconds,
    currentBreath,
    totalBreaths,
    isRunning,
    start,
    pause,
    resume,
    reset,
  };
}
