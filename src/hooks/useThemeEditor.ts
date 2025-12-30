'use client';

import type { ColorMode, ThemeConfig } from '@/types/theme';
import { useEffect, useState } from 'react';
import { DEFAULT_COLOR_FAMILIES } from '@/data/tailwind-colors';
import { applyTheme, readThemeFromDOM } from '@/libs/theme';

const STORAGE_KEY = 'shadcn-theme-editor';
const COLOR_FAMILIES_KEY = 'shadcn-theme-editor-color-families';

export function useThemeEditor() {
  const [theme, setTheme] = useState<ThemeConfig | null>(null);
  const [mode, setMode] = useState<ColorMode>('light');
  const [isInitialized, setIsInitialized] = useState(false);
  const [colorFamilies, setColorFamilies] = useState<string[]>(DEFAULT_COLOR_FAMILIES);

  // Load theme and color families from localStorage or read from DOM on mount
  useEffect(() => {
    // First, read the current theme from global.css
    const currentTheme = readThemeFromDOM();

    // Check if there's a saved theme in localStorage
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as ThemeConfig;
        setTheme(parsed);
      } catch (error) {
        console.error('Failed to parse stored theme:', error);
        setTheme(currentTheme);
      }
    } else {
      // Use the current theme from global.css as the starting point
      setTheme(currentTheme);
    }

    // Load color families preference
    const storedFamilies = localStorage.getItem(COLOR_FAMILIES_KEY);
    if (storedFamilies) {
      try {
        const parsed = JSON.parse(storedFamilies) as string[];
        setColorFamilies(parsed);
      } catch (error) {
        console.error('Failed to parse stored color families:', error);
      }
    }

    setIsInitialized(true);
  }, []);

  // Apply theme whenever it changes
  useEffect(() => {
    if (isInitialized && theme) {
      applyTheme(theme, mode);
    }
  }, [theme, mode, isInitialized]);

  // Save theme to localStorage
  const saveTheme = (newTheme: ThemeConfig) => {
    setTheme(newTheme);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newTheme));
  };

  // Reset theme to global.css defaults
  const resetTheme = () => {
    // Remove any previously injected theme styles so we read from global.css
    const existingStyleTag = document.getElementById('theme-editor-styles');
    if (existingStyleTag) {
      existingStyleTag.remove();
    }
    
    // Now read the theme from the DOM (will use global.css values)
    const currentTheme = readThemeFromDOM();
    setTheme(currentTheme);
    localStorage.removeItem(STORAGE_KEY);
  };

  // Toggle color mode
  const toggleMode = () => {
    setMode(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  // Update color families
  const updateColorFamilies = (families: string[]) => {
    setColorFamilies(families);
    localStorage.setItem(COLOR_FAMILIES_KEY, JSON.stringify(families));
  };

  return {
    theme,
    mode,
    setTheme: saveTheme,
    setMode,
    toggleMode,
    resetTheme,
    isInitialized,
    colorFamilies,
    updateColorFamilies,
  };
}
