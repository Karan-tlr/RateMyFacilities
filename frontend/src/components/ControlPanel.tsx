import React from 'react';
import { SlidersHorizontal } from 'lucide-react';

interface ControlPanelProps {
    variables: Record<string, string>;
    xVar: string;
    setXVar: (v: string) => void;
    yVar: string;
    setYVar: (v: string) => void;
    selectedYear: string;
    setSelectedYear: (v: string) => void;
    isLoading: boolean;
}

const YEAR_OPTIONS = ['', '2016', '2018', '2020'];

const ControlPanel: React.FC<ControlPanelProps> = ({
    variables, xVar, setXVar, yVar, setYVar, selectedYear, setSelectedYear, isLoading
}) => {
    const varEntries = Object.entries(variables);

    return (
        <div className="bg-[#111111] border border-white/10 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4">
                <SlidersHorizontal className="w-4 h-4 text-[#00ff84]" />
                <h3 className="text-white font-bold text-sm uppercase tracking-wider">Chart Variables</h3>
            </div>
            <div className="space-y-3">
                <div>
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1.5">X-Axis</label>
                    <select
                        value={xVar}
                        onChange={(e) => setXVar(e.target.value)}
                        disabled={isLoading}
                        className="w-full bg-white/5 border border-white/10 text-white text-sm rounded-lg px-3 py-2.5 focus:outline-none focus:border-[#00ff84] focus:ring-1 focus:ring-[#00ff84] transition disabled:opacity-50 cursor-pointer"
                    >
                        {varEntries.map(([key, label]) => (
                            <option key={key} value={key} className="bg-[#111111]">{label}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1.5">Y-Axis</label>
                    <select
                        value={yVar}
                        onChange={(e) => setYVar(e.target.value)}
                        disabled={isLoading}
                        className="w-full bg-white/5 border border-white/10 text-white text-sm rounded-lg px-3 py-2.5 focus:outline-none focus:border-[#00ff84] focus:ring-1 focus:ring-[#00ff84] transition disabled:opacity-50 cursor-pointer"
                    >
                        {varEntries.map(([key, label]) => (
                            <option key={key} value={key} className="bg-[#111111]">{label}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1.5">
                        Year
                    </label>
                    <select
                        value={selectedYear}
                        onChange={(e) => setSelectedYear(e.target.value)}
                        disabled={isLoading}
                        className="w-full bg-white/5 border border-white/10 text-white text-sm rounded-lg px-3 py-2.5 focus:outline-none focus:border-[#00ff84] focus:ring-1 focus:ring-[#00ff84] transition disabled:opacity-50 cursor-pointer"
                    >
                        <option value="" className="bg-[#111111]">All Years</option>
                        {YEAR_OPTIONS.filter((year) => year !== '').map((year) => (
                            <option key={year} value={year} className="bg-[#111111]">
                                {year}
                            </option>
                        ))}
                    </select>
                </div>
            </div>
        </div>
    );
};

export default ControlPanel;
