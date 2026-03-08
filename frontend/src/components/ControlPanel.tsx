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
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
                <Settings2 className="w-5 h-5 text-indigo-500" />
                <h2 className="text-lg font-semibold text-gray-800">Chart Axes</h2>
            </div>

            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">X-Axis Variable</label>
                    <select
                        className="w-full bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-2.5 outline-none transition-all disabled:opacity-50"
                        value={xVar}
                        onChange={(e) => setXVar(e.target.value)}
                        disabled={isLoading}
                    >
                        {Object.entries(variables).map(([key, label]) => (
                            <option key={`x-${key}`} value={key}>{label}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Y-Axis Variable</label>
                    <select
                        className="w-full bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-2.5 outline-none transition-all disabled:opacity-50"
                        value={yVar}
                        onChange={(e) => setYVar(e.target.value)}
                        disabled={isLoading}
                    >
                        {Object.entries(variables).map(([key, label]) => (
                            <option key={`y-${key}`} value={key}>{label}</option>
                        ))}
                    </select>
                </div>
            </div>
        </div>
    );
};

export default ControlPanel;
