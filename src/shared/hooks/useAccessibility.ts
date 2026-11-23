import { useCallback, useState } from 'react';

export type FontSize = 'sm' | 'md' | 'lg';

const FONT_PX: Record<FontSize, string> = { sm: '14px', md: '16px', lg: '18px' };

/** Must match the selectors in src/index.css (html.high-contrast / html.dark-mode-sim). */
const HIGH_CONTRAST = 'high-contrast';
const DARK_MODE = 'dark-mode-sim';

const readFontSize = (): FontSize => {
  const px = document.documentElement.style.fontSize;
  if (px === FONT_PX.sm) return 'sm';
  if (px === FONT_PX.lg) return 'lg';
  return 'md';
};

const hasClass = (name: string): boolean => document.documentElement.classList.contains(name);

export interface AccessibilityControls {
  fontSize: FontSize;
  isHighContrast: boolean;
  isDarkMode: boolean;
  setFontSize: (size: FontSize) => void;
  toggleHighContrast: () => void;
  toggleDarkMode: () => void;
}

/**
 * Accessibility toggles shared by the public Header and the screen-set catalogue at '/'.
 *
 * The <html> element is the single source of truth: state is seeded from it on mount and every
 * toggle reads it back before flipping, so the two consumers cannot disagree about the page even
 * though they hold separate React state.
 *
 * Constraint: two consumers mounted AT THE SAME TIME would show divergent button highlights (the
 * DOM itself stays correct). That cannot happen today — MainLayout renders no <Header> on the '/'
 * branch. If that ever changes, this needs a module-level store with subscribers instead.
 */
export const useAccessibility = (): AccessibilityControls => {
  const [fontSize, setFontSizeState] = useState<FontSize>(readFontSize);
  const [isHighContrast, setIsHighContrast] = useState(() => hasClass(HIGH_CONTRAST));
  const [isDarkMode, setIsDarkMode] = useState(() => hasClass(DARK_MODE));

  const setFontSize = useCallback((size: FontSize) => {
    document.documentElement.style.fontSize = FONT_PX[size];
    setFontSizeState(size);
  }, []);

  const toggleHighContrast = useCallback(() => {
    const next = !hasClass(HIGH_CONTRAST);
    document.documentElement.classList.toggle(HIGH_CONTRAST, next);
    setIsHighContrast(next);
  }, []);

  const toggleDarkMode = useCallback(() => {
    const next = !hasClass(DARK_MODE);
    document.documentElement.classList.toggle(DARK_MODE, next);
    setIsDarkMode(next);
  }, []);

  return {
    fontSize,
    isHighContrast,
    isDarkMode,
    setFontSize,
    toggleHighContrast,
    toggleDarkMode,
  };
};
