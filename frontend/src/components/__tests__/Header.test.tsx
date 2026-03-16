import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Header from '../Header';

describe('Header', () => {
    it('renders the brand name', () => {
        render(<Header />);
        // "RateMyFacilities" is split across spans so use a regex
        expect(screen.getByText(/RateMy/i)).toBeInTheDocument();
        expect(screen.getByText(/Facilities/i)).toBeInTheDocument();
    });

    it('renders inside a header element', () => {
        render(<Header />);
        // 'banner' is the ARIA role for <header>
        expect(screen.getByRole('banner')).toBeInTheDocument();
    });
});
