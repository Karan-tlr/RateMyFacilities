import { useState, useEffect, useCallback } from 'react';
import {
    fetchVariables,
    fetchGeoFilters,
    fetchFacilityTypeFilters,
    fetchScatterPoints,
    fetchProvinceSummaries,
    fetchDashboardSummary,
    ProvinceSummary,
    ScatterPoint,
    DashboardSummary
} from '../services/api';

export const useScatterData = () => {
    // Dropdown Data State
    const [variables, setVariables] = useState<Record<string, string>>({});
    const [geoFilters, setGeoFilters] = useState<string[]>([]);
    const [facilityTypeFilters, setFacilityTypeFilters] = useState<string[]>([]);

    // Selection State
    const [xVar, setXVar] = useState<string>('ref_date');
    const [yVar, setYVar] = useState<string>('value_pct');
    const [selectedGeo, setSelectedGeo] = useState<string>('');
    const [selectedFacilityType, setSelectedFacilityType] = useState<string>('');
    const [selectedYear, setSelectedYear] = useState<string>('');

    // Primary Data State
    const [points, setPoints] = useState<ScatterPoint[]>([]);
    const [provinceSummaries, setProvinceSummaries] = useState<ProvinceSummary[]>([]);
    const [dashboardSummary, setDashboardSummary] = useState<DashboardSummary | null>(null);

    // Loading and Error State
    const [isLoadingFilters, setIsLoadingFilters] = useState<boolean>(true);
    const [isLoadingPoints, setIsLoadingPoints] = useState<boolean>(true);
    const [isLoadingProvinceSummaries, setIsLoadingProvinceSummaries] = useState<boolean>(true);
    const [isLoadingDashboard, setIsLoadingDashboard] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    // Initial load of dropdowns/options
    useEffect(() => {
        const loadInitialData = async () => {
            setIsLoadingFilters(true);
            try {
                const [vars, geos, facilities] = await Promise.all([
                    fetchVariables(),
                    fetchGeoFilters(),
                    fetchFacilityTypeFilters()
                ]);
                setVariables(vars);
                setGeoFilters(geos);
                setFacilityTypeFilters(facilities);
            } catch (e) {
                setError('Failed to load filter options. Is the backend running?');
            } finally {
                setIsLoadingFilters(false);
            }
        };

        loadInitialData();
    }, []);

    // Load points whenever inputs change
    const loadPoints = useCallback(async () => {
        setIsLoadingPoints(true);
        setError(null);
        try {
            const data = await fetchScatterPoints(
                xVar,
                yVar,
                selectedGeo || undefined,
                selectedFacilityType || undefined,
                selectedYear ? Number(selectedYear) : undefined
            );
            setPoints(data);
        } catch (e) {
            setError('Failed to fetch scatterplot data.');
        } finally {
            setIsLoadingPoints(false);
        }
    }, [xVar, yVar, selectedGeo, selectedFacilityType, selectedYear]);

    useEffect(() => {
        loadPoints();
    }, [loadPoints]);

    const loadProvinceSummaries = useCallback(async () => {
        setIsLoadingProvinceSummaries(true);
        try {
            const data = await fetchProvinceSummaries(
                selectedGeo || undefined,
                selectedFacilityType || undefined
            );
            setProvinceSummaries(data);
        } catch (e) {
            setError((currentError) => currentError || 'Failed to fetch province heatmap data.');
        } finally {
            setIsLoadingProvinceSummaries(false);
        }
    }, [selectedGeo, selectedFacilityType]);

    useEffect(() => {
        loadProvinceSummaries();
    }, [loadProvinceSummaries]);

    const loadDashboardSummary = useCallback(async () => {
        setIsLoadingDashboard(true);
        try {
            const data = await fetchDashboardSummary(
                selectedGeo || undefined,
                selectedFacilityType || undefined
            );
            setDashboardSummary(data);
        } catch (e) {
            setError((currentError) => currentError || 'Failed to fetch dashboard summary.');
        } finally {
            setIsLoadingDashboard(false);
        }
    }, [selectedGeo, selectedFacilityType]);

    useEffect(() => {
        loadDashboardSummary();
    }, [loadDashboardSummary]);

    return {
        // Data
        variables,
        geoFilters,
        facilityTypeFilters,
        points,
        provinceSummaries,
        dashboardSummary,
        // Selections
        xVar, setXVar,
        yVar, setYVar,
        selectedGeo, setSelectedGeo,
        selectedFacilityType, setSelectedFacilityType,
        selectedYear, setSelectedYear,
        // Status
        isLoadingFilters,
        isLoadingPoints,
        isLoadingProvinceSummaries,
        isLoadingDashboard,
        error
    };
};
