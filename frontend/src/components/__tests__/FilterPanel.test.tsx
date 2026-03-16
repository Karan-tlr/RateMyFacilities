import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import FilterPanel from '../FilterPanel';

describe('FilterPanel', () => {
    const defaultProps = {
        geoFilters: ['Ontario', 'Alberta', 'Quebec'],
        facilityTypeFilters: ['Hospital', 'School', 'Bridge'],
        selectedGeo: '',
        setSelectedGeo: jest.fn(),
        selectedFacilityType: '',
        setSelectedFacilityType: jest.fn(),
        isLoading: false
    };

    it('renders geo and facility type labels', () => {
        render(<FilterPanel {...defaultProps} />);
        expect(screen.getByText('Geography Region')).toBeInTheDocument();
        expect(screen.getByText('Facility Type')).toBeInTheDocument();
    });

    it('shows "All Regions" as the default geo option', () => {
        render(<FilterPanel {...defaultProps} />);
        expect(screen.getByText('All Regions')).toBeInTheDocument();
    });

    it('shows "All Facility Types" as the default facility option', () => {
        render(<FilterPanel {...defaultProps} />);
        expect(screen.getByText('All Facility Types')).toBeInTheDocument();
    });

    it('renders all provided geo filters', () => {
        render(<FilterPanel {...defaultProps} />);
        expect(screen.getByText('Ontario')).toBeInTheDocument();
        expect(screen.getByText('Alberta')).toBeInTheDocument();
        expect(screen.getByText('Quebec')).toBeInTheDocument();
    });

    it('renders all provided facility type filters', () => {
        render(<FilterPanel {...defaultProps} />);
        expect(screen.getByText('Hospital')).toBeInTheDocument();
        expect(screen.getByText('School')).toBeInTheDocument();
        expect(screen.getByText('Bridge')).toBeInTheDocument();
    });

    it('calls setSelectedGeo when a region is picked', () => {
        render(<FilterPanel {...defaultProps} />);
        const selects = screen.getAllByRole('combobox');
        fireEvent.change(selects[0], { target: { value: 'Ontario' } });
        expect(defaultProps.setSelectedGeo).toHaveBeenCalledWith('Ontario');
    });

    it('calls setSelectedFacilityType when a type is picked', () => {
        render(<FilterPanel {...defaultProps} />);
        const selects = screen.getAllByRole('combobox');
        fireEvent.change(selects[1], { target: { value: 'Hospital' } });
        expect(defaultProps.setSelectedFacilityType).toHaveBeenCalledWith('Hospital');
    });

    it('disables dropdowns when loading', () => {
        render(<FilterPanel {...defaultProps} isLoading={true} />);
        const selects = screen.getAllByRole('combobox');
        selects.forEach(select => {
            expect(select).toBeDisabled();
        });
    });
});
