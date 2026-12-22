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
  {
    id: 'sun-salutation-b',
    name: 'Sun Salutation B',
    description: 'A flowing sequence incorporating Chair Pose, Sun Salutation movements and Warrior I on both sides.',
    imageUrl: '/poses/sun-salutation-b.png',
    steps: [
        {
        poseId: 'mountain-pose',
        breathing: { inhaleSeconds: 4, exhaleSeconds: 4, cycles: 1 },
        },
        {
        poseId: 'chair-pose',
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
        poseId: 'chaturanga',
        breathing: { inhaleSeconds: 4, exhaleSeconds: 4, cycles: 1 },
        },
        {
        poseId: 'upward-facing-dog',
        breathing: { inhaleSeconds: 4, exhaleSeconds: 4, cycles: 1 },
        },
        {
        poseId: 'downward-dog',
        breathing: { inhaleSeconds: 4, exhaleSeconds: 4, cycles: 1 },
        },
        {
        poseId: 'warrior-one',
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
        breathing: { inhaleSeconds: 4, exhaleSeconds: 4, cycles: 1 },
        },
        {
        poseId: 'warrior-one',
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
        {
        poseId: 'halfway-lift',
        breathing: { inhaleSeconds: 4, exhaleSeconds: 4, cycles: 1 },
        },
        {
        poseId: 'standing-forward-fold',
        breathing: { inhaleSeconds: 4, exhaleSeconds: 4, cycles: 1 },
        },
        {
        poseId: 'chair-pose',
        breathing: { inhaleSeconds: 4, exhaleSeconds: 4, cycles: 1 },
        },
        {
        poseId: 'mountain-pose',
        breathing: { inhaleSeconds: 4, exhaleSeconds: 4, cycles: 1 },
        },
  ],
},
];
