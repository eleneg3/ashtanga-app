import type { YogaPose } from '../types/yoga';

type PoseCardProps = {
  pose: YogaPose;
};

function PoseCard({ pose }: PoseCardProps) {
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
      </div>
    </div>
  );
}

export default PoseCard;
