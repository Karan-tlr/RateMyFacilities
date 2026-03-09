import React from 'react';
import { Settings2 } from 'lucide-react';

interface ControlPanelProps {
    variables: Record<string, string>;
    xVar: string;
    setXVar: (val: string) => void;
    yVar: string;
    setYVar: (val: string) => void;
    isLoading: boolean;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
    variables,
    xVar,
    setXVar,
    yVar,
    setYVar,
    isLoading
}) => {
    return (
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-md">
            <div className="flex items-center gap-3 mb-5 border-b border-gray-100 pb-3">
                <Settings2 className="w-6 h-6 text-black" />
                <h2 className="text-xl font-black text-black tracking-tight">Chart Variables</h2>
            </div>

            <div className="space-y-5">
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">X-Axis Variable</label>
                    <select
                        className="w-full bg-[#f0f2f5] border-2 border-transparent text-black font-semibold rounded-xl focus:ring-0 focus:border-black block p-3.5 outline-none transition-all disabled:opacity-50 appearance-none cursor-pointer"
                        value={xVar}
                        onChange={(e) => setXVar(e.target.value)}
                        disabled={isLoading}
                    >
                        {Object.entries(variables).map(([key, label]) => (
                            <option key={`x-${key}`} value={key} className="font-semibold">{label}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Y-Axis Variable</label>
                    <select
                        className="w-full bg-[#f0f2f5] border-2 border-transparent text-black font-semibold rounded-xl focus:ring-0 focus:border-black block p-3.5 outline-none transition-all disabled:opacity-50 appearance-none cursor-pointer"
                        value={yVar}
                        onChange={(e) => setYVar(e.target.value)}
                        disabled={isLoading}
                    >
                        {Object.entries(variables).map(([key, label]) => (
                            <option key={`y-${key}`} value={key} className="font-semibold">{label}</option>
                        ))}
                    </select>
                </div>
            </div>
        </div>
    );
};

export default ControlPanel;
