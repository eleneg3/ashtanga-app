import { useEffect, useState } from 'react';
import type { BreathingDirection } from '../types/yoga';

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

  const [seconds, setSeconds] = useState(4);
  const [breathingDirection, setBreathingDirection] =
    useState<BreathingDirection>('hold');

  useEffect(() => {
    if (!isRunning) return;

    const timeout = window.setTimeout(() => {
      if (remainingSeconds > 1) {
        setRemainingSeconds((value) => value - 1);
        return;
      }

      // A single inhale or exhale movement finishes here.
      if (breathingDirection !== 'hold') {
        setPhase('complete');
        setRemainingSeconds(0);
        setIsRunning(false);
        return;
      }

      // Complete the inhale and begin the exhale.
      if (phase === 'inhale') {
        setPhase('exhale');
        setRemainingSeconds(seconds);
        return;
      }

      // Complete the exhale.
      if (phase === 'exhale') {
        if (currentBreath < totalBreaths) {
          setCurrentBreath((value) => value + 1);
          setPhase('inhale');
          setRemainingSeconds(seconds);
        } else {
          setPhase('complete');
          setRemainingSeconds(0);
          setIsRunning(false);
        }
      }
    }, 1000);

    return () => window.clearTimeout(timeout);
  }, [
    isRunning,
    phase,
    remainingSeconds,
    currentBreath,
    totalBreaths,
    seconds,
    breathingDirection,
  ]);

  function start(
    direction: BreathingDirection,
    cycles: number,
    duration: number
  ) {
    if (cycles <= 0 || duration <= 0) return;

    setBreathingDirection(direction);
    setSeconds(duration);
    setTotalBreaths(direction === 'hold' ? cycles : 1);
    setCurrentBreath(1);

    setPhase(direction === 'exhale' ? 'exhale' : 'inhale');
    setRemainingSeconds(duration);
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
