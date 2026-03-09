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
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-md">
            <div className="flex items-center gap-3 mb-5 border-b border-gray-100 pb-3">
                <Filter className="w-6 h-6 text-black" />
                <h2 className="text-xl font-black text-black tracking-tight">Data Filters</h2>
            </div>

            <div className="space-y-5">
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Geography Region</label>
                    <select
                        className="w-full bg-[#f0f2f5] border-2 border-transparent text-black font-semibold rounded-xl focus:ring-0 focus:border-black block p-3.5 outline-none transition-all disabled:opacity-50 appearance-none cursor-pointer"
                        value={selectedGeo}
                        onChange={(e) => setSelectedGeo(e.target.value)}
                        disabled={isLoading}
                    >
                        <option value="" className="font-semibold">All Regions</option>
                        {geoFilters.map((geo) => (
                            <option key={`geo-${geo}`} value={geo} className="font-semibold">{geo}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Facility Type</label>
                    <select
                        className="w-full bg-[#f0f2f5] border-2 border-transparent text-black font-semibold rounded-xl focus:ring-0 focus:border-black block p-3.5 outline-none transition-all disabled:opacity-50 appearance-none cursor-pointer"
                        value={selectedFacilityType}
                        onChange={(e) => setSelectedFacilityType(e.target.value)}
                        disabled={isLoading}
                    >
                        <option value="" className="font-semibold">All Facility Types</option>
                        {facilityTypeFilters.map((type) => (
                            <option key={`fac-${type}`} value={type} className="font-semibold">{type}</option>
                        ))}
                    </select>
                </div>
            </div>
        </div>
    );
};

export default FilterPanel;
