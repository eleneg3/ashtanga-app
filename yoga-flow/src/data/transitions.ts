import type { YogaTransition } from '../types/yoga';

const movementBreath = {
  seconds: 4,
  cycles: 1,
};

export const transitions: YogaTransition[] = [
  {
    id: 'full-vinyasa',
    name: 'Full Vinyasa',
    description: 'A flowing transition through Chaturanga, Upward-Facing Dog and Downward-Facing Dog.',
    imageUrl: '/poses/full-vinyasa.png',
    steps: [
      {
        poseId: 'plank-pose',
        breathing: { direction: 'inhale', ...movementBreath },
      },
      {
        poseId: 'chaturanga',
        breathing: { direction: 'exhale', ...movementBreath },
      },
      {
        poseId: 'upward-facing-dog',
        breathing: { direction: 'inhale', ...movementBreath },
      },
      {
        poseId: 'downward-dog',
        breathing: { direction: 'exhale', ...movementBreath },
      },
    ],
  },
  {
    id: 'half-vinyasa',
    name: 'Half Vinyasa',
    description: 'A shorter vinyasa transition.',
    imageUrl: '/poses/half-vinyasa.png',
    steps: [
      {
        poseId: 'plank-pose',
        breathing: { direction: 'inhale', ...movementBreath },
      },
      {
        poseId: 'chaturanga',
        breathing: { direction: 'exhale', ...movementBreath },
      },
      {
        poseId: 'upward-facing-dog',
        breathing: { direction: 'inhale', ...movementBreath },
      },
    ],
  },
  {
    id: 'return-to-samasthiti',
    name: 'Return to Samasthiti',
    description: 'Return to the standing starting position.',
    imageUrl: '/poses/mountain-pose.png',
    steps: [
      {
        poseId: 'mountain-pose',
        breathing: { direction: 'inhale', ...movementBreath },
      },
    ],
  },
];
