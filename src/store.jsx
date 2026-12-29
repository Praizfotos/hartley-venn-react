import React, { createContext, useCallback, useContext, useRef, useState } from 'react';
import { initialState } from './data.js';

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [state, setState] = useState(initialState);
  const [toastMsg, setToastMsg] = useState('');
  const timer = useRef(null);

  const update = useCallback((patch) => {
    setState((s) => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) }));
  }, []);

  const toast = useCallback((msg) => {
    setToastMsg(msg);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToastMsg(''), 3400);
  }, []);

  return (
    <StoreContext.Provider value={{ state, update, toast, toastMsg }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  return useContext(StoreContext);
}
