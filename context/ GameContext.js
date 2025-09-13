"use client";
import { createContext, useContext, useMemo, useState, useCallback, useEffect } from "react";
import { initialLocations } from "../lib/ locations.js";
import { loadFound, saveFound } from "../lib/storage.js";

const GameContext = createContext(null);

export function GameProvider({ children }) {
  const [locations] = useState(initialLocations);
  const [foundSet, setFoundSet] = useState(new Set());

  // ✅ Load saved progress from localStorage
  useEffect(() => {
    setFoundSet(loadFound());
  }, []);

  const markFound = (id) => {
    setFoundSet((prev) => {
      const newSet = new Set(prev);
      newSet.add(id);
      saveFound(newSet); // ✅ persist to localStorage
      return newSet;
    });
  };

  const resetProgress = useCallback(() => {
    setFoundSet(new Set());
    saveFound(new Set());
  }, []);

  const getLocationById = useCallback(
    (id) => locations.find((l) => l.id === id),
    [locations]
  );

  const value = useMemo(
    () => ({
      locations,
      foundSet,
      foundCount: foundSet.size,
      total: locations.length,
      markFound,
      resetProgress,
      getLocationById,
    }),
    [locations, foundSet, markFound, resetProgress, getLocationById]
  );

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error("useGame must be used within GameProvider");
  return ctx;
}
