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