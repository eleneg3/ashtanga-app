import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

import type {
  FlowItem,
  YogaPose,
  YogaSequence,
  YogaTransition,
} from '../types/yoga';

type FlowItemCardProps = {
  item: FlowItem;
  poses: YogaPose[];
  sequences: YogaSequence[];
  transitions: YogaTransition[];
  onRemove: (id: string) => void;
};

function FlowItemCard({
  item,
  poses,
  sequences,
  transitions,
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

  const sourceType = !isPose
    ? item.sourceType ?? 'sequence'
    : null;

  const sourceId = !isPose
    ? item.sourceId ?? item.sequenceId
    : undefined;

  const sequence = sourceType === 'sequence'
    ? sequences.find((sequence) => sequence.id === sourceId)
    : null;

  const transitionItem = sourceType === 'transition'
    ? transitions.find((transition) => transition.id === sourceId)
    : null;

  const itemName = isPose
    ? pose?.name
    : sequence?.name ?? transitionItem?.name;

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
        aria-label={`Reorder ${itemName ?? 'flow item'}`}
      >
        ⠿
      </button>

      <div className="flow-pose-info">
        <strong>{itemName ?? 'Unknown item'}</strong>

        {isPose ? (
          <span>Individual pose</span>
        ) : sourceType === 'transition' ? (
          <span>Transition</span>
        ) : (
          <span>
            Sequence · {item.repetitions}{' '}
            {item.repetitions === 1 ? 'round' : 'rounds'}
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