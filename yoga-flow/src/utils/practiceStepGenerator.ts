import type { PosePractice, PracticeStep } from '../types/yoga';

export function generatePracticeSteps(practice: PosePractice): PracticeStep[] {
  const steps: PracticeStep[] = [];

  if (practice.sides === 'center') {
    steps.push({
      poseId: practice.poseId,
      action: 'enter',
      side: 'center',
      breaths: practice.entryBreaths,
    });

    steps.push({
      poseId: practice.poseId,
      action: 'hold',
      side: 'center',
      breaths: practice.holdBreaths,
    });
  } else {
    steps.push({
      poseId: practice.poseId,
      action: 'enter',
      side: 'right',
      breaths: practice.entryBreaths,
    });

    steps.push({
      poseId: practice.poseId,
      action: 'hold',
      side: 'right',
      breaths: practice.holdBreaths,
    });

    if (practice.transitionBetweenSidesBreaths !== null) {
      steps.push({
        poseId: practice.poseId,
        action: 'switch-sides',
        side: 'left',
        breaths: practice.transitionBetweenSidesBreaths,
      });
    }

    steps.push({
      poseId: practice.poseId,
      action: 'hold',
      side: 'left',
      breaths: practice.holdBreaths,
    });
  }

  return steps;
}