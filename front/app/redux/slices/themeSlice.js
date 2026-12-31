import { createSlice } from '@reduxjs/toolkit';

export const VALID_THEMES = ['home', 'away', 'third'];

export const KIT_THEME_META = {
  home: {
    id: 'home',
    label: 'الطقم الأساسي',
    shortLabel: 'Home',
    subtitle: 'الأبيض الملكي والخطين الحمر',
    primarySwatch: '#E31B23',
    baseSwatch: '#FFFFFF',
    accentSwatch: '#14161C',
  },
  away: {
    id: 'away',
    label: 'الطقم الاحتياطي',
    shortLabel: 'Away',
    subtitle: 'الأسود والأخضر',
    primarySwatch: '#10B981',
    baseSwatch: '#070A09',
    accentSwatch: '#34D399',
  },
  third: {
    id: 'third',
    label: 'الطقم الثالث',
    shortLabel: 'Third',
    subtitle: 'الأزرق الملكي والذهبي',
    primarySwatch: '#F4B41A',
    baseSwatch: '#061428',
    accentSwatch: '#38BDF8',
  },
};

export function normalizeTheme(value) {
  if (value === 'light') return 'home';
  if (value === 'dark') return 'away';
  if (VALID_THEMES.includes(value)) return value;
  return 'home';
}

export function applyThemeToDom(theme) {
  if (typeof document === 'undefined') return;
  const normalized = normalizeTheme(theme);
  const root = document.documentElement;
  root.setAttribute('data-kit-theme', normalized);
  root.classList.toggle('dark', normalized === 'away' || normalized === 'third');
}

const initialState = {
  theme: 'home',
};

export const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setTheme: (state, action) => {
      const next = normalizeTheme(action.payload);
      state.theme = next;
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('zsc-kit-theme', next);
        localStorage.setItem('theme', next);
      }
      applyThemeToDom(next);
    },
    toggleTheme: (state) => {
      const idx = VALID_THEMES.indexOf(normalizeTheme(state.theme));
      const next = VALID_THEMES[(idx + 1) % VALID_THEMES.length];
      state.theme = next;
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('zsc-kit-theme', next);
        localStorage.setItem('theme', next);
      }
      applyThemeToDom(next);
    },
    initTheme: (state) => {
      const savedRaw =
        typeof localStorage !== 'undefined'
          ? localStorage.getItem('zsc-kit-theme') || localStorage.getItem('theme') || 'home'
          : 'home';
      const next = normalizeTheme(savedRaw);
      state.theme = next;
      applyThemeToDom(next);
    },
  },
});

export const { setTheme, toggleTheme, initTheme } = themeSlice.actions;
export default themeSlice.reducer;
