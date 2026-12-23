import type {
  FlowItem,
  GeneratedFlowStep,
  PosePractice,
} from '../types/yoga';

import { posePractices } from '../data/posePractices';
import { transitions } from '../data/transitions';
import { generatePracticeSteps } from './practiceStepGenerator';

const simpleTransitions = {
  'lift-up': {
    poseId: 'mountain-pose',
    direction: 'inhale' as const,
    seconds: 4,
  },
  'sit-up': {
    poseId: 'staff-pose',
    direction: 'inhale' as const,
    seconds: 4,
  },
};

export function generateFlowSteps(
  items: FlowItem[],
  practices: PosePractice[] = posePractices
): GeneratedFlowStep[] {
  const generatedSteps: GeneratedFlowStep[] = [];

  items.forEach((item) => {
    if (item.type === 'pose') {
      const practice = practices.find(
        (entry) => entry.poseId === item.poseId
      );

      if (!practice) {
        generatedSteps.push({
          id: `${item.id}-unconfigured`,
          type: 'unconfigured-pose',
          flowItemId: item.id,
          poseId: item.poseId,
          breathing: item.breathing,
        });
        return;
      }

      const poseSteps = generatePracticeSteps(practice);

      poseSteps.forEach((step, index) => {
        generatedSteps.push({
          id: `${item.id}-step-${index + 1}`,
          type: 'pose-practice',
          flowItemId: item.id,
          step,
          breathing: item.breathing,
        });
      });

      // Expand the pose's exit transition into timed movements.
      if (practice.exitTransition === 'vinyasa' ||
          practice.exitTransition === 'mountain-pose') {
        const transitionId =
          practice.exitTransition === 'vinyasa'
            ? 'full-vinyasa'
            : 'return-to-samasthiti';

        const transition = transitions.find(
          (entry) => entry.id === transitionId
        );

        transition?.steps.forEach((step, index) => {
          generatedSteps.push({
            id: `${item.id}-exit-${transitionId}-${index + 1}`,
            type: 'sequence-movement',
            flowItemId: item.id,
            sourceType: 'transition',
            sourceId: transitionId,
            repetition: 1,
            movementIndex: index + 1,
            poseId: step.poseId,
            breathing: step.breathing,
          });
        });
      }

      if (
        practice.exitTransition === 'lift-up' ||
        practice.exitTransition === 'sit-up'
      ) {
        const movement = simpleTransitions[practice.exitTransition];

        generatedSteps.push({
          id: `${item.id}-exit-${practice.exitTransition}`,
          type: 'sequence-movement',
          flowItemId: item.id,
          sourceType: 'transition',
          sourceId: practice.exitTransition,
          repetition: 1,
          movementIndex: 1,
          poseId: movement.poseId,
          breathing: {
            direction: movement.direction,
            seconds: movement.seconds,
            cycles: 1,
          },
        });
      }

      return;
    }

    for (let repetition = 1; repetition <= item.repetitions; repetition++) {
      item.steps.forEach((step, index) => {
        generatedSteps.push({
          id: `${item.id}-rep-${repetition}-step-${index + 1}`,
          type: 'sequence-movement',
          flowItemId: item.id,
          sourceType: item.sourceType,
          sourceId: item.sourceId,
          repetition,
          movementIndex: index + 1,
          poseId: step.poseId,
          breathing: step.breathing,
        });
      });
    }
  });

  return generatedSteps;
}