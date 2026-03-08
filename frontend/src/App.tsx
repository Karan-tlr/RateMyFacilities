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
        <div className="min-h-screen flex flex-col bg-gray-50">
            <Header />
            <main className="flex-1 max-w-[1600px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">

                {error && (
                    <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg">
                        <div className="flex">
                            <div className="flex-shrink-0">
                                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <div className="ml-3">
                                <p className="text-sm text-red-700 font-medium">{error}</p>
                            </div>
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
                    {/* Sidebar Configuration */}
                    <div className="lg:col-span-1 space-y-4 sticky top-24">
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

                    {/* Main Chart Area */}
                    <div className="lg:col-span-3">
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col h-full min-h-[650px]">
                            <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
                                <div>
                                    <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Facilities Overview</h1>
                                    <p className="text-gray-500 mt-1">
                                        Visualizing `{variables[yVar] || 'Value'}` against `{variables[xVar] || 'Date'}`
                                    </p>
                                </div>
                                <div className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium">
                                    {points.length} Data Points
                                </div>
                            </div>

                            <div className="flex-1 w-full bg-gray-50/50 rounded-lg border border-gray-100 p-2">
                                <ScatterPlotChart
                                    data={points}
                                    xLabel={variables[xVar] || xVar}
                                    yLabel={variables[yVar] || yVar}
                                    isLoading={isLoadingPoints}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default App;