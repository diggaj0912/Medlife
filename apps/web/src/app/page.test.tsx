import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import LandingPage from './page';

describe('LandingPage', () => {
  it('renders the hero, all 8 services and the estimate disclaimer', () => {
    render(<LandingPage />);

    expect(screen.getByRole('heading', { level: 1, name: /find the right hospital/i })).toBeInTheDocument();

    const services = screen.getByRole('heading', { name: /everything around a hospital visit/i }).closest('section');
    expect(services).not.toBeNull();
    expect(within(services as HTMLElement).getAllByRole('listitem')).toHaveLength(8);

    expect(screen.getByText(/estimates and may vary/i)).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /open app|explore hospitals/i })[0]).toHaveAttribute('href', '/app');
  });
});
