import { useState } from 'react';

import {
  DndContext,
  closestCenter,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';

import type { DragEndEvent } from '@dnd-kit/core';

import {
  SortableContext,
  verticalListSortingStrategy,
  sortableKeyboardCoordinates,
  arrayMove,
} from '@dnd-kit/sortable';

import './App.css';

import { poses } from './data/poses';
import PoseCard from './components/PoseCard';
import FlowPoseItem from './components/flowPoseItem';

import type { YogaPose, FlowPose } from './types/yoga';

function App() {
  const [selectedPoses, setSelectedPoses] = useState<FlowPose[]>([]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  function handleSelectPose(pose: YogaPose) {
    const newFlowPose: FlowPose = {
      id: crypto.randomUUID(),
      poseId: pose.id,
      duration: 30,
    };

    setSelectedPoses((currentPoses) => [
      ...currentPoses,
      newFlowPose,
    ]);
  }

  function handleRemovePose(id: string) {
    setSelectedPoses((currentPoses) =>
      currentPoses.filter((pose) => pose.id !== id)
    );
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (!over || active.id === over.id) {
      return;
    }

    setSelectedPoses((currentPoses) => {
      const oldIndex = currentPoses.findIndex(
        (pose) => pose.id === active.id
      );

      const newIndex = currentPoses.findIndex(
        (pose) => pose.id === over.id
      );

      if (oldIndex === -1 || newIndex === -1) {
        return currentPoses;
      }

      return arrayMove(currentPoses, oldIndex, newIndex);
    });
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
          {poses.map((pose) => (
            <PoseCard
              key={pose.id}
              pose={pose}
              onSelect={handleSelectPose}
            />
          ))}
        </div>
      </section>

      <section className="selected-flow">
        <h2>My flow ({selectedPoses.length} poses)</h2>

        {selectedPoses.length === 0 ? (
          <p>You haven't selected any poses yet.</p>
        ) : (
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={selectedPoses.map((pose) => pose.id)}
              strategy={verticalListSortingStrategy}
            >
              <ul className="flow-list">
                {selectedPoses.map((flowPose) => {
                  const pose = poses.find(
                    (item) => item.id === flowPose.poseId
                  );

                  if (!pose) return null;

                  return (
                    <FlowPoseItem
                      key={flowPose.id}
                      flowPose={flowPose}
                      pose={pose}
                      onRemove={handleRemovePose}
                    />
                  );
                })}
              </ul>
            </SortableContext>
          </DndContext>
        )}
      </section>
    </div>
  );
}

export default App;
