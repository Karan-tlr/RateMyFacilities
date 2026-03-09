import { useState, useEffect, useCallback } from 'react';
import {
    fetchVariables,
    fetchGeoFilters,
    fetchFacilityTypeFilters,
    fetchScatterPoints,
    ScatterPoint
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

    // Primary Data State
    const [points, setPoints] = useState<ScatterPoint[]>([]);

    // Loading and Error State
    const [isLoadingFilters, setIsLoadingFilters] = useState<boolean>(true);
    const [isLoadingPoints, setIsLoadingPoints] = useState<boolean>(true);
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
                selectedFacilityType || undefined
            );
            setPoints(data);
        } catch (e) {
            setError('Failed to fetch scatterplot data.');
        } finally {
            setIsLoadingPoints(false);
        }
    }, [xVar, yVar, selectedGeo, selectedFacilityType]);

    useEffect(() => {
        loadPoints();
    }, [loadPoints]);

    return {
        // Data
        variables,
        geoFilters,
        facilityTypeFilters,
        points,
        // Selections
        xVar, setXVar,
        yVar, setYVar,
        selectedGeo, setSelectedGeo,
        selectedFacilityType, setSelectedFacilityType,
        // Status
        isLoadingFilters,
        isLoadingPoints,
        error
    };
};
