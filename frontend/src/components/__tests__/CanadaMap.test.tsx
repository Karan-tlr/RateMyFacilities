import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import CanadaMap from '../CanadaMap';

const mockSetSelectedGeo = jest.fn();
const mockOnRegionSelect = jest.fn();

<<<<<<< HEAD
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
=======
const defaultProps = {
    geoFilters: ['Ontario', 'Quebec', 'British Columbia', 'Alberta'],
    provinceSummaries: [
        { geo: 'Ontario', totalFacilities: 12, accessiblePct: 81.4, poorConditionPct: 18.6, conditionScore: 3.9 },
        { geo: 'Alberta', totalFacilities: 8, accessiblePct: 62.5, poorConditionPct: 37.5, conditionScore: 2.7 }
    ],
    selectedGeo: '',
    setSelectedGeo: mockSetSelectedGeo,
    onRegionSelect: mockOnRegionSelect,
    isLoading: false
>>>>>>> 83bfc51 (added heatmap)
};

describe('CanadaMap', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

<<<<<<< HEAD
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
=======
    it('renders the heatmap title and accessibility legend by default', () => {
        render(<CanadaMap {...defaultProps} />);

        expect(screen.getByText(/Provincial Accessibility Heatmap/i)).toBeInTheDocument();
        expect(screen.getByText(/Compare provinces and territories by accessible share/i)).toBeInTheDocument();
        expect(screen.getByText(/Blue shows higher accessible share/i)).toBeInTheDocument();
    });

    it('renders province paths as interactive buttons', () => {
        render(<CanadaMap {...defaultProps} />);
>>>>>>> 83bfc51 (added heatmap)

        const paths = screen.getAllByRole('button');
        expect(paths.length).toBeGreaterThanOrEqual(15);
    });

<<<<<<< HEAD
    it('calls setSelectedGeo and onRegionSelect when a region is clicked', () => {
        renderCanadaMap();

        const ontarioPath = screen.getByLabelText(/Ontario/i);
=======
    it('calls selection handlers when a region is clicked', () => {
        render(<CanadaMap {...defaultProps} />);

        const ontarioPath = screen.getByLabelText(/Open scatterplot for Ontario/i);
>>>>>>> 83bfc51 (added heatmap)
        fireEvent.click(ontarioPath);

        expect(mockSetSelectedGeo).toHaveBeenCalledWith('Ontario');
        expect(mockOnRegionSelect).toHaveBeenCalledWith('Ontario');
    });

    it('calls setSelectedGeo with empty string when Clear Region is clicked', () => {
<<<<<<< HEAD
        renderCanadaMap({
            selectedGeo: 'Ontario'
        });

        const clearButton = screen.getByText(/Clear Region/i);
        fireEvent.click(clearButton);
=======
        render(<CanadaMap {...defaultProps} selectedGeo="Ontario" />);

        fireEvent.click(screen.getByText('Clear Region'));
>>>>>>> 83bfc51 (added heatmap)

        expect(mockSetSelectedGeo).toHaveBeenCalledWith('');
    });

    it('disables interactions when isLoading is true', () => {
<<<<<<< HEAD
        renderCanadaMap({
            isLoading: true
        });

        const clearButton = screen.getByText(/Clear Region/i);
=======
        render(<CanadaMap {...defaultProps} isLoading={true} />);

        const clearButton = screen.getByText('Clear Region');
>>>>>>> 83bfc51 (added heatmap)
        expect(clearButton).toBeDisabled();

        const ontarioPath = screen.getByLabelText(/Open scatterplot for Ontario/i);
        fireEvent.click(ontarioPath);

        expect(mockSetSelectedGeo).not.toHaveBeenCalled();
    });

<<<<<<< HEAD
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
=======
    it('handles keyboard interactions', () => {
        render(<CanadaMap {...defaultProps} />);

        const ontarioPath = screen.getByLabelText(/Open scatterplot for Ontario/i);
        fireEvent.keyDown(ontarioPath, { key: 'Enter' });
        fireEvent.keyDown(ontarioPath, { key: ' ' });
>>>>>>> 83bfc51 (added heatmap)

        expect(mockSetSelectedGeo).toHaveBeenNthCalledWith(1, 'Ontario');
        expect(mockSetSelectedGeo).toHaveBeenNthCalledWith(2, 'Ontario');
    });

<<<<<<< HEAD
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
=======
    it('shows province tooltip details on hover', () => {
        render(<CanadaMap {...defaultProps} />);

        fireEvent.mouseEnter(screen.getByLabelText(/Open scatterplot for Ontario/i), {
            clientX: 100,
            clientY: 120
        });

        expect(screen.getByRole('status')).toHaveTextContent('Ontario');
        expect(screen.getByRole('status')).toHaveTextContent('Total facilities:');
        expect(screen.getByRole('status')).toHaveTextContent('81.4%');
        expect(screen.getByRole('status')).toHaveTextContent('18.6%');
    });

    it('switches legend text when condition metric is selected', () => {
        render(<CanadaMap {...defaultProps} />);

        fireEvent.click(screen.getByRole('button', { name: /Condition/i }));

        expect(screen.getByText(/Red shows lower condition scores/i)).toBeInTheDocument();
    });

    it('uses neutral missing-data copy when a province has no summary', () => {
        render(<CanadaMap {...defaultProps} provinceSummaries={[]} />);

        fireEvent.mouseEnter(screen.getByLabelText(/Open scatterplot for Ontario/i), {
            clientX: 100,
            clientY: 120
        });

        expect(screen.getByText(/No data available for the current filter set/i)).toBeInTheDocument();
    });

    it('displays the selected region name and all-regions fallback', () => {
        const { rerender } = render(<CanadaMap {...defaultProps} selectedGeo="Ontario" />);
        expect(screen.getByText(/Selected region:/i)).toHaveTextContent('Ontario');

        rerender(<CanadaMap {...defaultProps} selectedGeo="" />);
        expect(screen.getByText(/Selected region:/i)).toHaveTextContent('All Regions');
>>>>>>> 83bfc51 (added heatmap)
    });
});