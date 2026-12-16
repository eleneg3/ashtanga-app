import type { YogaFlow, PracticeTemplate } from '../types/yoga';

type SidebarProps = {
  flows: YogaFlow[];
  templates: PracticeTemplate[];
  isOpen: boolean;
  currentFlowId: string | null;
  onToggle: () => void;
  onSelect: (flow: YogaFlow) => void;
  onSelectTemplate: (template: PracticeTemplate) => void;
  onNew: () => void;
  onDelete: (id: string) => void;
};

function Sidebar({
  flows,
  templates,
  isOpen,
  currentFlowId,
  onToggle,
  onSelect,
  onSelectTemplate,
  onNew,
  onDelete,
}: SidebarProps) {
  return (
    <aside className={`sidebar ${isOpen ? 'open' : 'collapsed'}`}>
      <div className="sidebar-header">
        {isOpen && <h2>Yoga Flow</h2>}

        <button onClick={onToggle} aria-label="Toggle sidebar">
          {isOpen ? '←' : '→'}
        </button>
      </div>

      {isOpen && (
        <>
          <button className="new-flow-button" onClick={onNew}>
            + New flow
          </button>

          <div className="saved-flows">
            <h3>Practice templates</h3>

            {templates.map((template) => (
              <div key={template.id} className="saved-flow-item">
                <button
                  className="flow-select-button"
                  onClick={() => onSelectTemplate(template)}
                >
                  {template.name}
                </button>
              </div>
            ))}
          </div>

          <div className="saved-flows">
            <h3>My flows</h3>

            {flows.length === 0 ? (
              <p className="empty-flows">
                No saved flows yet.
              </p>
            ) : (
              flows.map((flow) => (
                <div
                  key={flow.id}
                  className={`saved-flow-item ${
                    currentFlowId === flow.id ? 'active' : ''
                  }`}
                >
                  <button
                    className="flow-select-button"
                    onClick={() => onSelect(flow)}
                  >
                    {flow.name}
                  </button>

                  <button
                    className="delete-flow-button"
                    onClick={() => onDelete(flow.id)}
                    aria-label={`Delete ${flow.name}`}
                  >
                    ×
                  </button>
                </div>
              ))
            )}
          </div>
        </>
      )}
    </aside>
  );
}

export default Sidebar;
