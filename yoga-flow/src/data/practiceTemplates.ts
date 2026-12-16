import type { PracticeTemplate } from '../types/yoga';

export const practiceTemplates: PracticeTemplate[] = [
  {
    id: 'sun-a-x10',
    name: 'Sun Salutation A × 10',
    description: 'Ten rounds of Sun Salutation A.',
    items: [
      {
        type: 'sequence',
        sequenceId: 'sun-salutation-a',
        repetitions: 10,
      },
    ],
  },
];
