import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';

describe('App smoke', () => {
  it('renders app without crashing', () => {
    const { getByText } = render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );
    // Basic existence check: navbar links from Nav.tsx
    expect(getByText(/Login/i)).toBeInTheDocument();
  });
});
