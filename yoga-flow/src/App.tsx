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
import FlowPoseItem from './components/FlowPoseItem';
import Sidebar from './components/Sidebar';

import useLocalStorage from './hooks/useLocalStorage';

import type {
  YogaPose,
  FlowPose,
  YogaFlow,
} from './types/yoga';

function App() {
  const [selectedPoses, setSelectedPoses] = useState<FlowPose[]>([]);
  const [savedFlows, setSavedFlows] =
    useLocalStorage<YogaFlow[]>('yoga-flows', []);

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [currentFlowId, setCurrentFlowId] =
    useState<string | null>(null);
  const [flowName, setFlowName] = useState('My new flow');

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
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

    setSelectedPoses((current) => [...current, newFlowPose]);
  }

  function handleRemovePose(id: string) {
    setSelectedPoses((current) =>
      current.filter((pose) => pose.id !== id)
    );
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (!over || active.id === over.id) return;

    setSelectedPoses((current) => {
      const oldIndex = current.findIndex(
        (pose) => pose.id === active.id
      );

      const newIndex = current.findIndex(
        (pose) => pose.id === over.id
      );

      if (oldIndex === -1 || newIndex === -1) return current;

      return arrayMove(current, oldIndex, newIndex);
    });
  }

  function handleSaveFlow() {
    if (!flowName.trim() || selectedPoses.length === 0) {
      return;
    }

    const flow: YogaFlow = {
      id: currentFlowId ?? crypto.randomUUID(),
      name: flowName.trim(),
      poses: selectedPoses,
    };

    setSavedFlows((current) => {
      const exists = current.some((item) => item.id === flow.id);

      return exists
        ? current.map((item) =>
            item.id === flow.id ? flow : item
          )
        : [...current, flow];
    });

    setCurrentFlowId(flow.id);
  }

  function handleLoadFlow(flow: YogaFlow) {
    setSelectedPoses(flow.poses);
    setFlowName(flow.name);
    setCurrentFlowId(flow.id);
  }

  function handleNewFlow() {
    setSelectedPoses([]);
    setFlowName('My new flow');
    setCurrentFlowId(null);
  }

  function handleDeleteFlow(id: string) {
    setSavedFlows((current) =>
      current.filter((flow) => flow.id !== id)
    );

    if (currentFlowId === id) {
      handleNewFlow();
    }
  }

  return (
    <div className="app-layout">
      <Sidebar
        flows={savedFlows}
        isOpen={sidebarOpen}
        currentFlowId={currentFlowId}
        onToggle={() => setSidebarOpen((current) => !current)}
        onSelect={handleLoadFlow}
        onNew={handleNewFlow}
        onDelete={handleDeleteFlow}
      />

      <main className="main-content">
        <header>
          <h1>Yoga Flow</h1>
          <p>Build your own yoga routine.</p>
        </header>

        <section className="selected-flow">
          <h2>My flow</h2>

          <label htmlFor="flow-name">Flow name</label>
          <input
            id="flow-name"
            value={flowName}
            onChange={(event) => setFlowName(event.target.value)}
          />

          <p>{selectedPoses.length} poses</p>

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

          <button
            onClick={handleSaveFlow}
            disabled={selectedPoses.length === 0 || !flowName.trim()}
          >
            Save flow
          </button>
        </section>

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
      </main>
    </div>
  );
}

export default App;
