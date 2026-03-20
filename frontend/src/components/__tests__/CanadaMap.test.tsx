import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import CanadaMap from '../CanadaMap';

const defaultProps = {
    geoFilters: ['Ontario', 'Alberta'],
    provinceSummaries: [
        { geo: 'Ontario', totalFacilities: 12, accessiblePct: 81.4, poorConditionPct: 18.6, conditionScore: 3.9 },
        { geo: 'Alberta', totalFacilities: 8, accessiblePct: 62.5, poorConditionPct: 37.5, conditionScore: 2.7 }
    ],
    selectedGeo: '',
    setSelectedGeo: jest.fn(),
    onRegionSelect: jest.fn(),
    isLoading: false
};

describe('CanadaMap', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('renders accessibility legend by default', () => {
        render(<CanadaMap {...defaultProps} />);

        expect(screen.getByText(/Provincial Accessibility Heatmap/i)).toBeInTheDocument();
        expect(screen.getByText(/Blue shows higher accessible share/i)).toBeInTheDocument();
    });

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
        render(
            <CanadaMap
                {...defaultProps}
                provinceSummaries={[]}
            />
        );

        fireEvent.mouseEnter(screen.getByLabelText(/Open scatterplot for Ontario/i), {
            clientX: 100,
            clientY: 120
        });

        expect(screen.getByText(/No data available for the current filter set/i)).toBeInTheDocument();
    });
});
