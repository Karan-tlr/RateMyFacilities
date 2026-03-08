import React from 'react';
import './index.css';
import Header from './components/Header';
import ControlPanel from './components/ControlPanel';
import FilterPanel from './components/FilterPanel';
import ScatterPlotChart from './components/ScatterPlotChart';
import { useScatterData } from './hooks/useScatterData';

const App: React.FC = () => {
    const {
        variables, geoFilters, facilityTypeFilters, points,
        xVar, setXVar, yVar, setYVar,
        selectedGeo, setSelectedGeo, selectedFacilityType, setSelectedFacilityType,
        isLoadingFilters, isLoadingPoints, error
    } = useScatterData();

    return (
        <div className="min-h-screen flex flex-col bg-[#f0f2f5] font-sans">
            <Header />

            {/* Hero Section */}
            <div className="bg-black py-16 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
                        Find What To <span className="text-[#00ff84]">Explore</span>
                    </h1>
                    <p className="text-xl text-gray-300 font-medium">Search for facilities across Canada instantly.</p>
                </div>
            </div>

            <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 py-8 -mt-8 relative z-10">

                {error && (
                    <div className="mb-6 bg-red-50 border border-red-200 p-4 rounded-lg">
                        <p className="text-sm text-red-700 font-bold">{error}</p>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    <ControlPanel
                        variables={variables}
                        xVar={xVar} setXVar={setXVar}
                        yVar={yVar} setYVar={setYVar}
                        isLoading={isLoadingFilters}
                    />
                    <FilterPanel
                        geoFilters={geoFilters}
                        facilityTypeFilters={facilityTypeFilters}
                        selectedGeo={selectedGeo} setSelectedGeo={setSelectedGeo}
                        selectedFacilityType={selectedFacilityType} setSelectedFacilityType={setSelectedFacilityType}
                        isLoading={isLoadingFilters}
                    />
                </div>

                <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 flex flex-col min-h-[600px]">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-black text-black">Facility Visualization</h2>
                        <div className="bg-black text-white px-4 py-1.5 rounded-full text-sm font-bold tracking-wide shadow-sm">
                            {points.length} Results
                        </div>
                    </div>

                    <div className="flex-1 w-full bg-white rounded-lg p-2">
                        <ScatterPlotChart
                            data={points}
                            xLabel={variables[xVar] || xVar}
                            yLabel={variables[yVar] || yVar}
                            isLoading={isLoadingPoints}
                        />
                    </div>
                </div>
            </main>
        </div>
    );
};

export default App;