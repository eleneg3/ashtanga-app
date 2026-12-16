import type { YogaSequence } from '../types/yoga';

export const sequences: YogaSequence[] = [
  {
    id: 'sun-salutation-a',
    name: 'Sun Salutation A',
    description: 'A flowing sequence combining standing poses, forward folds and backbends.',
    imageUrl: '/poses/sun-salutation-a.png',
    steps: [
      {
        poseId: 'mountain-pose',
        breathing: { inhaleSeconds: 4, exhaleSeconds: 4, cycles: 1 },
      },
      {
        poseId: 'upward-salute',
        breathing: { inhaleSeconds: 4, exhaleSeconds: 4, cycles: 1 },
      },
      {
        poseId: 'standing-forward-fold',
        breathing: { inhaleSeconds: 4, exhaleSeconds: 4, cycles: 1 },
      },
      {
        poseId: 'halfway-lift',
        breathing: { inhaleSeconds: 4, exhaleSeconds: 4, cycles: 1 },
      },
      {
        poseId: 'plank-pose',
        breathing: { inhaleSeconds: 4, exhaleSeconds: 4, cycles: 1 },
      },
      {
        poseId: 'chaturanga',
        breathing: { inhaleSeconds: 4, exhaleSeconds: 4, cycles: 1 },
      },
      {
        poseId: 'upward-facing-dog',
        breathing: { inhaleSeconds: 4, exhaleSeconds: 4, cycles: 1 },
      },
      {
        poseId: 'downward-dog',
        breathing: { inhaleSeconds: 4, exhaleSeconds: 4, cycles: 5 },
      },
    ],
  },
];
