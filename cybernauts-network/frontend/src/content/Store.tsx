import React, { createContext, useContext, useState, ReactNode } from 'react';

// Types
interface User {
  id: string;
  username: string;
  age: number;
}

interface EdgeType {
  source: string;
  target: string;
}

interface Graph {
  users: User[];
  edges: EdgeType[];
}

interface StoreContextType {
  graph: Graph;
  refresh: () => void;
}

// Default graph
const defaultGraph: Graph = { users: [], edges: [] };

// Create context
const StoreContext = createContext<StoreContextType>({
  graph: defaultGraph,
  refresh: () => {},
});

// Provider
export const StoreProvider = ({ children }: { children: ReactNode }) => {
  const [graph, setGraph] = useState<Graph>(defaultGraph);

  const refresh = () => {
    // Mock refresh: update state if needed
    setGraph({ ...graph });
  };

  return (
    <StoreContext.Provider value={{ graph, refresh }}>
      {children}
    </StoreContext.Provider>
  );
};

// Custom hook
export const useStore = () => useContext(StoreContext);
