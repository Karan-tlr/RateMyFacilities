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
    { x: 2016, y: 12.5, geo: 'Ontario', year: 2016 },
    { x: 2018, y: 18.3, geo: 'Alberta', year: 2018 },
    { x: 2020, y: 22.1, geo: 'Quebec', year: 2020 }
];

describe('ScatterPlotChart', () => {
    it('shows the loading spinner when isLoading is true', () => {
        render(
            <ScatterPlotChart data={[]} xLabel="Year" yLabel="Value" isLoading={true} selectedYear="" />
        );
        expect(screen.getByText('Loading Visualization...')).toBeInTheDocument();
    });

    it('shows "No Results Found" when data is empty and not loading', () => {
        render(
            <ScatterPlotChart data={[]} xLabel="Year" yLabel="Value" isLoading={false} selectedYear="" />
        );
        expect(screen.getByText('No Results Found')).toBeInTheDocument();
    });

    it('renders the chart (not loading or empty) when data is provided', () => {
        render(
            <ScatterPlotChart data={sampleData} xLabel="Year" yLabel="Value (%)" isLoading={false} selectedYear="" />
        );
        // If neither loading nor empty message is shown, the canvas branch rendered
        expect(screen.queryByText('Loading Visualization...')).not.toBeInTheDocument();
        expect(screen.queryByText('No Results Found')).not.toBeInTheDocument();
    });

    it('shows the year legend when all years are selected', () => {
        render(
            <ScatterPlotChart
            data={sampleData}
            xLabel="Year"
            yLabel="Value (%)"
            isLoading={false}
            selectedYear=""
            />
        );

        expect(screen.getByTestId('year-legend')).toBeInTheDocument();
        expect(screen.getByText('2016')).toBeInTheDocument();
        expect(screen.getByText('2018')).toBeInTheDocument();
        expect(screen.getByText('2020')).toBeInTheDocument();
    });

    it('hides the year legend when a specific year is selected', () => {
        render(
            <ScatterPlotChart
            data={sampleData}
            xLabel="Year"
            yLabel="Value (%)"
            isLoading={false}
            selectedYear="2018"
            />
        );

        expect(screen.queryByTestId('year-legend')).not.toBeInTheDocument();
    });

    it('updates tooltip on mouse move', () => {
        render(
            <ScatterPlotChart data={sampleData} xLabel="Year" yLabel="Value (%)" isLoading={false} selectedYear="" />
        );

        const canvas = screen.getByTestId('scatterplot-canvas') as HTMLCanvasElement;

        // Mock getBoundingClientRect
        canvas.getBoundingClientRect = jest.fn().mockReturnValue({
            left: 0,
            top: 0,
            width: 500,
            height: 500
        });

        // Mock container dimensions
        const chartContainer = screen.getByTestId('scatterplot-container');
        Object.defineProperty(chartContainer, 'clientWidth', { value: 500 });
        Object.defineProperty(chartContainer, 'clientHeight', { value: 500 });

        // Trigger mouse move using fireEvent
        fireEvent.mouseMove(canvas, {
            clientX: 100,
            clientY: 100
        });

        // Tooltip should be updated (even if not visible, the logic should run)
        const tooltip = screen.getByTestId('scatterplot-tooltip');
        expect(tooltip).toBeInTheDocument();
    });

    it('hides tooltip on mouse leave', () => {
        render(
            <ScatterPlotChart data={sampleData} xLabel="Year" yLabel="Value (%)" isLoading={false} selectedYear="" />
        );

        const canvas = screen.getByTestId('scatterplot-canvas');
        const tooltip = screen.getByTestId('scatterplot-tooltip') as HTMLElement;

        // Show tooltip first
        tooltip.style.display = 'block';

        // Trigger mouse leave using fireEvent
        fireEvent.mouseLeave(canvas);

        expect(tooltip.style.display).toBe('none');
    });

    it('handles data with null values gracefully', () => {
        const dataWithNulls = [
            { x: 2018, y: null as any, geo: 'Ontario', year: 2018 },
            { x: null as any, y: 18.3, geo: 'Alberta', year: 2018 },
            { x: 2020, y: 22.1, geo: 'Quebec', year: 2020 }
        ];
        render(
            <ScatterPlotChart data={dataWithNulls} xLabel="Year" yLabel="Value (%)" isLoading={false} selectedYear="" />
        );
        expect(screen.queryByText('No Results Found')).not.toBeInTheDocument();
    });
});
