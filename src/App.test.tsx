import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { App } from './App';
import { createAppStore } from './store/store';

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see docs/TASK.md, Feature 8).
describe('App', () => {
  it('renders the Mini-shop brand', () => {
    render(
      <Provider store={createAppStore()}>
        <App />
      </Provider>,
    );
    expect(screen.getByRole('link', { name: /mini-shop home/iu })).toBeInTheDocument();
  });
});
