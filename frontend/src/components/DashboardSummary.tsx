import React from 'react';
import { Building2, Accessibility, AlertTriangle, Loader2 } from 'lucide-react';
import { DashboardSummary as DashboardSummaryType } from '../services/api';

interface DashboardSummaryProps {
    data: DashboardSummaryType | null;
    isLoading: boolean;
}

const DashboardSummary: React.FC<DashboardSummaryProps> = ({ data, isLoading }) => {
    if (isLoading) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8" data-testid="dashboard-loader">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="bg-[#111111] border border-white/5 rounded-2xl p-6 h-32 flex items-center justify-center animate-pulse">
                        <Loader2 className="w-6 h-6 text-[#00ff84] animate-spin opacity-20" />
                    </div>
                ))}
            </div>
        );
    }

    if (!data) return null;

    const stats = [
        {
            label: 'Total Facilities',
            value: data.totalFacilities.toLocaleString(),
            icon: <Building2 className="w-6 h-6 text-[#00ff84]" />,
            description: 'Total tracked infrastructure',
            color: 'text-[#00ff84]',
            bg: 'bg-[#00ff84]/10'
        },
        {
            label: 'Accessibility Rate',
            value: `${data.accessiblePct}%`,
            icon: <Accessibility className="w-6 h-6 text-blue-400" />,
            description: 'Good to Fair condition',
            color: 'text-blue-400',
            bg: 'bg-blue-400/10'
        },
        {
            label: 'Infrastructure Risk',
            value: `${data.poorConditionPct}%`,
            icon: <AlertTriangle className="w-6 h-6 text-amber-400" />,
            description: 'Poor or Very poor condition',
            color: 'text-amber-400',
            bg: 'bg-amber-400/10'
        }
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8" data-testid="dashboard-grid">
            {stats.map((stat, idx) => (
                <div 
                    key={idx} 
                    className="group bg-[#111111] border border-white/10 rounded-2xl p-6 hover:border-[#00ff84]/40 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,255,132,0.1)] relative overflow-hidden"
                >
                    {/* Background subtle gradient */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-none" />
                    
                    <div className="relative z-10 flex items-start justify-between">
                        <div>
                            <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">
                                {stat.label}
                            </p>
                            <h3 className={`text-3xl font-black ${stat.color} tracking-tight`}>
                                {stat.value}
                            </h3>
                            <p className="text-gray-400 text-[11px] mt-2 flex items-center gap-1.5 font-medium">
                                <span className="w-1 h-1 rounded-full bg-white/20" />
                                {stat.description}
                            </p>
                        </div>
                        <div className={`p-3 rounded-xl ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform duration-500`}>
                            {stat.icon}
                        </div>
                    </div>

                    {/* Progress bar for percentages */}
                    {(stat.label.includes('Rate') || stat.label.includes('Risk')) && (
                        <div className="mt-5 h-1 w-full bg-white/5 rounded-full overflow-hidden">
                            <div 
                                className={`h-full ${stat.label.includes('Rate') ? 'bg-blue-400' : 'bg-amber-400'} transition-all duration-1000 ease-out`}
                                style={{ width: stat.value }}
                            />
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
};

export default DashboardSummary;
