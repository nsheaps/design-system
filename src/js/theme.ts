/**
 * Theme switch. From Cept packages/ui/src/components/settings/useTheme.ts, which
 * toggles the "dark" class on <html>. tokens.css follows the OS when neither
 * "dark" nor "light" is set.
 */
export type Theme = 'light' | 'dark' | 'system';

export function applyTheme(theme: Theme, el: HTMLElement = document.documentElement): void {
  el.classList.toggle('dark', theme === 'dark');
  el.classList.toggle('light', theme === 'light');
}
