import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import CanadaMap from '../CanadaMap';

const mockGeoFilters = ['Ontario', 'Quebec', 'British Columbia'];
const mockSetSelectedGeo = jest.fn();
const mockOnRegionSelect = jest.fn();

const defaultProvinceSummaries = [
    {
        geo: 'Ontario',
        totalFacilities: 12,
        accessiblePct: 81.4,
        poorConditionPct: 18.6,
        conditionScore: 3.9
    },
    {
        geo: 'Alberta',
        totalFacilities: 8,
        accessiblePct: 62.5,
        poorConditionPct: 37.5,
        conditionScore: 2.7
    }
];

const renderCanadaMap = (overrideProps = {}) => {
    const props = {
        geoFilters: mockGeoFilters,
        provinceSummaries: defaultProvinceSummaries,
        selectedGeo: '',
        setSelectedGeo: mockSetSelectedGeo,
        onRegionSelect: mockOnRegionSelect,
        isLoading: false,
        ...overrideProps
    };

    return render(<CanadaMap {...props} />);
};

describe('CanadaMap', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('renders accessibility legend by default', () => {
        renderCanadaMap();

        expect(screen.getByText(/Provincial Accessibility Heatmap/i)).toBeInTheDocument();
        expect(screen.getByText(/Blue shows higher accessible share/i)).toBeInTheDocument();
    });

    it('shows province tooltip details on hover', () => {
        renderCanadaMap({
            geoFilters: ['Ontario', 'Alberta']
        });

        fireEvent.mouseEnter(screen.getByLabelText(/Ontario/i), {
            clientX: 100,
            clientY: 120
        });

        expect(screen.getByRole('status')).toHaveTextContent('Ontario');
        expect(screen.getByRole('status')).toHaveTextContent('Total facilities:');
        expect(screen.getByRole('status')).toHaveTextContent('81.4%');
        expect(screen.getByRole('status')).toHaveTextContent('18.6%');
    });

    it('switches legend text when condition metric is selected', () => {
        renderCanadaMap();

        fireEvent.click(screen.getByRole('button', { name: /Condition/i }));

        expect(screen.getByText(/Red shows lower condition scores/i)).toBeInTheDocument();
    });

    it('uses neutral missing-data copy when a province has no summary', () => {
        renderCanadaMap({
            geoFilters: ['Ontario', 'Alberta'],
            provinceSummaries: []
        });

        fireEvent.mouseEnter(screen.getByLabelText(/Ontario/i), {
            clientX: 100,
            clientY: 120
        });

        expect(screen.getByText(/No data available for the current filter set/i)).toBeInTheDocument();
    });

    it('renders the map UI', () => {
        renderCanadaMap();

        expect(
            screen.getByText(/Provincial Accessibility Heatmap/i)
        ).toBeInTheDocument();

        expect(
            screen.getByRole('img', {
                name: /Interactive heatmap of Canada by province and territory/i
            })
        ).toBeInTheDocument();
    });

    it('renders province or territory paths as interactive elements', () => {
        renderCanadaMap();

        const paths = screen.getAllByRole('button');
        expect(paths.length).toBeGreaterThanOrEqual(13);
    });

    it('calls setSelectedGeo and onRegionSelect when a region is clicked', () => {
        renderCanadaMap();

        const ontarioPath = screen.getByLabelText(/Ontario/i);
        fireEvent.click(ontarioPath);

        expect(mockSetSelectedGeo).toHaveBeenCalledWith('Ontario');
        expect(mockOnRegionSelect).toHaveBeenCalledWith('Ontario');
    });

    it('calls setSelectedGeo with empty string when Clear Region is clicked', () => {
        renderCanadaMap({
            selectedGeo: 'Ontario'
        });

        const clearButton = screen.getByText(/Clear Region/i);
        fireEvent.click(clearButton);

        expect(mockSetSelectedGeo).toHaveBeenCalledWith('');
    });

    it('disables interactions when isLoading is true', () => {
        renderCanadaMap({
            isLoading: true
        });

        const clearButton = screen.getByText(/Clear Region/i);
        expect(clearButton).toBeDisabled();

        const ontarioPath = screen.getByLabelText(/Ontario/i);
        fireEvent.click(ontarioPath);

        expect(mockSetSelectedGeo).not.toHaveBeenCalled();
    });

    it('handles keyboard interactions with Enter key', () => {
        renderCanadaMap();

        const ontarioPath = screen.getByLabelText(/Ontario/i);
        fireEvent.keyDown(ontarioPath, { key: 'Enter', code: 'Enter' });

        expect(mockSetSelectedGeo).toHaveBeenCalledWith('Ontario');
    });

    it('handles keyboard interactions with Space key', () => {
        renderCanadaMap();

        const ontarioPath = screen.getByLabelText(/Ontario/i);
        fireEvent.keyDown(ontarioPath, { key: ' ', code: 'Space' });

        expect(mockSetSelectedGeo).toHaveBeenCalledWith('Ontario');
    });

    it('displays the selected region name', () => {
        renderCanadaMap({
            selectedGeo: 'Ontario'
        });

        const elements = screen.getAllByText('Ontario');
        expect(elements.length).toBeGreaterThanOrEqual(1);
    });

    it('displays All Regions when no region is selected', () => {
        renderCanadaMap({
            selectedGeo: ''
        });

        expect(screen.getByText(/All Regions/i)).toBeInTheDocument();
    });
});