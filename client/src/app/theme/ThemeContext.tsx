/**
 * Контекст для управления темой приложения (светлая/темная)
 * 
 * ВАЖНО:
 * - Состояние темы сохраняется в localStorage для персистентности между сессиями
 * - При инициализации тема загружается из localStorage (по умолчанию светлая)
 * - ThemeProvider должен оборачивать все приложение для доступа к теме из любого компонента
 * - useTheme хук используется для получения текущей темы и функции переключения
 * - Изменение темы синхронизируется с Ant Design через ConfigProvider в app/providers
 * - При переключении темы обновляется localStorage и состояние компонента
 */

import React, { createContext, useState, useContext } from 'react';

interface ThemeContextType {
  isDarkMode: boolean;
  toggleTheme: () => void;
}

 const ThemeContext = createContext<ThemeContextType>({ isDarkMode: false, toggleTheme: () => {} });

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  const toggleTheme = () => {
    setIsDarkMode((prev) => {
      const newValue = !prev;
      localStorage.setItem('theme', newValue ? 'dark' : 'light');
      return newValue;
    });
  };

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => useContext(ThemeContext);

