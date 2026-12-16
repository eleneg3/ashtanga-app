export type YogaPose = {
  id: string;
  name: string;
  sanskritName: string;
  description: string;
  imageUrl: string;
};

export type FlowPose = {
  id: string;
  poseId: string;
  duration: number;
};

export type YogaFlow = {
  id: string;
  name: string;
  poses: FlowPose[];
};

// Settings for one pose's breathing rhythm
export type BreathingSettings = {
  inhaleSeconds: number;
  exhaleSeconds: number;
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

// A sequence added to a custom flow
export type FlowSequenceItem = {
  id: string;
  type: 'sequence';
  sequenceId: string;
  steps: FlowSequenceStep[];
};

// An editor item can be either an individual pose or a sequence
export type FlowItem = FlowPoseItem | FlowSequenceItem;
