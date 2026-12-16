import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

import type {
  FlowItem,
  YogaPose,
  YogaSequence,
} from '../types/yoga';

type FlowItemCardProps = {
  item: FlowItem;
  poses: YogaPose[];
  sequences: YogaSequence[];
  onRemove: (id: string) => void;
};

function FlowItemCard({
  item,
  poses,
  sequences,
  onRemove,
}: FlowItemCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const isPose = item.type === 'pose';

  const pose = isPose
    ? poses.find((pose) => pose.id === item.poseId)
    : null;

  const sequence = !isPose
    ? sequences.find((sequence) => sequence.id === item.sequenceId)
    : null;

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
        aria-label={`Reorder ${isPose ? pose?.name : sequence?.name}`}
      >
        ⠿
      </button>

      <div className="flow-pose-info">
        <strong>
          {isPose ? pose?.name : sequence?.name}
        </strong>

        {isPose ? (
          <span>Individual pose</span>
        ) : (
          <span>
            Sequence · {item.repetitions} {item.repetitions === 1 ? 'round' : 'rounds'}
          </span>
        )}
      </div>

      <button
        type="button"
        className="remove-button"
        onClick={() => onRemove(item.id)}
      >
        Remove
      </button>
    </li>
  );
}

export default FlowItemCard;
