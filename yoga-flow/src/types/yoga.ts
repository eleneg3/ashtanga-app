export type YogaPose = {
  id: string;
  name: string;
  sanskritName: string;
  description: string;
  imageUrl: string;
};

export type PosePractice = {
  poseId: string;
  sides: 'center' | 'both';
  entryBreaths: number;
  holdBreaths: number;
  transitionBetweenSidesBreaths: number | null;
  exitTransition:
    | 'mountain-pose'
    | 'lift-up'
    | 'vinyasa'
    | 'sit-up'
    | null;
};

export type PracticeStep = {
  poseId: string;
  action: 'enter' | 'hold' | 'switch-sides' | 'exit';
  side: 'right' | 'left' | 'center' | null;
  breaths: number | null;
  transition?: PosePractice['exitTransition'];
};

export type GeneratedFlowStep =
  | {
      id: string;
      type: 'pose-practice';
      flowItemId: string;
      step: PracticeStep;
      breathing: BreathingSettings;
    }
  | {
      id: string;
      type: 'unconfigured-pose';
      flowItemId: string;
      poseId: string;
      breathing: BreathingSettings;
    }
  | {
      id: string;
      type: 'sequence-movement';
      flowItemId: string;
      sourceType: 'sequence' | 'transition';
      sourceId: string;
      repetition: number;
      movementIndex: number;
      poseId: string;
      breathing: BreathingSettings;
    };

export type FlowPose = {
  id: string;
  poseId: string;
  duration: number;
};

export type YogaFlow = {
  id: string;
  name: string;
  items: FlowItem[];
};

// Settings for one pose's breathing rhythm
export type BreathingDirection = 'inhale' | 'exhale' | 'hold';
export type BreathingSettings = {
  direction: BreathingDirection;
  seconds: number;
  cycles: number;
};

// A pose inside a predefined sequence
export type YogaSequenceStep = {
  poseId: string;
  breathing: BreathingSettings;
};

// A predefined sequence, such as Sun Salutation A
export type YogaSequence = {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  steps: YogaSequenceStep[];
};

export type YogaTransition = {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  steps: YogaSequenceStep[];
};

// A pose added individually to a custom flow
export type FlowPoseItem = {
  id: string;
  type: 'pose';
  poseId: string;
  breathing: BreathingSettings;
};

// A pose inside a sequence added to a custom flow
export type FlowSequenceStep = YogaSequenceStep & {
  id: string;
};

// A sequence or transition added to a custom flow
export type FlowSequenceItem = {
  id: string;
  type: 'sequence';
  sourceType: 'sequence' | 'transition';
  sourceId: string;
  sequenceId?: string;
  repetitions: number;
  steps: FlowSequenceStep[];
};

// An editor item can be either an individual pose or a sequence
export type FlowItem = FlowPoseItem | FlowSequenceItem;

export type PracticeTemplateItem =
  | {
      type: 'pose';
      poseId: string;
      breathing: BreathingSettings;
    }
  | {
      type: 'sequence';
      sequenceId: string;
      repetitions: number;
    };

export type PracticeTemplate = {
  id: string;
  name: string;
  description: string;
  items: PracticeTemplateItem[];
};
