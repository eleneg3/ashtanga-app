import { useMemo, useState } from 'react';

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
import { sequences } from './data/sequences';
import { practiceTemplates } from './data/practiceTemplates';
import { transitions } from './data/transitions';
import { generateFlowSteps } from './utils/flowStepGenerator';
import { usePracticePlayer } from './hooks/usePracticePlayer';

import PoseCard from './components/PoseCard';
import FlowItemCard from './components/FlowItemCard';
import Sidebar from './components/Sidebar';

import useLocalStorage from './hooks/useLocalStorage';

import type {
  YogaPose,
  FlowItem,
  FlowPoseItem,
  FlowSequenceItem,
  YogaFlow,
  PracticeTemplate,
} from './types/yoga';

function App() {
  const [selectedItems, setSelectedItems] = useState<FlowItem[]>([]);

  const [savedFlows, setSavedFlows] =
    useLocalStorage<YogaFlow[]>('yoga-flows-v2', []);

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

  const generatedSteps = useMemo(
    () => generateFlowSteps(selectedItems),
    [selectedItems]
  );
  const player = usePracticePlayer(generatedSteps);

  function handleSelectPose(pose: YogaPose) {
    const newItem: FlowPoseItem = {
      id: crypto.randomUUID(),
      type: 'pose',
      poseId: pose.id,
      breathing: {
        direction: 'hold',
        seconds: 4,
        cycles: 1,
      },
    };

    setSelectedItems((current) => [...current, newItem]);
  }

  function handleSelectSequence(sequenceId: string) {
    const sequence = sequences.find(
      (item) => item.id === sequenceId
    );

    if (!sequence) return;

    const newItem: FlowSequenceItem = {
      id: crypto.randomUUID(),
      type: 'sequence',
      sourceType: 'sequence',
      sourceId: sequence.id,
      repetitions: 1,
      steps: sequence.steps.map((step) => ({
        ...step,
        id: crypto.randomUUID(),
        breathing: { ...step.breathing },
      })),
    };

    setSelectedItems((current) => [...current, newItem]);
  }

  function handleSelectTransition(transitionId: string) {
    const transition = transitions.find(
      (item) => item.id === transitionId
    );

    if (!transition) return;

    const newItem: FlowSequenceItem = {
      id: crypto.randomUUID(),
      type: 'sequence',
      sourceType: 'transition',
      sourceId: transition.id,
      repetitions: 1,
      steps: transition.steps.map((step) => ({
        ...step,
        id: crypto.randomUUID(),
        breathing: { ...step.breathing },
      })),
    };

    setSelectedItems((current) => [...current, newItem]);
  }

  function handleRemoveItem(id: string) {
    setSelectedItems((current) =>
      current.filter((item) => item.id !== id)
    );
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (!over || active.id === over.id) return;

    setSelectedItems((current) => {
      const oldIndex = current.findIndex(
        (item) => item.id === active.id
      );

      const newIndex = current.findIndex(
        (item) => item.id === over.id
      );

      if (oldIndex === -1 || newIndex === -1) return current;

      return arrayMove(current, oldIndex, newIndex);
    });
  }

  function clearEditor() {
    setSelectedItems([]);
    setFlowName('My new flow');
    setCurrentFlowId(null);
  }

  function handleSaveFlow() {
    if (!flowName.trim() || selectedItems.length === 0) {
      return;
    }

    const flow: YogaFlow = {
      id: currentFlowId ?? crypto.randomUUID(),
      name: flowName.trim(),
      items: selectedItems,
    };

    setSavedFlows((current) => {
      const exists = current.some((item) => item.id === flow.id);

      return exists
        ? current.map((item) =>
            item.id === flow.id ? flow : item
          )
        : [...current, flow];
    });

    clearEditor();
  }

  function handleLoadFlow(flow: YogaFlow) {
    setSelectedItems(flow.items);
    setFlowName(flow.name);
    setCurrentFlowId(flow.id);
  }

  function handleNewFlow() {
    clearEditor();
  }

  function handleDeleteFlow(id: string) {
    setSavedFlows((current) =>
      current.filter((flow) => flow.id !== id)
    );

    if (currentFlowId === id) {
      clearEditor();
    }
  }

  function handleLoadTemplate(template: PracticeTemplate) {
    const items: FlowItem[] = template.items.map((item): FlowItem => {
      if (item.type === 'pose') {
        return {
          id: crypto.randomUUID(),
          type: 'pose',
          poseId: item.poseId,
          breathing: { ...item.breathing },
        };
      }

      const sequence = sequences.find(
        (sequence) => sequence.id === item.sequenceId
      );

      if (!sequence) {
        throw new Error(`Sequence not found: ${item.sequenceId}`);
      }

      return {
        id: crypto.randomUUID(),
        type: 'sequence',
        sourceType: 'sequence',
        sourceId: item.sequenceId,
        sequenceId: item.sequenceId,
        repetitions: item.repetitions,
        steps: sequence.steps.map((step) => ({
          ...step,
          id: crypto.randomUUID(),
          breathing: { ...step.breathing },
        })),
      };
    });

    setSelectedItems(items);
    setFlowName(template.name);
    setCurrentFlowId(null);
  }
  
  const currentStep = player.currentStep;

  return (
    <div className="app-layout">
      <Sidebar
        flows={savedFlows}
        templates={practiceTemplates}
        isOpen={sidebarOpen}
        currentFlowId={currentFlowId}
        onToggle={() => setSidebarOpen((current) => !current)}
        onSelect={handleLoadFlow}
        onSelectTemplate={handleLoadTemplate}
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

          <p>{selectedItems.length} items</p>

          {selectedItems.length === 0 ? (
            <p>You haven't selected anything yet.</p>
          ) : (
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={selectedItems.map((item) => item.id)}
                strategy={verticalListSortingStrategy}
              >
                <ul className="flow-list">
                  {selectedItems.map((item) => (
                    <FlowItemCard
                      key={item.id}
                      item={item}
                      poses={poses}
                      sequences={sequences}
                      transitions={transitions}
                      onRemove={handleRemoveItem}
                    />
                  ))}
                </ul>
              </SortableContext>
            </DndContext>
          )}

          <button
            onClick={handleSaveFlow}
            disabled={
              selectedItems.length === 0 || !flowName.trim()
            }
          >
            Save flow
          </button>
        </section>

        <section className="practice-player">
          <h2>Practice</h2>
          <p>Follow your flow one step at a time.</p>

          {generatedSteps.length === 0 ? (
            <p>Add poses or sequences to your flow to begin.</p>
          ) : (
            <>
              {currentStep ? (
                <div className="current-practice-step">
                  <p>
                    Step {(player.currentStepIndex ?? 0) + 1} of {player.totalSteps}
                  </p>

                  {currentStep.type === 'pose-practice' && (
                    <>
                      <h3>
                        {poses.find(
                          (pose) => pose.id === currentStep!.step.poseId
                        )?.name ?? currentStep.step.poseId}
                      </h3>

                      <p>
                        Action: {currentStep.step.action}
                      </p>

                      {currentStep.step.side && (
                        <p>Side: {currentStep.step.side}</p>
                      )}

                      {currentStep.step.transition && (
                        <p>
                          Transition: {currentStep.step.transition}
                        </p>
                      )}
                    </>
                  )}

                  {currentStep.type === 'unconfigured-pose' && (
                    <>
                      <h3>
                        {poses.find(
                          (pose) => pose.id === currentStep!.poseId
                        )?.name ?? currentStep.poseId}
                      </h3>
                      <p>Standard breathing settings</p>
                    </>
                  )}

                  {currentStep.type === 'sequence-movement' && (
                    <>
                      <h3>
                        {poses.find(
                          (pose) => pose.id === currentStep!.poseId
                        )?.name ?? currentStep.poseId}
                      </h3>

                      <p>
                        {currentStep.sourceType === 'transition'
                          ? 'Transition'
                          : 'Sequence'}
                        {' · '}
                        Repetition {currentStep.repetition}
                      </p>
                    </>
                  )}

                  {player.phase !== 'idle' && (
                    <div className="breathing-display">
                      <h2>
                        {player.phase === 'complete'
                          ? 'Step complete'
                          : player.phase.toUpperCase()}
                      </h2>

                      {player.phase !== 'complete' && (
                        <h1>{player.remainingSeconds}s</h1>
                      )}

                      <p>
                        Breath {player.currentBreath} of {player.totalBreaths}
                      </p>
                    </div>
                  )}

                  {currentStep?.type === 'pose-practice' &&
                    currentStep.step.breaths === null && (
                      <p>Follow the transition instructions.</p>
                    )}
                </div>
              ) : (
                <p>
                  {player.isFinished
                    ? 'Practice complete! Well done.'
                    : 'Your practice is ready.'}
                </p>
              )}

              <div className="practice-controls">
                {!player.currentStep && !player.isFinished && (
                  <button onClick={player.startPractice}>
                    Start practice
                  </button>
                )}

                {player.currentStep && (
                  <>
                    {player.isRunning ? (
                      <button onClick={player.pause}>Pause</button>
                    ) : (
                      <button
                        onClick={player.resume}
                        disabled={
                          player.phase === 'complete' ||
                          player.phase === 'idle'
                        }
                      >
                        Resume
                      </button>
                    )}

                    <button onClick={player.repeatStep}>
                      Repeat step
                    </button>

                    <button onClick={player.nextStep}>
                      Next step
                    </button>

                    <button onClick={player.resetPractice}>
                      Reset
                    </button>
                  </>
                )}

                {player.isFinished && (
                  <button onClick={player.startPractice}>
                    Practice again
                  </button>
                )}
              </div>
            </>
          )}
        </section>

        <section className="transition-library">
          <h2>Transitions</h2>
          <p>Add transitions to connect poses in your flow.</p>

          <div className="transition-grid">
            {transitions.map((transition) => (
              <div key={transition.id} className="transition-card">
                <h3>{transition.name}</h3>
                <p>{transition.description}</p>
                <p>{transition.steps.length} steps</p>

                <button
                  onClick={() => handleSelectTransition(transition.id)}
                >
                  Add transition to flow
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="pose-library">
          <h2>Individual poses</h2>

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

        <section className="sequence-library">
          <h2>Predefined sequences</h2>

          {sequences.map((sequence) => (
            <div key={sequence.id} className="sequence-card">
              <h3>{sequence.name}</h3>
              <p>{sequence.description}</p>
              <p>{sequence.steps.length} poses</p>

              <button
                onClick={() => handleSelectSequence(sequence.id)}
              >
                Add sequence to flow
              </button>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}

export default App;