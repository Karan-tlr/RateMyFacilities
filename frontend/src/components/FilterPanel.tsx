import React from 'react';
import { Filter } from 'lucide-react';

interface FilterPanelProps {
    geoFilters: string[];
    facilityTypeFilters: string[];
    selectedGeo: string;
    setSelectedGeo: (val: string) => void;
    selectedFacilityType: string;
    setSelectedFacilityType: (val: string) => void;
    isLoading: boolean;
}

const FilterPanel: React.FC<FilterPanelProps> = ({
    geoFilters,
    facilityTypeFilters,
    selectedGeo,
    setSelectedGeo,
    selectedFacilityType,
    setSelectedFacilityType,
    isLoading
}) => {
    return (
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm mt-4">
            <div className="flex items-center gap-2 mb-4">
                <Filter className="w-5 h-5 text-indigo-500" />
                <h2 className="text-lg font-semibold text-gray-800">Data Filters</h2>
            </div>

            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Geography Region</label>
                    <select
                        className="w-full bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-2.5 outline-none transition-all disabled:opacity-50"
                        value={selectedGeo}
                        onChange={(e) => setSelectedGeo(e.target.value)}
                        disabled={isLoading}
                    >
                        <option value="">All Regions</option>
                        {geoFilters.map((geo) => (
                            <option key={`geo-${geo}`} value={geo}>{geo}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Facility Type</label>
                    <select
                        className="w-full bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-2.5 outline-none transition-all disabled:opacity-50"
                        value={selectedFacilityType}
                        onChange={(e) => setSelectedFacilityType(e.target.value)}
                        disabled={isLoading}
                    >
                        <option value="">All Facility Types</option>
                        {facilityTypeFilters.map((type) => (
                            <option key={`fac-${type}`} value={type}>{type}</option>
                        ))}
                    </select>
                </div>
            </div>
        </div>
    );
};

export default FilterPanel;
