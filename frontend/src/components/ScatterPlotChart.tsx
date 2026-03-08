import React from 'react';
import {
    ScatterChart,
    Scatter,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    ZAxis
} from 'recharts';
import { ScatterPoint } from '../services/api';

interface ScatterPlotChartProps {
    data: ScatterPoint[];
    xLabel: string;
    yLabel: string;
    isLoading: boolean;
}

const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
        const data = payload[0].payload as ScatterPoint;
        return (
            <div className="bg-white p-3 border border-gray-200 shadow-lg rounded-lg max-w-xs">
                <p className="font-semibold text-gray-800 border-b border-gray-100 pb-2 mb-2">Facility Details</p>
                <div className="text-sm text-gray-600 space-y-1">
                    <p><span className="font-medium text-gray-800">Region:</span> {data.geo}</p>
                    {data.facilityType && <p><span className="font-medium text-gray-800">Type:</span> {data.facilityType}</p>}
                    <p><span className="font-medium text-gray-800">X-Axis Value:</span> {data.x}</p>
                    <p><span className="font-medium text-gray-800">Y-Axis Value:</span> {data.y ? `${data.y}%` : 'N/A'}</p>
                    {data.status && <p><span className="font-medium text-gray-800">Status:</span> {data.status}</p>}
                </div>
            </div>
        );
    }
    return null;
};

const ScatterPlotChart: React.FC<ScatterPlotChartProps> = ({ data, xLabel, yLabel, isLoading }) => {
    if (isLoading) {
        return (
            <div className="h-full w-full flex items-center justify-center min-h-[400px]">
                <div className="flex flex-col items-center gap-3">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
                    <p className="text-gray-500 font-medium animate-pulse">Loading Visualization...</p>
                </div>
            </div>
        );
    }

    if (!data || data.length === 0) {
        return (
            <div className="h-full w-full flex items-center justify-center min-h-[400px]">
                <div className="text-center">
                    <div className="bg-gray-50 rounded-full p-4 inline-block mb-3">
                        <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                        </svg>
                    </div>
                    <h3 className="text-gray-900 font-medium text-lg">No Results Found</h3>
                    <p className="text-gray-500">Try adjusting your variables or filters.</p>
                </div>
            </div>
        );
    }

    const validData = data.filter((d) => d.x != null && d.y != null);

    if (validData.length === 0) {
        return (
            <div className="h-full w-full flex items-center justify-center min-h-[400px]">
                <div className="text-center">
                    <p className="text-gray-500 font-medium">No plottable data elements exist in this selection.</p>
                </div>
            </div>
        );
    }

    // Determine the data keys dynamically based on selected variables (simplification since actual backend might return standard fields for the axes)
    // The backend endpoint accepts X and Y var names but returns a standard ScatterPointDTO. We map simple 'valuePct' vs 'referenceDate' for demo.
    return (
        <div className="h-[500px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
                <ScatterChart data={validData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis
                        type="number"
                        dataKey="x"
                        name={xLabel}
                        domain={['auto', 'auto']}
                        tick={{ fill: '#6b7280', fontSize: 12 }}
                        tickLine={{ stroke: '#e5e7eb' }}
                        axisLine={{ stroke: '#e5e7eb' }}
                        label={{ value: xLabel, position: 'insideBottom', offset: -10, fill: '#4b5563', fontSize: 14, fontWeight: 500 }}
                    />
                    <YAxis
                        type="number"
                        dataKey="y"
                        name={yLabel}
                        domain={['auto', 'auto']}
                        tick={{ fill: '#6b7280', fontSize: 12 }}
                        tickLine={{ stroke: '#e5e7eb' }}
                        axisLine={{ stroke: '#e5e7eb' }}
                        label={{ value: yLabel, angle: -90, position: 'insideLeft', offset: 10, fill: '#4b5563', fontSize: 14, fontWeight: 500 }}
                    />
                    <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3' }} />
                    <Scatter
                        name="Facilities"
                        data={validData}
                        fill="#6366f1" // indigo-500
                        fillOpacity={0.6}
                        stroke="#4f46e5" // indigo-600
                        strokeWidth={1}
                        className="transition-all duration-300 hover:fillOpacity-100"
                    />
                </ScatterChart>
            </ResponsiveContainer>
        </div>
    );
};

export default ScatterPlotChart;
