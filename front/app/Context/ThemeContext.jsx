"use client";

import React, { createContext, useContext, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  setTheme as setThemeAction,
  toggleTheme as toggleThemeAction,
  initTheme as initThemeAction,
  KIT_THEME_META,
  VALID_THEMES,
} from '../redux/slices/themeSlice';

const ThemeContext = createContext({
  theme: 'home',
  themes: KIT_THEME_META,
  themeOrder: VALID_THEMES,
  setTheme: () => {},
  toggleTheme: () => {},
});

export const ThemeProvider = ({ children }) => {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme?.theme || 'home');

  useEffect(() => {
    dispatch(initThemeAction());
  }, [dispatch]);

  const setTheme = (nextTheme) => dispatch(setThemeAction(nextTheme));
  const toggleTheme = () => dispatch(toggleThemeAction());

  return (
    <ThemeContext.Provider
      value={{
        theme,
        themes: KIT_THEME_META,
        themeOrder: VALID_THEMES,
        setTheme,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
