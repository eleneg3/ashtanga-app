import { useState } from 'react';
import './App.css';

import { poses } from './data/poses';
import PoseCard from './components/PoseCard';

import type { YogaPose, FlowPose } from './types/yoga';

function App() {
  const [selectedPoses, setSelectedPoses] = useState<FlowPose[]>([]);

  function handleSelectPose(pose: YogaPose) {
    const isAlreadySelected = selectedPoses.some(
      (selectedPose) => selectedPose.poseId === pose.id
    );

    if (isAlreadySelected) {
      setSelectedPoses((currentPoses) =>
        currentPoses.filter(
          (selectedPose) => selectedPose.poseId !== pose.id
        )
      );
    } else {
      setSelectedPoses((currentPoses) => [
        ...currentPoses,
        {
          poseId: pose.id,
          duration: 30,
        },
      ]);
    }
  }

  return (
    <div className="app">
      <header>
        <h1>Yoga Flow</h1>
        <p>Build your own yoga routine.</p>
      </header>

      <section className="pose-library">
        <h2>Yoga poses</h2>

        <div className="pose-grid">
          {poses.map((pose) => {
            const isSelected = selectedPoses.some(
              (selectedPose) => selectedPose.poseId === pose.id
            );

            return (
              <PoseCard
                key={pose.id}
                pose={pose}
                isSelected={isSelected}
                onSelect={handleSelectPose}
              />
            );
          })}
        </div>
      </section>

      <section className="selected-flow">
        <h2>My flow ({selectedPoses.length} poses)</h2>

        {selectedPoses.length === 0 ? (
          <p>You haven't selected any poses yet.</p>
        ) : (
          <ul>
            {selectedPoses.map((selectedPose) => {
              const pose = poses.find(
                (item) => item.id === selectedPose.poseId
              );

              if (!pose) return null;

              return (
                <li key={selectedPose.poseId}>
                  {pose.name} - {selectedPose.duration} seconds
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}

export default App;
