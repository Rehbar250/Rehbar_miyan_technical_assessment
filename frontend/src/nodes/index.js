// nodes/index.js
// Central export — maps React Flow type keys to node components.

import { InputNode } from './InputNode.jsx';
import { OutputNode } from './OutputNode.jsx';
import { LLMNode } from './LLMNode.jsx';
import { TextNode } from './TextNode.jsx';
import { ApiNode } from './ApiNode.jsx';
import { DatabaseNode } from './DatabaseNode.jsx';
import { EmailNode } from './EmailNode.jsx';
import { ImageNode } from './ImageNode.jsx';
import { PdfNode } from './PdfNode.jsx';

/**
 * nodeTypes — passed to <ReactFlow nodeTypes={nodeTypes}>
 * Keys must match the `type` field in NODE_REGISTRY (constants/nodeRegistry.js).
 */
export const nodeTypes = {
  customInput: InputNode,
  customOutput: OutputNode,
  llm: LLMNode,
  text: TextNode,
  api: ApiNode,
  database: DatabaseNode,
  email: EmailNode,
  image: ImageNode,
  pdf: PdfNode,
};
