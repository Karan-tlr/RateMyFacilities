import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import DashboardSummary from '../DashboardSummary';

describe('DashboardSummary', () => {
    const mockData = {
        totalFacilities: 1234,
        accessiblePct: 85.5,
        poorConditionPct: 14.5
    };

    it('renders loading state when isLoading is true', () => {
        const { container } = render(<DashboardSummary data={null} isLoading={true} />);
        // Check for the animate-spin class on the SVG
        const spinner = container.querySelector('.animate-spin');
        expect(spinner).toBeInTheDocument();
        expect(screen.queryByText(/Total Facilities/i)).not.toBeInTheDocument();
    });

    it('renders null when data is null and not loading', () => {
        const { container } = render(<DashboardSummary data={null} isLoading={false} />);
        expect(container.firstChild).toBeNull();
    });

    it('renders dashboard stats correctly when data is provided', () => {
        render(<DashboardSummary data={mockData} isLoading={false} />);
        
        expect(screen.getByText(/Total Facilities/i)).toBeInTheDocument();
        expect(screen.getByText('1,234')).toBeInTheDocument();
        
        expect(screen.getByText(/Accessibility Rate/i)).toBeInTheDocument();
        expect(screen.getByText('85.5%')).toBeInTheDocument();
        
        expect(screen.getByText(/Infrastructure Risk/i)).toBeInTheDocument();
        expect(screen.getByText('14.5%')).toBeInTheDocument();
    });

    it('renders descriptions for the stats', () => {
        render(<DashboardSummary data={mockData} isLoading={false} />);
        
        expect(screen.getByText(/Total tracked infrastructure/i)).toBeInTheDocument();
        expect(screen.getByText(/Good to Fair condition/i)).toBeInTheDocument();
        expect(screen.getByText(/Poor or Very poor condition/i)).toBeInTheDocument();
    });
});
