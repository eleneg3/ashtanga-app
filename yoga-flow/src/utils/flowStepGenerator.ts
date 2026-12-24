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

const toeBalanceGroup = [
  'hand-to-big-toe-pose-center',
  'hand-to-big-toe-pose-side',
  'hand-to-big-toe-pose-handsless',
];

type PoseFlowItem = Extract<FlowItem, { type: 'pose' }>;

function appendExitTransition(
  generatedSteps: GeneratedFlowStep[],
  item: PoseFlowItem,
  practice: PosePractice
) {
  if (
    practice.exitTransition === 'vinyasa' ||
    practice.exitTransition === 'mountain-pose'
  ) {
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
}

export function generateFlowSteps(
  items: FlowItem[],
  practices: PosePractice[] = posePractices
): GeneratedFlowStep[] {
  const generatedSteps: GeneratedFlowStep[] = [];

  for (let index = 0; index < items.length; index++) {
    const item = items[index];
    const group = items.slice(index, index + toeBalanceGroup.length);

    const isToeBalanceGroup =
      group.length === toeBalanceGroup.length &&
      group.every(
        (groupItem, groupIndex) =>
          groupItem.type === 'pose' &&
          groupItem.poseId === toeBalanceGroup[groupIndex]
      );

    if (isToeBalanceGroup) {
      const groupedPoses = group.map((groupItem) => {
        if (groupItem.type !== 'pose') return null;

        const practice = practices.find(
          (entry) => entry.poseId === groupItem.poseId
        );

        if (!practice) return null;

        return {
          item: groupItem,
          practice,
          steps: generatePracticeSteps(practice),
        };
      });

      const validGroup = groupedPoses.filter(
        (entry): entry is NonNullable<typeof entry> => entry !== null
      );

      if (validGroup.length === toeBalanceGroup.length) {
        // First, generate all right-side steps.
        validGroup.forEach(({ item, steps }) => {
          steps
            .filter((step) => step.side === 'right')
            .forEach((step, stepIndex) => {
              generatedSteps.push({
                id: `${item.id}-right-${stepIndex + 1}`,
                type: 'pose-practice',
                flowItemId: item.id,
                step,
                breathing: item.breathing,
              });
            });
        });

        // Switch sides once, after all three right-side poses.
        const switchStep = validGroup[0].steps.find(
          (step) => step.action === 'switch-sides'
        );

        if (switchStep) {
          generatedSteps.push({
            id: `${validGroup[0].item.id}-switch-sides`,
            type: 'pose-practice',
            flowItemId: validGroup[0].item.id,
            step: switchStep,
            breathing: validGroup[0].item.breathing,
          });
        }

        // Now generate all left-side holds.
        validGroup.forEach(({ item, steps }) => {
          steps
            .filter((step) => step.action === 'hold' && step.side === 'left')
            .forEach((step, stepIndex) => {
              generatedSteps.push({
                id: `${item.id}-left-${stepIndex + 1}`,
                type: 'pose-practice',
                flowItemId: item.id,
                step,
                breathing: item.breathing,
              });
            });
        });

        // Add the exit transition after the entire group.
        const lastPose = validGroup[validGroup.length - 1];

        if (lastPose) {
          appendExitTransition(
            generatedSteps,
            lastPose.item,
            lastPose.practice
          );
        }

        // Skip the next two items because we've already processed them.
        index += toeBalanceGroup.length - 1;
        continue;
      }
    }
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
        continue;
      }

      const poseSteps = generatePracticeSteps(practice);
      
      poseSteps.forEach((step, stepIndex) => {
        generatedSteps.push({
          id: `${item.id}-step-${stepIndex + 1}`,
          type: 'pose-practice',
          flowItemId: item.id,
          step,
          breathing: item.breathing,
        });
      });

      appendExitTransition(generatedSteps, item, practice);

      continue;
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
  }

  return generatedSteps;
}