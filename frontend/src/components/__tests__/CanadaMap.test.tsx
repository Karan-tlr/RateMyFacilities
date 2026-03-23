import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import CanadaMap from '../CanadaMap';

const mockGeoFilters = ['Ontario', 'Quebec', 'British Columbia'];
const mockSetSelectedGeo = jest.fn();
const mockOnRegionSelect = jest.fn();

describe('CanadaMap', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('renders the map with title and description', () => {
        render(
            <CanadaMap
                geoFilters={mockGeoFilters}
                selectedGeo=""
                setSelectedGeo={mockSetSelectedGeo}
            />
        );
        expect(screen.getByText('Canada Map')).toBeInTheDocument();
        expect(screen.getByText('Click a province or territory to filter the scatterplot')).toBeInTheDocument();
    });

    it('renders all province/territory paths', () => {
        render(
            <CanadaMap
                geoFilters={mockGeoFilters}
                selectedGeo=""
                setSelectedGeo={mockSetSelectedGeo}
            />
        );
        // There are 13 provinces/territories in Canada
        const paths = screen.getAllByRole('button');
        expect(paths.length).toBeGreaterThanOrEqual(13);
    });

    it('calls setSelectedGeo when a region is clicked', () => {
        render(
            <CanadaMap
                geoFilters={mockGeoFilters}
                selectedGeo=""
                setSelectedGeo={mockSetSelectedGeo}
                onRegionSelect={mockOnRegionSelect}
            />
        );
        
        // Find Ontario (ON)
        const ontarioPath = screen.getByLabelText(/Ontario/i);
        fireEvent.click(ontarioPath);

        expect(mockSetSelectedGeo).toHaveBeenCalledWith('Ontario');
        expect(mockOnRegionSelect).toHaveBeenCalledWith('Ontario');
    });

    it('calls setSelectedGeo with empty string when Clear Region is clicked', () => {
        render(
            <CanadaMap
                geoFilters={mockGeoFilters}
                selectedGeo="Ontario"
                setSelectedGeo={mockSetSelectedGeo}
            />
        );
        
        const clearButton = screen.getByText('Clear Region');
        fireEvent.click(clearButton);

        expect(mockSetSelectedGeo).toHaveBeenCalledWith('');
    });

    it('disables interactions when isLoading is true', () => {
        render(
            <CanadaMap
                geoFilters={mockGeoFilters}
                selectedGeo=""
                setSelectedGeo={mockSetSelectedGeo}
                isLoading={true}
            />
        );
        
        const clearButton = screen.getByText('Clear Region');
        expect(clearButton).toBeDisabled();

        const ontarioPath = screen.getByLabelText(/Ontario/i);
        fireEvent.click(ontarioPath);
        expect(mockSetSelectedGeo).not.toHaveBeenCalled();
    });

    it('handles keyboard interactions (Enter key)', () => {
        render(
            <CanadaMap
                geoFilters={mockGeoFilters}
                selectedGeo=""
                setSelectedGeo={mockSetSelectedGeo}
            />
        );
        
        const ontarioPath = screen.getByLabelText(/Ontario/i);
        fireEvent.keyDown(ontarioPath, { key: 'Enter' });

        expect(mockSetSelectedGeo).toHaveBeenCalledWith('Ontario');
    });

    it('handles keyboard interactions (Space key)', () => {
        render(
            <CanadaMap
                geoFilters={mockGeoFilters}
                selectedGeo=""
                setSelectedGeo={mockSetSelectedGeo}
            />
        );
        
        const ontarioPath = screen.getByLabelText(/Ontario/i);
        fireEvent.keyDown(ontarioPath, { key: ' ' });

        expect(mockSetSelectedGeo).toHaveBeenCalledWith('Ontario');
    });

    it('displays the selected region name', () => {
        render(
            <CanadaMap
                geoFilters={mockGeoFilters}
                selectedGeo="Ontario"
                setSelectedGeo={mockSetSelectedGeo}
            />
        );
        
        const elements = screen.getAllByText('Ontario');
        expect(elements.length).toBeGreaterThanOrEqual(1);
    });

    it('displays "All Regions" when no region is selected', () => {
        render(
            <CanadaMap
                geoFilters={mockGeoFilters}
                selectedGeo=""
                setSelectedGeo={mockSetSelectedGeo}
            />
        );
        
        expect(screen.getByText('All Regions')).toBeInTheDocument();
    });
});
