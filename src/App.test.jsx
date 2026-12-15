import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import App from './App';

beforeEach(() => {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null); // jsdom has no WebGL
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

const show = (path) => render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);

test.each([
  ['/about', 'About'], ['/experience', 'Experience'], ['/projects', 'Projects'],
  ['/contact', 'Contact'], ['/nope', 'Page not found'],
])('%s shows its heading', (path, heading) => {
  show(path);
  expect(screen.getByRole('heading', { level: 1, name: heading })).toBeTruthy();
});

test('homepage hero has the headline, project link and fallback photo', () => {
  show('/');
  expect(screen.getByRole('heading', { level: 1, name: 'One pitch at a time' })).toBeTruthy();
  expect(screen.getByRole('link', { name: 'View projects' }).getAttribute('href')).toBe('/projects');
  expect(screen.getByRole('img', { name: 'A climber with arms outstretched on a snowy summit' })).toBeTruthy();
});

test.each([
  ['/experience', 'Software Engineer I'], ['/projects', 'Homelab'], ['/', '3D Physics Engine'],
])('%s shows %s', (path, text) => {
  show(path);
  expect(screen.getAllByText(text).length).toBeGreaterThan(0);
});

test('projects page shows details and the old homelab section is gone', () => {
  show('/projects');
  expect(screen.getByText(/spawn 20 cubes/)).toBeTruthy();
  expect(screen.getByText(/wrist tape color/)).toBeTruthy();
  expect(screen.getByText(/Tailscale and WireGuard/)).toBeTruthy();
  expect(document.getElementById('homelab')).toBeNull();
});

test('about and contact pages show the new content', () => {
  show('/about');
  expect(screen.getByText('Software Engineer I at Raytheon')).toBeTruthy();
  cleanup();
  show('/contact');
  expect(screen.getByRole('link', { name: /jamesn6708@gmail.com/ }).getAttribute('href')).toBe('mailto:jamesn6708@gmail.com');
});

test('moon button switches theme and remembers it', () => {
  show('/about');
  screen.getByRole('button', { name: 'Switch to dark mode' }).click();
  expect(document.documentElement.dataset.theme).toBe('dark');
  expect(localStorage.getItem('theme')).toBe('dark');
});
