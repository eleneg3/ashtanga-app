import type { YogaPose } from '../types/yoga';

type PoseCardProps = {
  pose: YogaPose;
  isSelected: boolean;
  onSelect: (pose: YogaPose) => void;
};

function PoseCard({ pose, isSelected, onSelect }: PoseCardProps) {
  return (
    <div className="pose-card">
      <img
        src={pose.imageUrl}
        alt={pose.name}
      />

      <div className="pose-card-info">
        <h3>{pose.name}</h3>
        <p className="sanskrit-name">{pose.sanskritName}</p>
        <p>{pose.description}</p>

        <button onClick={() => onSelect(pose)}>
          {isSelected ? 'Remove from flow' : 'Add to flow'}
        </button>
      </div>
    </div>
  );
}

export default PoseCard;