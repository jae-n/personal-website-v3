import { useState } from 'react';

export default function MoonToggle() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark');

  function toggle() {
    const theme = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    setDark(!dark);
    try {
      localStorage.setItem('theme', theme);
    } catch (error) {
      console.warn('Theme choice could not be saved', error);
    }
  }

  return (
    <button type="button" className={dark ? 'moon full' : 'moon'} onClick={toggle}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
        <mask id="moon-phase">
          <rect width="24" height="24" fill="white" />
          <circle className="moon-shadow" cx="12" cy="12" r="10" fill="black" />
        </mask>
        <circle cx="12" cy="12" r="10" fill="currentColor" mask="url(#moon-phase)" />
      </svg>
    </button>
  );
}
