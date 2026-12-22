import type { YogaPose } from '../types/yoga';

type PoseCardProps = {
  pose: YogaPose;
  onSelect: (pose: YogaPose) => void;
};

function PoseCard({ pose, onSelect }: PoseCardProps) {
  return (
    <div className="pose-card">
      <img src={pose.imageUrl} alt={pose.name} />

      <div className="pose-card-info">
        <h3>{pose.name}</h3>
        <p className="sanskrit-name">{pose.sanskritName}</p>
        <p className="pose-description">{pose.description}</p>

        <button
          type="button"
          className="add-to-flow-button"
          onClick={() => onSelect(pose)}
        >
          Add to flow
        </button>
      </div>
    </div>
  );
}

export default PoseCard;
