import React from 'react';
import { Filter } from 'lucide-react';

interface FilterPanelProps {
    geoFilters: string[];
    facilityTypeFilters: string[];
    selectedGeo: string;
    setSelectedGeo: (v: string) => void;
    selectedFacilityType: string;
    setSelectedFacilityType: (v: string) => void;
    isLoading: boolean;
}

const FilterPanel: React.FC<FilterPanelProps> = ({
    geoFilters, facilityTypeFilters,
    selectedGeo, setSelectedGeo,
    selectedFacilityType, setSelectedFacilityType,
    isLoading
}) => {
    return (
        <div className="bg-[#111111] border border-white/10 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4">
                <Filter className="w-4 h-4 text-[#00ff84]" />
                <h3 className="text-white font-bold text-sm uppercase tracking-wider">Data Filters</h3>
            </div>
            <div className="space-y-3">
                <div>
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1.5">Geography Region</label>
                    <select
                        value={selectedGeo}
                        onChange={(e) => setSelectedGeo(e.target.value)}
                        disabled={isLoading}
                        className="w-full bg-white/5 border border-white/10 text-white text-sm rounded-lg px-3 py-2.5 focus:outline-none focus:border-[#00ff84] focus:ring-1 focus:ring-[#00ff84] transition disabled:opacity-50 cursor-pointer"
                    >
                        <option value="" className="bg-[#111111]">All Regions</option>
                        {geoFilters.map((geo) => (
                            <option key={geo} value={geo} className="bg-[#111111]">{geo}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1.5">Facility Type</label>
                    <select
                        value={selectedFacilityType}
                        onChange={(e) => setSelectedFacilityType(e.target.value)}
                        disabled={isLoading}
                        className="w-full bg-white/5 border border-white/10 text-white text-sm rounded-lg px-3 py-2.5 focus:outline-none focus:border-[#00ff84] focus:ring-1 focus:ring-[#00ff84] transition disabled:opacity-50 cursor-pointer"
                    >
                        <option value="" className="bg-[#111111]">All Facility Types</option>
                        {facilityTypeFilters.map((type) => (
                            <option key={type} value={type} className="bg-[#111111]">{type}</option>
                        ))}
                    </select>
                </div>
            </div>
        </div>
    );
};

export default FilterPanel;
