// nodes/LLMNode.jsx
// Large Language Model processor node.

import { BaseNode } from '../components/BaseNode';

export function LLMNode({ id, data, selected }) {
  return (
    <BaseNode
      id={id}
      title="LLM"
      icon="🧠"
      accentHex="#8b5cf6"
      inputs={[
        { id: 'system', label: 'System Prompt' },
        { id: 'prompt', label: 'User Prompt' },
      ]}
      outputs={[{ id: 'response', label: 'Response' }]}
      selected={selected}
    >
      <div className="node-field-group">
        <p className="node-field-description">
          Processes input through a Large Language Model and returns the generated response.
        </p>
        <div className="node-status-badge purple">
          <span className="node-status-dot animate-pulse-soft" />
          <span className="node-status-text">GPT-4 Ready</span>
        </div>
      </div>
    </BaseNode>
  );
}
