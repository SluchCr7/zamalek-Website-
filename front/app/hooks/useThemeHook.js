import { useDispatch, useSelector } from 'react-redux';
import { useCallback } from 'react';
import {
  setTheme,
  toggleTheme,
  initTheme,
  KIT_THEME_META,
  VALID_THEMES,
} from '../redux/slices/themeSlice';

export const useTheme = () => {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme?.theme || 'home');

  const handleSetTheme = useCallback(
    (newTheme) => dispatch(setTheme(newTheme)),
    [dispatch]
  );

  const handleToggleTheme = useCallback(() => dispatch(toggleTheme()), [dispatch]);

  const handleInitTheme = useCallback(() => dispatch(initTheme()), [dispatch]);

  return {
    theme,
    themes: KIT_THEME_META,
    themeOrder: VALID_THEMES,
    setTheme: handleSetTheme,
    toggleTheme: handleToggleTheme,
    initTheme: handleInitTheme,
  };
};
