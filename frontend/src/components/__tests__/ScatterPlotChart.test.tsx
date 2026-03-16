import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ScatterPlotChart from '../ScatterPlotChart';

// jsdom doesn't have ResizeObserver, so we stub it out
class MockResizeObserver {
    observe = jest.fn();
    unobserve = jest.fn();
    disconnect = jest.fn();
}
(global as any).ResizeObserver = MockResizeObserver;

// Canvas getContext isn't available in jsdom, so we mock it
beforeAll(() => {
    HTMLCanvasElement.prototype.getContext = jest.fn().mockReturnValue({
        clearRect: jest.fn(),
        beginPath: jest.fn(),
        moveTo: jest.fn(),
        lineTo: jest.fn(),
        stroke: jest.fn(),
        arc: jest.fn(),
        fill: jest.fn(),
        fillText: jest.fn(),
        save: jest.fn(),
        restore: jest.fn(),
        translate: jest.fn(),
        rotate: jest.fn(),
    });
});

const sampleData = [
    { x: 2018, y: 12.5, geo: 'Ontario' },
    { x: 2019, y: 18.3, geo: 'Alberta' },
    { x: 2020, y: 22.1, geo: 'Quebec' }
];

describe('ScatterPlotChart', () => {
    it('shows the loading spinner when isLoading is true', () => {
        render(
            <ScatterPlotChart data={[]} xLabel="Year" yLabel="Value" isLoading={true} />
        );
        expect(screen.getByText('Loading Visualization...')).toBeInTheDocument();
    });

    it('shows "No Results Found" when data is empty and not loading', () => {
        render(
            <ScatterPlotChart data={[]} xLabel="Year" yLabel="Value" isLoading={false} />
        );
        expect(screen.getByText('No Results Found')).toBeInTheDocument();
    });

    it('renders a canvas when data is provided', () => {
        const { container } = render(
            <ScatterPlotChart data={sampleData} xLabel="Year" yLabel="Value (%)" isLoading={false} />
        );
        const canvas = container.querySelector('canvas');
        expect(canvas).toBeInTheDocument();
    });

    it('does not show loading or empty message when data is present', () => {
        render(
            <ScatterPlotChart data={sampleData} xLabel="Year" yLabel="Value (%)" isLoading={false} />
        );
        expect(screen.queryByText('Loading Visualization...')).not.toBeInTheDocument();
        expect(screen.queryByText('No Results Found')).not.toBeInTheDocument();
    });
});
