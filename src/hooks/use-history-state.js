import { useState, useCallback, useMemo } from 'react';

/**
 * A custom hook to manage history for a state object.
 * Useful for undo/redo functionality.
 */
export function useHistoryState(initialPresent) {
  const [history, setHistory] = useState({
    past: [],
    present: initialPresent,
    future: [],
  });

  const canUndo = history.past.length > 0;
  const canRedo = history.future.length > 0;

  const set = useCallback((newPresent) => {
    setHistory((curr) => {
      // Don't save if it's the same content (simple stringify check for objects)
      if (JSON.stringify(newPresent) === JSON.stringify(curr.present)) {
        return curr;
      }

      return {
        past: [...curr.past, curr.present],
        present: newPresent,
        future: [],
      };
    });
  }, []);

  const undo = useCallback(() => {
    setHistory((curr) => {
      if (curr.past.length === 0) return curr;

      const previous = curr.past[curr.past.length - 1];
      const newPast = curr.past.slice(0, curr.past.length - 1);

      return {
        past: newPast,
        present: previous,
        future: [curr.present, ...curr.future],
      };
    });
  }, []);

  const redo = useCallback(() => {
    setHistory((curr) => {
      if (curr.future.length === 0) return curr;

      const next = curr.future[0];
      const newFuture = curr.future.slice(1);

      return {
        past: [...curr.past, curr.present],
        present: next,
        future: newFuture,
      };
    });
  }, []);

  const reset = useCallback((newInitialPresent) => {
    setHistory({
      past: [],
      present: newInitialPresent,
      future: [],
    });
  }, []);

  return [
    history.present,
    set,
    {
      undo,
      redo,
      reset,
      canUndo,
      canRedo,
      history,
    },
  ];
}
