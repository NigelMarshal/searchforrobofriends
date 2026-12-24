import { afterEach, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { robots } from '../robots';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it('shows all robots, and only the matching ones after a search', async () => {
  vi.stubGlobal('fetch', async () => Response.json(robots));
  render(<App />);

  await screen.findByRole('heading', { name: 'Leanne Graham' });
  expect(screen.getAllByRole('img')).toHaveLength(robots.length);

  await userEvent.type(screen.getByRole('searchbox', { name: 'Search for robot homies' }), 'CLEM');
  const names = screen.getAllByRole('heading', { level: 2 }).map(heading => heading.textContent);
  expect(names).toEqual(['Clementine Bauch', 'Clementina DuBuque']);
});

it('says so when the list cannot be loaded', async () => {
  vi.stubGlobal('fetch', async () => new Response('down', { status: 503 }));
  render(<App />);
  await screen.findByRole('heading', { name: 'Could not load the robots' });
});
