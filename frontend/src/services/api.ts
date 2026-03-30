import axios from 'axios';

// By default in a CRA app using the proxy field in package.json or setupProxy.js,
// requests to /api will be routed automatically. Here we define the base endpoint.
const API_BASE = '/api/scatterplot';

export interface ScatterPoint {
    id?: number;
    x: number;
    y: number;
    geo: string;
    year: number;
    facilityType?: string;
    status?: string;
}

export interface ProvinceSummary {
    geo: string;
    totalFacilities: number;
    accessiblePct: number;
    poorConditionPct: number;
    conditionScore: number;
}

export interface DashboardSummary {
    totalFacilities: number;
    accessiblePct: number;
    poorConditionPct: number;
}

export const fetchVariables = async (): Promise<Record<string, string>> => {
    try {
        const response = await axios.get<Record<string, string>>(`${API_BASE}/variables`);
        return response.data;
    } catch (error) {
        console.error('Failed to fetch variables', error);
        throw error;
    }
};

export const fetchGeoFilters = async (): Promise<string[]> => {
    try {
        const response = await axios.get<string[]>(`${API_BASE}/filters/geo`);
        return response.data;
    } catch (error) {
        console.error('Failed to fetch geo filters', error);
        throw error;
    }
};

export const fetchFacilityTypeFilters = async (): Promise<string[]> => {
    try {
        const response = await axios.get<string[]>(`${API_BASE}/filters/facility-type`);
        return response.data;
    } catch (error) {
        console.error('Failed to fetch facility type filters', error);
        throw error;
    }
};

export const fetchScatterPoints = async (
    xVar: string = 'ref_date',
    yVar: string = 'value_pct',
    geoFilter?: string,
    facilityTypeFilter?: string,
    yearFilter?: number
): Promise<ScatterPoint[]> => {
    try {
        const params: Record<string, string | number> = { x: xVar, y: yVar };
        if (geoFilter) params.geo = geoFilter;
        if (facilityTypeFilter) params.facilityType = facilityTypeFilter;
        if (yearFilter !== undefined) params.year = yearFilter;

        const response = await axios.get<ScatterPoint[]>(`${API_BASE}/points`, { params });
        return response.data;
    } catch (error) {
        console.error('Failed to fetch scatter points', error);
        throw error;
    }
};

export const fetchProvinceSummaries = async (
    geoFilter?: string,
    facilityTypeFilter?: string
): Promise<ProvinceSummary[]> => {
    try {
        const params: Record<string, string> = {};
        if (geoFilter) params.geo = geoFilter;
        if (facilityTypeFilter) params.facilityType = facilityTypeFilter;

        const response = await axios.get<ProvinceSummary[]>('/api/provinces/summary', { params });
        return response.data;
    } catch (error) {
        console.error('Failed to fetch province summaries', error);
        throw error;
    }
};

export const fetchDashboardSummary = async (
    geoFilter?: string,
    facilityTypeFilter?: string
): Promise<DashboardSummary> => {
    try {
        const params: Record<string, string> = {};
        if (geoFilter) params.geo = geoFilter;
        if (facilityTypeFilter) params.facilityType = facilityTypeFilter;

        const response = await axios.get<DashboardSummary>('/api/dashboard/summary', { params });
        return response.data;
    } catch (error) {
        console.error('Failed to fetch dashboard summary', error);
        throw error;
    }
};
