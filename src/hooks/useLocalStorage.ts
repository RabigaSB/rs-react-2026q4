import { useCallback, useReducer, useRef, useState } from 'react';
import type { Dispatch, Reducer } from 'react';

interface StoredValue<T> {
  value: T;
  error: string | null;
}

function getStorageError(operation: 'read' | 'write', key: string, error: unknown) {
  const details = error instanceof Error ? ` ${error.message}` : '';
  return `Unable to ${operation} local storage value "${key}".${details}`;
}

function readStoredValue<T>(
  key: string,
  initialValue: T,
  isValid: (value: unknown) => value is T,
): StoredValue<T> {
  try {
    const storedValue = window.localStorage.getItem(key);
    if (storedValue === null) return { value: initialValue, error: null };

    const parsed: unknown = JSON.parse(storedValue);
    if (!isValid(parsed)) {
      return {
        value: initialValue,
        error: `Stored data for "${key}" is invalid.`,
      };
    }

    return { value: parsed, error: null };
  } catch (error) {
    return {
      value: initialValue,
      error: getStorageError('read', key, error),
    };
  }
}

export function useLocalStorage<T, Action>(
  key: string,
  reducer: Reducer<T, Action>,
  initialValue: T,
  isValid: (value: unknown) => value is T,
) {
  const [stored] = useState(() => readStoredValue(key, initialValue, isValid));
  const [state, reducerDispatch] = useReducer(reducer, stored.value);
  const [storageError, setStorageError] = useState(stored.error);
  const stateRef = useRef(state);

  const dispatch: Dispatch<Action> = useCallback(
    (action: Action) => {
      const nextState = reducer(stateRef.current, action);
      stateRef.current = nextState;

      try {
        const serialized = JSON.stringify(nextState);
        if (serialized === undefined) {
          throw new Error('The saved value could not be serialized.');
        }

        window.localStorage.setItem(key, serialized);
        setStorageError(null);
      } catch (error) {
        setStorageError(getStorageError('write', key, error));
      }

      reducerDispatch(action);
    },
    [key, reducer],
  );

  return { state, dispatch, storageError };
}
