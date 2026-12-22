import type { PracticeTemplate, PracticeTemplateItem } from '../types/yoga';

const pose = (poseId: string): PracticeTemplateItem => ({
  type: 'pose',
  poseId,
  breathing: {
    direction: 'hold',
    seconds: 4,
    cycles: 1,
  },
});

const sequence = (
  sequenceId: string,
  repetitions: number
): PracticeTemplateItem => ({
  type: 'sequence',
  sequenceId,
  repetitions,
});

const sunSalutations = (): PracticeTemplateItem[] => [
  sequence('sun-salutation-a', 3),
  sequence('sun-salutation-b', 2),
];

const standingSequence = (): PracticeTemplateItem[] => [
  pose('forward-fold-big-toe-hold'),
  pose('forward-fold-hands-under-feet'),
  pose('triangle-pose'),
  pose('revolved-triangle'),
  pose('extended-side-angle'),
  pose('revolved-side-angle'),
  pose('wide-legged-forward-fold-a'),
  pose('wide-legged-forward-fold-b'),
  pose('wide-legged-forward-fold-c'),
  pose('wide-legged-forward-fold-d'),
  pose('pyramid-pose'),
  pose('hand-to-big-toe-pose-center'),
  pose('hand-to-big-toe-pose-side'),
  pose('hand-to-big-toe-pose-handsless'),
  pose('half-bound-standing-lotus'),
  pose('chair-pose'),
  pose('warrior-one'),
  pose('warrior-two'),
];

const seatedSequence = (): PracticeTemplateItem[] => [
  pose('staff-pose'),
  pose('seated-forward-fold-a'),
  pose('seated-forward-fold-b'),
  pose('seated-forward-fold-c'),
  pose('reverse-plank'),
  pose('half-bound-seated-lotus'),
  pose('three-limbed-forward-fold'),
  pose('head-to-knee'),
  pose('marichyasana'),
  pose('marichyasana-revolved'),
  pose('boat-pose'),
];

const shortFinishingSequence = (): PracticeTemplateItem[] => [
  pose('full-lotus-pose'),
  pose('scale-pose'),
  pose('corpse-pose'),
];

const fullFinishingSequence = (): PracticeTemplateItem[] => [
  pose('seated-lotus-fold'),
  ...shortFinishingSequence(),
];

export const practiceTemplates: PracticeTemplate[] = [
  {
    id: 'sun-a-x10',
    name: 'Sun Salutation A × 10',
    description: 'Ten rounds of Sun Salutation A.',
    items: [
      sequence('sun-salutation-a', 10),
    ],
  },
  {
    id: 'sun-a-b-x5',
    name: 'Sun Salutation A × 5 + B × 5',
    description: 'Five rounds of each Sun Salutation.',
    items: [
      sequence('sun-salutation-a', 5),
      sequence('sun-salutation-b', 5),
    ],
  },
  {
    id: 'full-ashtanga-flow',
    name: 'Full Ashtanga Flow',
    description: 'Sun salutations, standing sequence, seated sequence and finishing poses.',
    items: [
      ...sunSalutations(),
      ...standingSequence(),
      ...seatedSequence(),
      ...fullFinishingSequence(),
    ],
  },
  {
    id: 'standing-short-finish',
    name: 'Sun Salutations + Standing + Short Finish',
    description: 'Sun salutations, standing sequence and three finishing poses.',
    items: [
      ...sunSalutations(),
      ...standingSequence(),
      ...shortFinishingSequence(),
    ],
  },
  {
    id: 'standing-full-finish',
    name: 'Sun Salutations + Standing + Full Finish',
    description: 'Sun salutations, standing sequence and all available finishing poses.',
    items: [
      ...sunSalutations(),
      ...standingSequence(),
      ...fullFinishingSequence(),
    ],
  },
  {
    id: 'seated-short-finish',
    name: 'Sun Salutations + Seated + Short Finish',
    description: 'Sun salutations, seated sequence and three finishing poses.',
    items: [
      ...sunSalutations(),
      ...seatedSequence(),
      ...shortFinishingSequence(),
    ],
  },
];
