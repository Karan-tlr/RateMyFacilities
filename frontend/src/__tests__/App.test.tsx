import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import axios from 'axios';
import App from '../App';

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

describe('App', () => {
    beforeEach(() => {
        // Stub the API calls that useScatterData makes on mount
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
            if (url.includes('/provinces/summary')) {
                return Promise.resolve({
                    data: [{ geo: 'Ontario', totalFacilities: 12, accessiblePct: 81.4, poorConditionPct: 18.6, conditionScore: 3.9 }]
                });
            }
            if (url.includes('/dashboard/summary')) {
                return Promise.resolve({
                    data: { totalFacilities: 120, accessiblePct: 75.5, poorConditionPct: 24.5 }
                });
            }
            return Promise.resolve({ data: {} });
        });
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('renders the header', async () => {
        render(<App />);
        await screen.findByText(/Results/i);
        expect(screen.getByText(/RateMy/i)).toBeInTheDocument();
    });

    it('renders the hero section', async () => {
        render(<App />);
        await screen.findByText(/Results/i);
        expect(screen.getByText(/Canadian Public Infrastructure Data/i)).toBeInTheDocument();
    });

    it('renders the page title text', async () => {
        render(<App />);
        await screen.findByText(/Results/i);
        expect(screen.getByText(/Conditions/i)).toBeInTheDocument();
    });
});
