import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import ControlPanel from '../ControlPanel';

const mockVariables: Record<string, string> = {
    ref_date: 'Year',
    value_pct: 'Value (%)',
    condition_rating: 'Condition Rating'
};

describe('ControlPanel', () => {
    const defaultProps = {
        variables: mockVariables,
        xVar: 'ref_date',
        setXVar: jest.fn(),
        yVar: 'value_pct',
        setYVar: jest.fn(),
        isLoading: false
    };

    it('renders x-axis and y-axis labels', () => {
        render(<ControlPanel {...defaultProps} />);
        expect(screen.getByText('X-Axis')).toBeInTheDocument();
        expect(screen.getByText('Y-Axis')).toBeInTheDocument();
    });

    it('shows variable options in both dropdowns', () => {
        render(<ControlPanel {...defaultProps} />);
        // Each variable label should appear twice (once per dropdown)
        const yearOptions = screen.getAllByText('Year');
        expect(yearOptions.length).toBe(2);
    });

    it('calls setXVar when the x-axis dropdown changes', () => {
        render(<ControlPanel {...defaultProps} />);
        const selects = screen.getAllByRole('combobox');
        fireEvent.change(selects[0], { target: { value: 'condition_rating' } });
        expect(defaultProps.setXVar).toHaveBeenCalledWith('condition_rating');
    });

    it('calls setYVar when the y-axis dropdown changes', () => {
        render(<ControlPanel {...defaultProps} />);
        const selects = screen.getAllByRole('combobox');
        fireEvent.change(selects[1], { target: { value: 'condition_rating' } });
        expect(defaultProps.setYVar).toHaveBeenCalledWith('condition_rating');
    });

    it('disables dropdowns when loading', () => {
        render(<ControlPanel {...defaultProps} isLoading={true} />);
        const selects = screen.getAllByRole('combobox');
        selects.forEach(select => {
            expect(select).toBeDisabled();
        });
    });

    it('renders the Chart Variables heading', () => {
        render(<ControlPanel {...defaultProps} />);
        expect(screen.getByText('Chart Variables')).toBeInTheDocument();
    });
});
