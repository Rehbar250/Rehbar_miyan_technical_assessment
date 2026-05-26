// hooks/useVariableParser.js
// Parses {{variableName}} patterns from text and returns unique valid JS identifiers.

import { useMemo } from 'react';

// Regex: captures content inside {{ }} — allows whitespace around the name
const VARIABLE_REGEX = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

/**
 * Custom hook that extracts unique variable names from template text.
 *
 * @param {string} text — the template string to parse
 * @returns {string[]} — deduplicated array of valid JS variable names
 *
 * Example:
 *   useVariableParser("Hello {{name}} from {{company}}")
 *   → ["name", "company"]
 */
export function useVariableParser(text) {
  return useMemo(() => {
    if (!text) return [];

    const variables = [];
    const seen = new Set();
    let match;

    // Reset regex lastIndex for safety
    VARIABLE_REGEX.lastIndex = 0;

    while ((match = VARIABLE_REGEX.exec(text)) !== null) {
      const varName = match[1];
      if (!seen.has(varName)) {
        seen.add(varName);
        variables.push(varName);
      }
    }

    return variables;
  }, [text]);
}
