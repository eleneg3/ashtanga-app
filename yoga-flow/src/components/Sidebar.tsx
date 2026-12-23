import type { YogaFlow, PracticeTemplate } from '../types/yoga';

type SidebarProps = {
    flows: YogaFlow[];
    templates: PracticeTemplate[];
    isOpen: boolean;
    currentFlowId: string | null;
    onToggle: () => void;
    onEditFlow: (flow: YogaFlow) => void;
    onStartFlow: (flow: YogaFlow) => void;
    onEditTemplate: (template: PracticeTemplate) => void;
    onStartTemplate: (template: PracticeTemplate) => void;
    onDelete: (id: string) => void;
};

function Sidebar({
    flows,
    templates,
    isOpen,
    currentFlowId,
    onToggle,
    onEditFlow,
    onStartFlow,
    onEditTemplate,
    onStartTemplate,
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
                    <div className="saved-flows">
                        <h3>Practice templates</h3>

                        {templates.map((template) => (
                            <div key={template.id} className="saved-flow-item">
                                <span className="flow-item-name">{template.name}</span>

                                <div className="flow-item-actions">
                                    <button
                                        className="flow-action-button"
                                        onClick={() => onEditTemplate(template)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="flow-action-button start-flow-button"
                                        onClick={() => onStartTemplate(template)}
                                    >
                                        Start
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="saved-flows">
                        <h3>My flows</h3>

                        {flows.length === 0 ? (
                            <p className="empty-flows">No saved flows yet.</p>
                        ) : (
                            flows.map((flow) => (
                                <div
                                    key={flow.id}
                                    className={`saved-flow-item ${currentFlowId === flow.id ? 'active' : ''
                                        }`}
                                >
                                    <span className="flow-item-name">{flow.name}</span>

                                    <div className="flow-item-actions">
                                        <button
                                            className="flow-action-button"
                                            onClick={() => onEditFlow(flow)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="flow-action-button start-flow-button"
                                            onClick={() => onStartFlow(flow)}
                                        >
                                            Start
                                        </button>

                                        <button
                                            className="delete-flow-button"
                                            onClick={() => onDelete(flow.id)}
                                            aria-label={`Delete ${flow.name}`}
                                        >
                                            ×
                                        </button>
                                    </div>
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