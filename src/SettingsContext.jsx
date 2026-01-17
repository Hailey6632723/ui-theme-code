import { createContext, useState, useEffect } from 'react';

const defaultSettings = {
  theme: 'light',
  language: 'en'
};

export const SettingsContext = createContext();

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem('app-settings');
      return saved ? JSON.parse(saved) : defaultSettings;
    } catch (err) {
      console.error('Failed to load settings:', err);
      return defaultSettings;
    }
  });

  
  useEffect(() => {
    try {
      localStorage.setItem('app-settings', JSON.stringify(settings));
    } catch (err) {
      console.error('Failed to save settings:', err);
    }
  }, [settings]);

  const setTheme = (theme) => {
    setSettings(prev => ({ ...prev, theme }));
  };

  const setLanguage = (language) => {
    setSettings(prev => ({ ...prev, language }));
  };

  const resetSettings = () => {
    setSettings(defaultSettings);
  };

  const value = {
    ...settings,
    setTheme,
    setLanguage,
    resetSettings
  };

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
}