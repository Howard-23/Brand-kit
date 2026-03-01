'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';

type AccentColor = 'blue' | 'purple' | 'green' | 'orange' | 'pink';
type Density = 'compact' | 'comfortable';

interface Theme {
  mode: 'light' | 'dark';
  accent: AccentColor;
  radius: number;
  shadow: number;
  density: Density;
}

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Partial<Theme>) => void;
  resetTheme: () => void;
}

const defaultTheme: Theme = {
  mode: 'light',
  accent: 'blue',
  radius: 8,
  shadow: 8,
  density: 'comfortable',
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const accentColors: Record<AccentColor, string> = {
  blue: '#0ea5e9',
  purple: '#8b5cf6',
  green: '#22c55e',
  orange: '#f97316',
  pink: '#ec4899',
};

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(defaultTheme);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    // Check localStorage first
    const saved = localStorage.getItem('brandkit-theme');
    if (saved) {
      try {
        setThemeState(JSON.parse(saved));
        return;
      } catch (e) {
        console.error('Failed to parse saved theme:', e);
      }
    }
    
    // Fall back to system preference
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setThemeState((prev: Theme) => ({ ...prev, mode: 'dark' }));
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;

    // Apply CSS variables
    const root = document.documentElement;
    
    // Apply accent color
    const accentValue: string = accentColors[theme.accent];
    root.style.setProperty('--color-primary', accentValue);
    const hoverColors: Record<AccentColor, string> = {
      blue: '#0284c7',
      purple: '#7c3aed',
      green: '#16a34a',
      orange: '#ea580c',
      pink: '#db2777'
    };
    root.style.setProperty('--color-primary-hover', hoverColors[theme.accent]);
    
    // Apply radius
    root.style.setProperty('--radius-current', `${theme.radius}px`);
    
    // Apply shadow
    const shadowValues = ['0 1px 2px 0 rgb(0 0 0 / 0.05)', '0 1px 3px 0 rgb(0 0 0 / 0.1)', '0 4px 6px -1px rgb(0 0 0 / 0.1)', '0 10px 15px -3px rgb(0 0 0 / 0.1)', '0 20px 25px -5px rgb(0 0 0 / 0.1)'];
    root.style.setProperty('--shadow-current', shadowValues[theme.shadow] || shadowValues[2]);
    
    // Apply density
    root.style.setProperty('--spacing-3', theme.density === 'compact' ? '0.5rem' : '0.75rem');
    root.style.setProperty('--spacing-4', theme.density === 'compact' ? '0.75rem' : '1rem');
    
    // Apply dark mode
    if (theme.mode === 'dark') {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }
    
    // Save to localStorage
    localStorage.setItem('brandkit-theme', JSON.stringify(theme));
  }, [theme, mounted]);

  const setTheme = (updates: Partial<Theme>) => {
    setThemeState((prev: Theme) => ({ ...prev, ...updates }));
  };

  const resetTheme = () => {
    setThemeState(defaultTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, resetTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

export function useThemeInit() {
  return { accentColors };
}
