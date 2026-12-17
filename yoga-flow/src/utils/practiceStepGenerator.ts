import type { PosePractice, PracticeStep } from '../types/yoga';

export function generatePracticeSteps(
  practice: PosePractice
): PracticeStep[] {
  const steps: PracticeStep[] = [];

  if (practice.sides === 'center') {
    // Enter the pose
    steps.push({
      poseId: practice.poseId,
      action: 'enter',
      side: 'center',
      breaths: practice.entryBreaths,
    });

    // Hold the pose
    steps.push({
      poseId: practice.poseId,
      action: 'hold',
      side: 'center',
      breaths: practice.holdBreaths,
    });
  } else {
    // Enter the right side
    steps.push({
      poseId: practice.poseId,
      action: 'enter',
      side: 'right',
      breaths: practice.entryBreaths,
    });

    // Hold the right side
    steps.push({
      poseId: practice.poseId,
      action: 'hold',
      side: 'right',
      breaths: practice.holdBreaths,
    });

    // Transition into the left side
    if (practice.transitionBetweenSidesBreaths !== null) {
      steps.push({
        poseId: practice.poseId,
        action: 'switch-sides',
        side: 'left',
        breaths: practice.transitionBetweenSidesBreaths,
      });
    }

    // Hold the left side
    steps.push({
      poseId: practice.poseId,
      action: 'hold',
      side: 'left',
      breaths: practice.holdBreaths,
    });
  }

  // Add an exit transition if one is defined
  if (practice.exitTransition !== null) {
    steps.push({
      poseId: practice.poseId,
      action: 'exit',
      side: null,
      breaths: null,
      transition: practice.exitTransition,
    });
  }

  return steps;
}
