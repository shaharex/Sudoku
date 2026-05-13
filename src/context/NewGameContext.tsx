'use client';
import React, { createContext, useContext, useRef } from 'react';

type NewGameContextType = {
  register: (fn: () => void) => void;
  trigger: () => void;
};

const NewGameContext = createContext<NewGameContextType>({
  register: () => {},
  trigger: () => {},
});

export function NewGameProvider({ children }: { children: React.ReactNode }) {
  const handlerRef = useRef<(() => void) | null>(null);

  return (
    <NewGameContext.Provider value={{
      register: (fn) => { handlerRef.current = fn; },
      trigger: () => { handlerRef.current?.(); },
    }}>
      {children}
    </NewGameContext.Provider>
  );
}

export const useNewGame = () => useContext(NewGameContext);
