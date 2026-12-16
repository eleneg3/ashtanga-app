import type { YogaPose } from '../types/yoga';

export const poses: YogaPose[] = [
  {
    id: 'child-pose',
    name: "Child's Pose",
    sanskritName: 'Balasana',
    description: 'A resting pose that gently stretches the back and hips.',
    imageUrl: '/poses/child-pose.png',
  },
  {
    id: 'downward-dog',
    name: 'Downward Facing Dog',
    sanskritName: 'Adho Mukha Svanasana',
    description: 'A pose that stretches the shoulders, hamstrings and calves.',
    imageUrl: '/poses/downward-dog.png',
  },
  {
    id: 'warrior-two',
    name: 'Warrior II',
    sanskritName: 'Virabhadrasana II',
    description: 'A standing pose that develops strength and balance.',
    imageUrl: '/poses/warrior-two.png',
  },
  {
    id: 'tree-pose',
    name: 'Tree Pose',
    sanskritName: 'Vrksasana',
    description: 'A balancing pose that develops stability and concentration.',
    imageUrl: '/poses/tree-pose.png',
  },
  {
    id: 'cobra-pose',
    name: 'Cobra Pose',
    sanskritName: 'Bhujangasana',
    description: 'A gentle backbend that opens the chest.',
    imageUrl: '/poses/cobra-pose.png',
  },
];