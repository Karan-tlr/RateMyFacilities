import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import axios from 'axios';

// Mock axios so the useScatterData hook doesn't make real calls
jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

// jsdom doesn't have ResizeObserver
class MockResizeObserver {
    observe = jest.fn();
    unobserve = jest.fn();
    disconnect = jest.fn();
}
(global as any).ResizeObserver = MockResizeObserver;

// Mock canvas context for ScatterPlotChart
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

import App from '../App';

describe('App', () => {
    beforeEach(() => {
        // Stub the three initial API calls that useScatterData makes on mount
        mockedAxios.get.mockImplementation((url: string) => {
            if (url.includes('/variables')) {
                return Promise.resolve({ data: { ref_date: 'Year', value_pct: 'Value (%)' } });
            }
            if (url.includes('/filters/geo')) {
                return Promise.resolve({ data: ['Ontario', 'Alberta'] });
            }
            if (url.includes('/filters/facility-type')) {
                return Promise.resolve({ data: ['Hospital', 'School'] });
            }
            if (url.includes('/points')) {
                return Promise.resolve({ data: [{ x: 2020, y: 14.3, geo: 'Ontario' }] });
            }
            return Promise.resolve({ data: {} });
        });
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('renders the header', async () => {
        render(<App />);
        expect(screen.getByText(/RateMy/i)).toBeInTheDocument();
    });

    it('renders the hero section', async () => {
        render(<App />);
        expect(screen.getByText(/Canadian Public Infrastructure Data/i)).toBeInTheDocument();
    });

    it('renders the page title text', async () => {
        render(<App />);
        expect(screen.getByText(/Conditions/i)).toBeInTheDocument();
    });
});
