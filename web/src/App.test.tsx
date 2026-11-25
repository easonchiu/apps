// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import App from './App';

afterEach(() => {
  cleanup();
  localStorage.clear();
});

it('navigates to a lazy public page while keeping the shared header mounted', async () => {
  window.history.replaceState(null, '', '/');
  render(<App />);
  const header = screen.getByRole('banner');
  expect(screen.getByRole('heading', { name: 'Sudoku Crown' })).toBeTruthy();
  fireEvent.click(screen.getAllByRole('link', { name: 'PRIVACY POLICY' })[0]);
  await screen.findByRole('heading', { name: /Privacy Policy/ });
  expect(screen.getByRole('banner')).toBe(header);
  expect(window.location.pathname).toBe('/privacy');
  fireEvent.click(screen.getAllByRole('link', { name: 'TERMS OF SERVICE' })[0]);
  await screen.findByRole('heading', { name: 'Terms of Service', level: 1 });
  expect(window.location.pathname).toBe('/terms');
  expect(screen.getByRole('banner')).toBe(header);
  const termsLinks = screen.getAllByRole('link', { name: 'TERMS OF SERVICE' });
  expect(termsLinks).toHaveLength(2);
  for (const link of termsLinks) {
    expect(link.getAttribute('aria-current')).toBe('page');
    expect(link.classList.contains('active')).toBe(true);
  }
  const menuButton = screen.getByRole('button', { name: 'Toggle menu' });
  fireEvent.click(menuButton);
  expect(menuButton.getAttribute('aria-expanded')).toBe('true');
  fireEvent.click(termsLinks[1]);
  expect(menuButton.getAttribute('aria-expanded')).toBe('false');
});

it('loads a game detail directly from a deep link', async () => {
  window.history.replaceState(null, '', '/games/sudoku-crown');
  render(<App />);
  await screen.findByRole('heading', { name: 'Sudoku Crown' });
  expect(screen.getByRole('banner')).toBeTruthy();
});

it('opens terms from the footer and provides a direct link back to privacy', async () => {
  window.history.replaceState(null, '', '/');
  render(<App />);
  fireEvent.click(screen.getByRole('link', { name: 'Terms of Service' }));
  await screen.findByRole('heading', { name: 'Terms of Service', level: 1 });
  expect(window.location.pathname).toBe('/terms');
  expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href'))
    .toBe('https://www.yaoshang.tech/terms');
  const privacyLink = screen.getByRole('article').querySelector('a[href="/privacy"]');
  expect(privacyLink).toBeTruthy();
  fireEvent.click(privacyLink!);
  await screen.findByRole('heading', { name: 'Privacy Policy', level: 1 });
  expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href'))
    .toBe('https://www.yaoshang.tech/privacy');
  expect(document.title).toBe('Privacy Policy | YSGAME Studio');
  expect(document.querySelector('time')?.getAttribute('datetime')).toBe('2026-11-26');
});

it('loads the legal pages directly with current dates and contact details', async () => {
  window.history.replaceState(null, '', '/terms');
  render(<App />);
  await screen.findByRole('heading', { name: 'Terms of Service', level: 1 });
  expect(document.querySelector('time')?.getAttribute('datetime')).toBe('2026-11-14');
  expect(screen.getByRole('link', { name: 'easonchiu19860129@gmail.com' }).getAttribute('href'))
    .toBe('mailto:easonchiu19860129@gmail.com');
});

it('keeps the lazy admin login outside the public layout', async () => {
  window.history.replaceState(null, '', '/admin');
  render(<App />);
  await screen.findByRole('heading', { name: 'Admin' });
  expect(screen.queryByRole('banner')).toBeNull();
});

it('redirects a missing game to the not-found page', async () => {
  window.history.replaceState(null, '', '/games/missing-game');
  render(<App />);
  await waitFor(() => expect(window.location.pathname).toBe('/404'));
  await screen.findByText(/404 - Page not found/);
});
