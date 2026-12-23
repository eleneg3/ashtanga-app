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

const poseOrder = [
  'mountain-pose',
  'upward-salute',
  'standing-forward-fold',
  'halfway-lift',
  'forward-fold-big-toe-hold',
  'forward-fold-hands-under-feet',
  'triangle-pose',
  'revolved-triangle',
  'extended-side-angle',
  'revolved-side-angle',
  'wide-legged-forward-fold-a',
  'wide-legged-forward-fold-b',
  'wide-legged-forward-fold-c',
  'wide-legged-forward-fold-d',
  'pyramid-pose',
  'hand-to-big-toe-pose-center',
  'hand-to-big-toe-pose-side',
  'hand-to-big-toe-pose-handsless',
  'half-bound-standing-lotus',
  'chair-pose',
  'warrior-one',
  'warrior-two',
  'staff-pose',
  'seated-forward-fold-a',
  'seated-forward-fold-b',
  'seated-forward-fold-c',
  'reverse-plank',
  'half-bound-seated-lotus',
  'three-limbed-forward-fold',
  'head-to-knee',
  'marichyasana',
  'marichyasana-revolved',
  'boat-pose',
  'seated-lotus-fold',
  'full-lotus-pose',
  'scale-pose',
  'corpse-pose',
];

function App() {
  const [selectedItems, setSelectedItems] = useState<FlowItem[]>([]);

  const [savedFlows, setSavedFlows] =
    useLocalStorage<YogaFlow[]>('yoga-flows-v2', []);

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [currentFlowId, setCurrentFlowId] =
    useState<string | null>(null);
  const [flowName, setFlowName] = useState('My new flow');

  const [isFlowModalOpen, setIsFlowModalOpen] = useState(false);
  const [isPracticeReadyModalOpen, setIsPracticeReadyModalOpen] = useState(false);
  const [isPracticeModalOpen, setIsPracticeModalOpen] = useState(false);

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

  const estimatedDurationSeconds = useMemo(() => {
    return generatedSteps.reduce((total, step) => {
      if (step.type === 'pose-practice') {
        return total + (step.step.breaths ?? 0) * step.breathing.seconds;
      }

      return total + step.breathing.cycles * step.breathing.seconds;
    }, 0);
  }, [generatedSteps]);

  function formatDuration(seconds: number) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    if (minutes === 0) {
      return `${remainingSeconds} sec`;
    }

    if (remainingSeconds === 0) {
      return `${minutes} min`;
    }

    return `${minutes} min ${remainingSeconds} sec`;
  }

  const orderedPoses = useMemo(() => {
    const ordered = poseOrder
      .map((id) => poses.find((pose) => pose.id === id))
      .filter((pose): pose is YogaPose => Boolean(pose));

    const remaining = poses.filter(
      (pose) => !poseOrder.includes(pose.id)
    );

    return [...ordered, ...remaining];
  }, []);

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
    if (!flowName.trim() || selectedItems.length === 0) return;

    const flow: YogaFlow = {
      id: currentFlowId ?? crypto.randomUUID(),
      name: flowName.trim(),
      items: selectedItems,
    };

    setSavedFlows((current) => {
      const exists = current.some((item) => item.id === flow.id);

      return exists
        ? current.map((item) => item.id === flow.id ? flow : item)
        : [...current, flow];
    });

    clearEditor();
    setIsFlowModalOpen(false);
  }

  function handleLoadFlow(flow: YogaFlow) {
    setSelectedItems(flow.items);
    setFlowName(flow.name);
    setCurrentFlowId(flow.id);
    setIsFlowModalOpen(true);
  }

  function handleDeleteFlow(id: string) {
    setSavedFlows((current) =>
      current.filter((flow) => flow.id !== id)
    );

    if (currentFlowId === id) {
      clearEditor();
    }
  }

  function handleLoadTemplateItems(template: PracticeTemplate) {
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

  function handleLoadTemplate(template: PracticeTemplate) {
    handleLoadTemplateItems(template);
    setIsFlowModalOpen(true);
  }

  function handleStartSavedFlow(flow: YogaFlow) {
    setSelectedItems(flow.items);
    setFlowName(flow.name);
    setCurrentFlowId(flow.id);

    setIsPracticeReadyModalOpen(true);
  }

  function handleStartTemplate(template: PracticeTemplate) {
    handleLoadTemplateItems(template);
    setIsPracticeReadyModalOpen(true);
  }

  function handleStartPractice() {
    if (generatedSteps.length === 0) return;

    setIsPracticeReadyModalOpen(false);
    setIsFlowModalOpen(false);
    setIsPracticeModalOpen(true);

    player.startPractice();
  }

  function handleEditReadyFlow() {
    setIsPracticeReadyModalOpen(false);
    setIsFlowModalOpen(true);
  }

  function handleClosePractice() {
    player.resetPractice();
    setIsPracticeModalOpen(false);
  }

  const currentStep = player.currentStep;

  const currentPoseId =
    currentStep?.type === 'pose-practice'
      ? currentStep.step.poseId
      : currentStep?.poseId;

  const currentPracticePose = poses.find(
    (pose) => pose.id === currentPoseId
  );

  return (
    <div className="app-layout">
      <Sidebar
        flows={savedFlows}
        templates={practiceTemplates}
        isOpen={sidebarOpen}
        currentFlowId={currentFlowId}
        onToggle={() => setSidebarOpen((current) => !current)}
        onEditFlow={handleLoadFlow}
        onStartFlow={handleStartSavedFlow}
        onEditTemplate={handleLoadTemplate}
        onStartTemplate={handleStartTemplate}
        onDelete={handleDeleteFlow}
      />

      <main className="main-content">
        <header className="main-header">
          <div>
            <h1>Yoga Flow</h1>
            <p>Build your own yoga practice.</p>
          </div>

          <button
            type="button"
            className="lotus-button"
            onClick={() => setIsFlowModalOpen(true)}
            aria-label={`Open your flow, ${selectedItems.length} items`}
          >
            <span className="lotus-icon">🪷</span>
            <span className="lotus-count">{selectedItems.length}</span>
          </button>
        </header>

        <section className="pose-library">
          <h2>Build your practice</h2>

          <h3 className="library-subheading">Sun Salutations</h3>

          <div className="pose-grid">
            {sequences.map((sequence) => (
              <div className="pose-card sequence-pose-card" key={sequence.id}>
                <img src={sequence.imageUrl} alt={sequence.name} />

                <div className="pose-card-info">
                  <h3>{sequence.name}</h3>
                  <p className="pose-description">
                    {sequence.description}
                  </p>

                  <button
                    type="button"
                    className="add-to-flow-button"
                    onClick={() => handleSelectSequence(sequence.id)}
                  >
                    Add to flow
                  </button>
                </div>
              </div>
            ))}
          </div>

          <h3 className="library-subheading">Individual poses</h3>

          <div className="pose-grid">
            {orderedPoses.map((pose) => (
              <PoseCard
                key={pose.id}
                pose={pose}
                onSelect={handleSelectPose}
              />
            ))}
          </div>
        </section>

        <section className="transition-library">
          <h2>Transitions</h2>

          <div className="transition-list">
            {transitions.map((transition) => (
              <div className="transition-card" key={transition.id}>
                <strong>{transition.name}</strong>

                <button
                  type="button"
                  className="add-transition-button"
                  onClick={() => handleSelectTransition(transition.id)}
                >
                  Add to flow
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>

      {isFlowModalOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setIsFlowModalOpen(false)}
        >
          <section
            className="modal flow-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="flow-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setIsFlowModalOpen(false)}
              aria-label="Close flow editor"
            >
              ×
            </button>

            <h2 id="flow-modal-title">Your Flow 🪷</h2>
            <div className="flow-summary">
              <p>{selectedItems.length} items in your practice</p>
              <p className="estimated-duration">
                Estimated duration: <strong>{formatDuration(estimatedDurationSeconds)}</strong>
              </p>
            </div>
            <label htmlFor="flow-name">Flow name</label>
            <input
              id="flow-name"
              value={flowName}
              onChange={(event) => setFlowName(event.target.value)}
            />

            {selectedItems.length === 0 ? (
              <p className="empty-flow-message">
                Your flow is empty. Add some poses or sequences to get started.
              </p>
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

            <div className="modal-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={clearEditor}
                disabled={selectedItems.length === 0}
              >
                Clear flow
              </button>

              <button
                type="button"
                onClick={handleSaveFlow}
                disabled={selectedItems.length === 0 || !flowName.trim()}
              >
                Save flow
              </button>

              <button
                type="button"
                onClick={handleStartPractice}
                disabled={selectedItems.length === 0}
              >
                Start practice
              </button>
            </div>
          </section>
        </div>
      )}

      {isPracticeReadyModalOpen && (
        <div className="modal-backdrop">
          <section
            className="modal practice-ready-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="practice-ready-title"
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setIsPracticeReadyModalOpen(false)}
              aria-label="Close"
            >
              ×
            </button>

            <h2 id="practice-ready-title">Your Practice Is Ready 🪷</h2>

            <h3>{flowName}</h3>

            <div className="ready-duration">
              <span>Estimated practice time</span>
              <strong>{formatDuration(estimatedDurationSeconds)}</strong>
            </div>

            <div className="modal-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={handleEditReadyFlow}
              >
                Edit flow
              </button>

              <button
                type="button"
                onClick={handleStartPractice}
                disabled={generatedSteps.length === 0}
              >
                Start practice
              </button>
            </div>
          </section>
        </div>
      )}

      {isPracticeModalOpen && (
        <div className="modal-backdrop practice-backdrop">
          <section
            className="modal practice-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="practice-modal-title"
          >
            <button
              type="button"
              className="modal-close"
              onClick={handleClosePractice}
              aria-label="Stop practice and close"
            >
              ×
            </button>

            <h2 id="practice-modal-title">Your Practice</h2>

            {currentStep ? (
              <>
                <p className="practice-progress">
                  Step {(player.currentStepIndex ?? 0) + 1} of {player.totalSteps}
                </p>

                {currentPracticePose && (
                  <img
                    className="practice-pose-image"
                    src={currentPracticePose.imageUrl}
                    alt={currentPracticePose.name}
                  />
                )}

                {currentStep.type === 'pose-practice' && (
                  <>
                    <h3>
                      {poses.find(
                        (pose) => pose.id === currentStep.step.poseId
                      )?.name ?? currentStep.step.poseId}
                    </h3>
                    <p>Action: {currentStep.step.action}</p>

                    {currentStep.step.side && (
                      <p>Side: {currentStep.step.side}</p>
                    )}

                    {currentStep.step.transition && (
                      <p>Transition: {currentStep.step.transition}</p>
                    )}
                  </>
                )}

                {currentStep.type === 'unconfigured-pose' && (
                  <>
                    <h3>
                      {poses.find(
                        (pose) => pose.id === currentStep.poseId
                      )?.name ?? currentStep.poseId}
                    </h3>
                    <p>Standard breathing settings</p>
                  </>
                )}

                {currentStep.type === 'sequence-movement' && (
                  <>
                    <h3>
                      {poses.find(
                        (pose) => pose.id === currentStep.poseId
                      )?.name ?? currentStep.poseId}
                    </h3>
                    <p>
                      {currentStep.sourceType === 'transition'
                        ? 'Transition'
                        : 'Sequence'}
                      {' · '}Repetition {currentStep.repetition}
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

                {currentStep.type === 'pose-practice' &&
                  currentStep.step.breaths === null && (
                    <p>Follow the transition instructions.</p>
                  )}
              </>
            ) : (
              <p>
                {player.isFinished
                  ? 'Practice complete! Well done. 🪷'
                  : 'Your practice is ready.'}
              </p>
            )}

            <div className="practice-controls">
              {player.currentStep && (
                <>
                  {player.isRunning ? (
                    <button type="button" onClick={player.pause}>
                      Pause
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={player.resume}
                      disabled={
                        player.phase === 'complete' ||
                        player.phase === 'idle'
                      }
                    >
                      Resume
                    </button>
                  )}

                  <button type="button" onClick={player.repeatStep}>
                    Repeat step
                  </button>

                  <button type="button" onClick={player.nextStep}>
                    Next step
                  </button>

                  <button
                    type="button"
                    className="secondary-button"
                    onClick={handleClosePractice}
                  >
                    Stop practice
                  </button>
                </>
              )}

              {player.isFinished && (
                <button type="button" onClick={player.startPractice}>
                  Practice again
                </button>
              )}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

export default App;
