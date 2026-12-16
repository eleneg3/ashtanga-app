import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

import type { YogaPose, FlowPose } from '../types/yoga';

type FlowPoseItemProps = {
  flowPose: FlowPose;
  pose: YogaPose;
  onRemove: (id: string) => void;
};

function FlowPoseItem({
  flowPose,
  pose,
  onRemove,
}: FlowPoseItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: flowPose.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <li
      ref={setNodeRef}
      style={style}
      className="flow-pose-item"
    >
      <button
        type="button"
        className="drag-handle"
        {...attributes}
        {...listeners}
        aria-label={`Reorder ${pose.name}`}
      >
        ⠿
      </button>

      <div className="flow-pose-info">
        <strong>{pose.name}</strong>
        <span>{flowPose.duration} seconds</span>
      </div>

      <button
        type="button"
        className="remove-button"
        onClick={() => onRemove(flowPose.id)}
      >
        Remove
      </button>
    </li>
  );
}

export default FlowPoseItem;
