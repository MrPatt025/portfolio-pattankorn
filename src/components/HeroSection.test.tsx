import '@testing-library/jest-dom';

import React from 'react';
import { render, screen } from '@testing-library/react';
import HeroSection from './HeroSection';

describe('HeroSection', () => {
  it('renders bilingual text', () => {
    render(<HeroSection lang="en" />);
    expect(screen.getByText(/Pattanakorn/i)).toBeInTheDocument();
    render(<HeroSection lang="th" />);
    expect(screen.getByText(/พัฒนากร/i)).toBeInTheDocument();
  });
  it('has accessible buttons', () => {
    render(<HeroSection lang="en" />);
    expect(screen.getByRole('button', { name: /View Projects/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Contact Me/i })).toBeInTheDocument();
  });
});
