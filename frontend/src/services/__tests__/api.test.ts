import axios from 'axios';
import {
    fetchVariables,
    fetchGeoFilters,
    fetchFacilityTypeFilters,
    fetchScatterPoints,
    fetchProvinceSummaries
} from '../api';

// Mock axios so we don't make real HTTP calls
jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('API service', () => {
    let consoleErrorSpy: jest.SpyInstance;

    beforeEach(() => {
        consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    });

    afterEach(() => {
        consoleErrorSpy.mockRestore();
        jest.clearAllMocks();
    });

    // --- fetchVariables ---
    it('fetchVariables returns the data from the backend', async () => {
        const mockVars = { ref_date: 'Year', value_pct: 'Value (%)' };
        mockedAxios.get.mockResolvedValueOnce({ data: mockVars });

        const result = await fetchVariables();

        expect(mockedAxios.get).toHaveBeenCalledWith('/api/scatterplot/variables');
        expect(result).toEqual(mockVars);
    });

    it('fetchVariables throws when the request fails', async () => {
        mockedAxios.get.mockRejectedValueOnce(new Error('Network error'));

        await expect(fetchVariables()).rejects.toThrow('Network error');
    });

    // --- fetchGeoFilters ---
    it('fetchGeoFilters returns a list of regions', async () => {
        const mockGeos = ['Ontario', 'Alberta', 'Quebec'];
        mockedAxios.get.mockResolvedValueOnce({ data: mockGeos });

        const result = await fetchGeoFilters();

        expect(mockedAxios.get).toHaveBeenCalledWith('/api/scatterplot/filters/geo');
        expect(result).toEqual(mockGeos);
    });

    it('fetchGeoFilters throws on failure', async () => {
        mockedAxios.get.mockRejectedValueOnce(new Error('Server down'));

        await expect(fetchGeoFilters()).rejects.toThrow('Server down');
    });

    // --- fetchFacilityTypeFilters ---
    it('fetchFacilityTypeFilters returns facility types', async () => {
        const mockTypes = ['Hospital', 'School'];
        mockedAxios.get.mockResolvedValueOnce({ data: mockTypes });

        const result = await fetchFacilityTypeFilters();

        expect(mockedAxios.get).toHaveBeenCalledWith('/api/scatterplot/filters/facility-type');
        expect(result).toEqual(mockTypes);
    });

    it('fetchFacilityTypeFilters throws on failure', async () => {
        mockedAxios.get.mockRejectedValueOnce(new Error('timeout'));

        await expect(fetchFacilityTypeFilters()).rejects.toThrow('timeout');
    });

    // --- fetchScatterPoints ---
    it('fetchScatterPoints sends default params when no filters given', async () => {
        const mockPoints = [{ x: 2020, y: 14.3, geo: 'Ontario' }];
        mockedAxios.get.mockResolvedValueOnce({ data: mockPoints });

        const result = await fetchScatterPoints();

        expect(mockedAxios.get).toHaveBeenCalledWith('/api/scatterplot/points', {
            params: { x: 'ref_date', y: 'value_pct' }
        });
        expect(result).toEqual(mockPoints);
    });

    it('fetchScatterPoints includes geo filter when provided', async () => {
        mockedAxios.get.mockResolvedValueOnce({ data: [] });

        await fetchScatterPoints('ref_date', 'value_pct', 'Ontario');

        expect(mockedAxios.get).toHaveBeenCalledWith('/api/scatterplot/points', {
            params: { x: 'ref_date', y: 'value_pct', geo: 'Ontario' }
        });
    });

    it('fetchScatterPoints includes both filters when provided', async () => {
        mockedAxios.get.mockResolvedValueOnce({ data: [] });

        await fetchScatterPoints('ref_date', 'value_pct', 'Ontario', 'Hospital');

        expect(mockedAxios.get).toHaveBeenCalledWith('/api/scatterplot/points', {
            params: { x: 'ref_date', y: 'value_pct', geo: 'Ontario', facilityType: 'Hospital' }
        });
    });

    it('fetchScatterPoints throws on failure', async () => {
        mockedAxios.get.mockRejectedValueOnce(new Error('bad request'));

        await expect(fetchScatterPoints()).rejects.toThrow('bad request');
    });

    it('fetchProvinceSummaries sends filters when provided', async () => {
        mockedAxios.get.mockResolvedValueOnce({ data: [] });

        await fetchProvinceSummaries('Ontario', 'Hospital');

        expect(mockedAxios.get).toHaveBeenCalledWith('/api/provinces/summary', {
            params: { geo: 'Ontario', facilityType: 'Hospital' }
        });
    });

    it('fetchProvinceSummaries omits empty filters', async () => {
        mockedAxios.get.mockResolvedValueOnce({ data: [] });

        await fetchProvinceSummaries();

        expect(mockedAxios.get).toHaveBeenCalledWith('/api/provinces/summary', {
            params: {}
        });
    });
});
