// constants/nodeRegistry.js
// Central registry of all available node types — single source of truth
// for the sidebar, nodeTypes map, and drag-and-drop system.

export const NODE_CATEGORIES = {
  INPUT_OUTPUT: { label: 'Input / Output', order: 0 },
  PROCESSING: { label: 'Processing', order: 1 },
  INTEGRATIONS: { label: 'Integrations', order: 2 },
};

/**
 * Each entry defines a node type:
 *  - type:        unique key used in React Flow's nodeTypes
 *  - label:       display name
 *  - icon:        emoji icon shown in sidebar & node header
 *  - description: short text shown in sidebar card
 *  - category:    grouping key matching NODE_CATEGORIES
 *  - accent:      tailwind color class suffix (e.g. 'green' → accent-green)
 *  - accentHex:   hex value used for inline styles / dynamic borders
 */
export const NODE_REGISTRY = [
  // ── Input / Output ──────────────────────
  {
    type: 'customInput',
    label: 'Input',
    icon: '📥',
    description: 'Receive data into pipeline',
    category: 'INPUT_OUTPUT',
    accent: 'green',
    accentHex: '#10b981',
  },
  {
    type: 'customOutput',
    label: 'Output',
    icon: '📤',
    description: 'Export data from pipeline',
    category: 'INPUT_OUTPUT',
    accent: 'orange',
    accentHex: '#f59e0b',
  },

  // ── Processing ──────────────────────────
  {
    type: 'llm',
    label: 'LLM',
    icon: '🧠',
    description: 'Large Language Model processor',
    category: 'PROCESSING',
    accent: 'purple',
    accentHex: '#8b5cf6',
  },
  {
    type: 'text',
    label: 'Text',
    icon: '📝',
    description: 'Text template with variables',
    category: 'PROCESSING',
    accent: 'blue',
    accentHex: '#3b82f6',
  },
  {
    type: 'image',
    label: 'Image',
    icon: '🖼️',
    description: 'Image processing operations',
    category: 'PROCESSING',
    accent: 'pink',
    accentHex: '#ec4899',
  },
  {
    type: 'pdf',
    label: 'PDF',
    icon: '📄',
    description: 'Extract text & tables from PDF',
    category: 'PROCESSING',
    accent: 'amber',
    accentHex: '#d97706',
  },

  // ── Integrations ────────────────────────
  {
    type: 'api',
    label: 'API',
    icon: '🔗',
    description: 'HTTP API request node',
    category: 'INTEGRATIONS',
    accent: 'cyan',
    accentHex: '#06b6d4',
  },
  {
    type: 'database',
    label: 'Database',
    icon: '🗄️',
    description: 'Query SQL or NoSQL databases',
    category: 'INTEGRATIONS',
    accent: 'emerald',
    accentHex: '#059669',
  },
  {
    type: 'email',
    label: 'Email',
    icon: '✉️',
    description: 'Send email notifications',
    category: 'INTEGRATIONS',
    accent: 'rose',
    accentHex: '#e11d48',
  },
];

/**
 * Build a lookup map: type → config
 */
export const NODE_CONFIG_MAP = NODE_REGISTRY.reduce((acc, config) => {
  acc[config.type] = config;
  return acc;
}, {});
