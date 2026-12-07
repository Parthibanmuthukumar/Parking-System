"use client";

import { useState, useEffect, useSyncExternalStore } from 'react';

interface UseDarkModeReturn {
  darkMode: boolean;
  toggleDarkMode: () => void;
  setDarkMode: (value: boolean) => void;
  mounted: boolean;
}

const emptySubscribe = () => () => {};

/**
 * Hook for managing dark mode state
 */
export function useDarkMode(): UseDarkModeReturn {
  const [darkMode, setDarkMode] = useState(false);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  return {
    darkMode,
    toggleDarkMode,
    setDarkMode,
    mounted,
  };
}
