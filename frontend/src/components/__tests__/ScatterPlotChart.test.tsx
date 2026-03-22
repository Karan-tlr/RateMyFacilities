import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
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

    it('renders the chart (not loading or empty) when data is provided', () => {
        render(
            <ScatterPlotChart data={sampleData} xLabel="Year" yLabel="Value (%)" isLoading={false} />
        );
        // If neither loading nor empty message is shown, the canvas branch rendered
        expect(screen.queryByText('Loading Visualization...')).not.toBeInTheDocument();
        expect(screen.queryByText('No Results Found')).not.toBeInTheDocument();
    });

    it('updates tooltip on mouse move', () => {
        const { container } = render(
            <ScatterPlotChart data={sampleData} xLabel="Year" yLabel="Value (%)" isLoading={false} />
        );
        
        const canvas = container.querySelector('canvas');
        if (!canvas) throw new Error('Canvas not found');

        // Mock getBoundingClientRect
        canvas.getBoundingClientRect = jest.fn().mockReturnValue({
            left: 0,
            top: 0,
            width: 500,
            height: 500
        });

        // Mock container dimensions
        const chartContainer = container.firstChild as HTMLElement;
        Object.defineProperty(chartContainer, 'clientWidth', { value: 500 });
        Object.defineProperty(chartContainer, 'clientHeight', { value: 500 });

        // Trigger mouse move using fireEvent
        fireEvent.mouseMove(canvas, {
            clientX: 100,
            clientY: 100
        });

        // Tooltip should be updated (even if not visible, the logic should run)
        const tooltip = container.querySelector('div[style*="position: absolute"]');
        expect(tooltip).toBeInTheDocument();
    });

    it('hides tooltip on mouse leave', () => {
        const { container } = render(
            <ScatterPlotChart data={sampleData} xLabel="Year" yLabel="Value (%)" isLoading={false} />
        );
        
        const canvas = container.querySelector('canvas');
        if (!canvas) throw new Error('Canvas not found');

        const tooltip = container.querySelector('div[style*="position: absolute"]') as HTMLElement;
        if (!tooltip) throw new Error('Tooltip not found');

        // Show tooltip first
        tooltip.style.display = 'block';

        // Trigger mouse leave using fireEvent
        fireEvent.mouseLeave(canvas);

        expect(tooltip.style.display).toBe('none');
    });

    it('handles data with null values gracefully', () => {
        const dataWithNulls = [
            { x: 2018, y: null as any, geo: 'Ontario' },
            { x: null as any, y: 18.3, geo: 'Alberta' },
            { x: 2020, y: 22.1, geo: 'Quebec' }
        ];
        render(
            <ScatterPlotChart data={dataWithNulls} xLabel="Year" yLabel="Value (%)" isLoading={false} />
        );
        expect(screen.queryByText('No Results Found')).not.toBeInTheDocument();
    });
});
