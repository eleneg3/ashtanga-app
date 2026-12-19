import type {
  FlowItem,
  GeneratedFlowStep,
  PosePractice,
} from '../types/yoga';

import { posePractices } from '../data/posePractices';
import { generatePracticeSteps } from './practiceStepGenerator';

export function generateFlowSteps(
  items: FlowItem[],
  practices: PosePractice[] = posePractices
): GeneratedFlowStep[] {
  const generatedSteps: GeneratedFlowStep[] = [];

  items.forEach((item) => {
    // Handle individual poses
    if (item.type === 'pose') {
      const practice = practices.find(
        (entry) => entry.poseId === item.poseId
      );

      // If practice instructions don't exist yet,
      // preserve the pose using its default breathing settings.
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

      // Generate the detailed practice steps for this pose.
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

      return;
    }

    // Handle sequences and transitions.
    // Each repetition includes every movement in the sequence.
    for (
      let repetition = 1;
      repetition <= item.repetitions;
      repetition++
    ) {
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
