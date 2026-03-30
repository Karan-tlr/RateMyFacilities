import React, { useCallback, useRef } from 'react';
import './index.css';
import Header from './components/Header';
import DashboardSummary from './components/DashboardSummary';
import ControlPanel from './components/ControlPanel';
import FilterPanel from './components/FilterPanel';
import ScatterPlotChart from './components/ScatterPlotChart';
import CanadaMap from './components/CanadaMap';
import { useScatterData } from './hooks/useScatterData';

const App: React.FC = () => {
    const scatterplotSectionRef = useRef<HTMLDivElement>(null);
    const {
        variables, geoFilters, facilityTypeFilters, points, provinceSummaries,
        dashboardSummary,
        xVar, setXVar, yVar, setYVar,
        selectedGeo, setSelectedGeo, selectedFacilityType, setSelectedFacilityType,
        selectedYear, setSelectedYear,
        isLoadingFilters, isLoadingPoints, isLoadingProvinceSummaries, isLoadingDashboard, error
    } = useScatterData();

    const handleRegionSelect = useCallback(() => {
        window.requestAnimationFrame(() => {
            const scatterplotSection = scatterplotSectionRef.current;
            if (!scatterplotSection) {
                return;
            }

            scatterplotSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            scatterplotSection.focus({ preventScroll: true });
        });
    }, []);

    return (
        <div className="min-h-screen flex flex-col bg-[#0a0a0a] font-sans">
            <Header />

            {/* Hero */}
            <div className="bg-black px-6 pt-14 pb-20 text-center">
                <span className="inline-block bg-[#00ff8422] text-[#00ff84] text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-5 border border-[#00ff8440]">
                    Canadian Public Infrastructure Data
                </span>
                <h1 className="text-5xl md:text-6xl font-black text-white mb-4 leading-tight tracking-tight">
                    Explore Facility<br />
                    <span className="text-[#00ff84]">Conditions</span> Across Canada
                </h1>
                <p className="text-lg text-gray-400 max-w-xl mx-auto">
                    Visualize, filter, and analyze public infrastructure data from Statistics Canada.
                </p>
            </div>

            {/* Main content card */}
            <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 -mt-8 pb-16 relative z-10">

                <DashboardSummary 
                    data={dashboardSummary}
                    isLoading={isLoadingDashboard}
                />

                {error && (
                    <div className="mb-6 bg-red-500/10 border border-red-500/30 p-4 rounded-xl">
                        <p className="text-sm text-red-400 font-bold">{error}</p>
                    </div>
                )}

                {/* Filter row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <ControlPanel
                        variables={variables}
                        xVar={xVar}
                        setXVar={setXVar}
                        yVar={yVar}
                        setYVar={setYVar}
                        selectedYear={selectedYear}
                        setSelectedYear={setSelectedYear}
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

                <CanadaMap
                    geoFilters={geoFilters}
                    provinceSummaries={provinceSummaries}
                    selectedGeo={selectedGeo}
                    setSelectedGeo={setSelectedGeo}
                    onRegionSelect={handleRegionSelect}
                    isLoading={isLoadingFilters || isLoadingProvinceSummaries}
                />

                {/* Chart card */}
                <div
                    ref={scatterplotSectionRef}
                    className={`bg-[#111111] rounded-2xl border p-6 outline-none scroll-mt-24 ${
                        selectedGeo ? 'border-[#00ff84]/60 ring-1 ring-[#00ff84]/30' : 'border-white/10'
                    }`}
                    aria-label="Scatterplot results"
                    tabIndex={-1}
                >
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h2 className="text-xl font-black text-white">Facility Visualization</h2>
                            <p className="text-gray-500 text-sm mt-0.5">
                                {selectedGeo
                                    ? `Scatterplot for ${selectedGeo}${selectedYear ? ` (${selectedYear})` : ''}`
                                    : `Scatterplot of selected variables${selectedYear ? ` (${selectedYear})` : ''}`}
                            </p>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-[#00ff84] animate-pulse"></div>
                            <span className="bg-white/10 text-white px-4 py-1.5 rounded-full text-sm font-bold tracking-wide">
                                {points.length.toLocaleString()} Results
                            </span>
                        </div>
                    </div>

                    <div className="w-full">
                        <ScatterPlotChart
                            data={points}
                            xLabel={variables[xVar] || xVar}
                            yLabel={variables[yVar] || yVar}
                            isLoading={isLoadingPoints}
                            selectedYear={selectedYear}
                        />
                    </div>
                </div>
            </main>
        </div>
    );
};

export default App;
