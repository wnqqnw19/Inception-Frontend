"use client";

import { createContext, useContext, useState } from "react";

type ProgressContextType = {
  progress: number;
  updateProgress: (value: number) => void;
};

const ProgressContext = createContext<ProgressContextType | undefined>(
  undefined
);

export const ProgressProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [progress, setProgress] = useState(20);

  const updateProgress = (value: number) => {
    setProgress((prev) => Math.min(100, Math.max(0, prev + value)));
  };

  return (
    <ProgressContext.Provider value={{ progress, updateProgress }}>
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => {
  const context = useContext(ProgressContext);

  if (!context) {
    throw new Error("useProgress must be used within a ProgressProvideer");
  }

  return context;
};
