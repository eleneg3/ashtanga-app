import { useEffect, useState } from 'react';
import type { GeneratedFlowStep } from '../types/yoga';
import { useBreathingTimer } from './useBreathingTimer';

export function usePracticePlayer(steps: GeneratedFlowStep[]) {
  const timer = useBreathingTimer();

  const [currentStepIndex, setCurrentStepIndex] =
    useState<number | null>(null);

  const [isFinished, setIsFinished] = useState(false);

  const currentStep =
    currentStepIndex !== null
      ? steps[currentStepIndex] ?? null
      : null;

  function startStep(index: number) {
    const step = steps[index];

    if (!step) return;

    if (step.type === 'pose-practice') {
      const { breaths } = step.step;

      if (breaths !== null) {
        timer.start(
          breaths,
          step.breathing.inhaleSeconds,
          step.breathing.exhaleSeconds
        );
      } else {
        timer.reset();
      }

      return;
    }

    if (step.type === 'unconfigured-pose') {
      timer.start(
        step.breathing.cycles,
        step.breathing.inhaleSeconds,
        step.breathing.exhaleSeconds
      );

      return;
    }

    // Sequence and transition movements
    timer.start(
      step.breathing.cycles,
      step.breathing.inhaleSeconds,
      step.breathing.exhaleSeconds
    );
  }

  function startPractice() {
    if (steps.length === 0) return;

    timer.reset();
    setCurrentStepIndex(0);
    setIsFinished(false);
    startStep(0);
  }

  function nextStep() {
    if (currentStepIndex === null) return;

    const nextIndex = currentStepIndex + 1;

    if (nextIndex >= steps.length) {
      timer.reset();
      setCurrentStepIndex(null);
      setIsFinished(true);
      return;
    }

    setCurrentStepIndex(nextIndex);
    startStep(nextIndex);
  }

  useEffect(() => {
    if (timer.phase !== 'complete' || currentStepIndex === null) {
        return;
    }

    const timeout = window.setTimeout(() => {
        const nextIndex = currentStepIndex + 1;

        if (nextIndex >= steps.length) {
            timer.reset();
            setCurrentStepIndex(null);
            setIsFinished(true);
            return;
        }

        setCurrentStepIndex(nextIndex);
        startStep(nextIndex);
    }, 0);

    return () => window.clearTimeout(timeout);
    }, [timer.phase, currentStepIndex, steps]);

  function resetPractice() {
    timer.reset();
    setCurrentStepIndex(null);
    setIsFinished(false);
  }

  return {
    currentStep,
    currentStepIndex,
    totalSteps: steps.length,
    isFinished,

    phase: timer.phase,
    remainingSeconds: timer.remainingSeconds,
    currentBreath: timer.currentBreath,
    totalBreaths: timer.totalBreaths,
    isRunning: timer.isRunning,

    startPractice,
    pause: timer.pause,
    resume: timer.resume,
    nextStep,
    resetPractice,
  };
}
