import { useEffect, useState } from 'react';
import type { GeneratedFlowStep } from '../types/yoga';
import { useBreathingTimer } from './useBreathingTimer';
import { poses } from '../data/poses';

export function usePracticePlayer(steps: GeneratedFlowStep[]) {
  const timer = useBreathingTimer();

  const [currentStepIndex, setCurrentStepIndex] =
    useState<number | null>(null);

  const [isFinished, setIsFinished] = useState(false);
  const [announcementVersion, setAnnouncementVersion] = useState(0);

  const currentStep =
    currentStepIndex !== null
      ? steps[currentStepIndex] ?? null
      : null;

  useEffect(() => {
    if (!currentStep || !('speechSynthesis' in window)) {
      return;
    }

    let announcement = '';

    if (currentStep.type === 'pose-practice') {
      const { step } = currentStep;

      // Only announce when entering a pose.
      if (step.action === 'enter') {
        if (timer.phase !== 'inhale' || !timer.isRunning) return;

        const side = step.side ? `, ${step.side} side` : '';
        announcement = `${poses.find((p) => p.id === step.poseId)?.name ?? ''}${side}, inhale`;
      } 
      
      else if (step.action === 'hold') {
        if (timer.phase !== 'inhale' || timer.currentBreath !== 1) return;

        const side = step.side ? `, ${step.side} side` : '';
        announcement = `${poses.find((p) => p.id === step.poseId)?.name ?? ''}${side}, hold`;
      }

      // Announce the movement to the second side.
      else if (step.action === 'switch-sides') {
        if (timer.phase !== 'inhale' || !timer.isRunning) return;

        announcement = `Move to the other side`;
      }

      // Announce when leaving the pose.
      else if (step.action === 'exit') {
        const pose = poses.find((p) => p.id === step.poseId);
        announcement = `${pose?.name ?? 'Pose'}, release`;
      }

      // No announcements during holds.
      else {
        return;
      }
    } else {
      // Keep the existing behavior for sequences and transitions.
      if (
        !timer.isRunning ||
        (timer.phase !== 'inhale' && timer.phase !== 'exhale')
      ) {
        return;
      }

      const poseId = currentStep.poseId;
      const pose = poses.find((p) => p.id === poseId);

      if (!pose) return;

      if (currentStep.breathing.direction === 'hold') {
        if (timer.phase !== 'inhale' || timer.currentBreath !== 1) {
          return;
        }

        announcement = `${pose.name}. Hold.`;
      } else {
        announcement = `${pose.name}. ${timer.phase}.`;
      }

      announcement = `${pose.name}. ${timer.phase}.`;
    }

    if (!announcement) return;

    const utterance = new SpeechSynthesisUtterance(announcement);
    utterance.rate = 0.9;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);

    return () => {
      window.speechSynthesis.cancel();
    };
}, [currentStep, timer.phase, timer.isRunning, announcementVersion]);

  function startStep(index: number) {
    const step = steps[index];

    if (!step) return;

    if (step.type === 'pose-practice') {
      const { breaths } = step.step;

      if (breaths !== null) {
        timer.start('hold', breaths, step.breathing.seconds);
      } else {
        timer.reset();
      }

      return;
    }

    timer.start(
      step.breathing.direction,
      step.breathing.cycles,
      step.breathing.seconds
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

  function repeatStep() {
    if (currentStepIndex === null) return;

    timer.reset();
    startStep(currentStepIndex);
    setAnnouncementVersion((version) => version + 1);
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
    repeatStep,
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
