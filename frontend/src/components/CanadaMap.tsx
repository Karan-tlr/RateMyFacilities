import React, { useMemo, useState } from 'react';
import { CANADA_MAP_VIEWBOX, CANADA_REGION_PATHS } from '../data/canadaMapData';
import { ProvinceSummary } from '../services/api';

interface CanadaMapProps {
    geoFilters: string[];
    provinceSummaries: ProvinceSummary[];
    selectedGeo: string;
    setSelectedGeo: (geo: string) => void;
    onRegionSelect?: (geo: string) => void;
    isLoading?: boolean;
}

interface GeoRegionMeta {
    canonical: string;
    aliases: string[];
}

interface TooltipState {
    regionCode: string;
    x: number;
    y: number;
}

type HeatmapMetric = 'accessible' | 'condition';

const GEO_REGION_META: Record<string, GeoRegionMeta> = {
    YT: { canonical: 'Yukon', aliases: ['yukon territory', 'yukon', 'yt'] },
    NT: { canonical: 'Northwest Territories', aliases: ['northwest territories', 'northwest territory', 'n.w.t.', 'nwt', 'nt'] },
    NU: { canonical: 'Nunavut', aliases: ['nunavut', 'nu'] },
    BC: { canonical: 'British Columbia', aliases: ['british columbia', 'b.c.', 'bc'] },
    AB: { canonical: 'Alberta', aliases: ['alberta', 'ab'] },
    SK: { canonical: 'Saskatchewan', aliases: ['saskatchewan', 'sk'] },
    MB: { canonical: 'Manitoba', aliases: ['manitoba', 'mb'] },
    ON: { canonical: 'Ontario', aliases: ['ontario', 'on'] },
    QC: { canonical: 'Quebec', aliases: ['quebec', 'quebec', 'qc', 'pq'] },
    NB: { canonical: 'New Brunswick', aliases: ['new brunswick', 'nb'] },
    NS: { canonical: 'Nova Scotia', aliases: ['nova scotia', 'ns'] },
    PE: { canonical: 'Prince Edward Island', aliases: ['prince edward island', 'pei', 'pe'] },
    NL: { canonical: 'Newfoundland and Labrador', aliases: ['newfoundland and labrador', 'newfoundland', 'labrador', 'nl'] }
};

const normalize = (value: string): string => value
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const resolveGeoValue = (regionCode: string, geoFilters: string[]): string | null => {
    const regionMeta = GEO_REGION_META[regionCode];
    if (!regionMeta) {
        return null;
    }

    const aliases = [regionMeta.canonical, ...regionMeta.aliases].map(normalize);

    for (const option of geoFilters) {
        const candidate = normalize(option);
        if (aliases.some((alias) => candidate === alias || candidate.includes(alias) || alias.includes(candidate))) {
            return option;
        }
    }

    return null;
};

const clamp = (value: number, min: number, max: number): number => Math.min(Math.max(value, min), max);

const mixChannel = (start: number, end: number, amount: number): number =>
    Math.round(start + (end - start) * amount);

const mixColor = (start: [number, number, number], end: [number, number, number], amount: number): string =>
    `rgb(${mixChannel(start[0], end[0], amount)}, ${mixChannel(start[1], end[1], amount)}, ${mixChannel(start[2], end[2], amount)})`;

const formatPercent = (value: number): string => `${value.toFixed(1)}%`;

const getAccessibleFill = (accessiblePct: number): string => {
    const amount = clamp(accessiblePct / 100, 0, 1);
    return mixColor([255, 255, 255], [41, 121, 255], amount);
};

const getConditionFill = (conditionScore: number): string => {
    const amount = clamp((conditionScore - 1) / 4, 0, 1);
    return mixColor([216, 52, 52], [42, 199, 105], amount);
};

const getMetricFill = (metric: HeatmapMetric, summary?: ProvinceSummary): string => {
    if (!summary || summary.totalFacilities === 0) {
        return '#3a3d46';
    }

    return metric === 'accessible'
        ? getAccessibleFill(summary.accessiblePct)
        : getConditionFill(summary.conditionScore);
};

const getLabelTextColor = (metric: HeatmapMetric, summary?: ProvinceSummary): string => {
    if (!summary || summary.totalFacilities === 0) {
        return '#f3f4f6';
    }

    if (metric === 'accessible') {
        return summary.accessiblePct >= 62 ? '#061733' : '#ffffff';
    }

    return summary.conditionScore >= 3.5 ? '#072910' : '#ffffff';
};

const metricLegendLabels: Record<HeatmapMetric, { title: string; start: string; end: string; note: string }> = {
    accessible: {
        title: 'Accessibility',
        start: 'Non-accessible',
        end: 'More accessible',
        note: 'Blue shows higher accessible share. White indicates lower accessible share.'
    },
    condition: {
        title: 'Facility Condition',
        start: 'Poorer condition',
        end: 'Better condition',
        note: 'Red shows lower condition scores. Green shows stronger condition scores.'
    }
};

const CanadaMap: React.FC<CanadaMapProps> = ({
    geoFilters,
    provinceSummaries,
    selectedGeo,
    setSelectedGeo,
    onRegionSelect,
    isLoading = false
}) => {
    const [metric, setMetric] = useState<HeatmapMetric>('accessible');
    const [tooltip, setTooltip] = useState<TooltipState | null>(null);

    const summariesByGeo = useMemo(() => {
        const entries = provinceSummaries.map((summary) => [normalize(summary.geo), summary] as const);
        return new Map(entries);
    }, [provinceSummaries]);

    const handleRegionActivation = (regionCode: string) => {
        if (isLoading) {
            return;
        }

        const matchedGeo = resolveGeoValue(regionCode, geoFilters);
        const geoValue = matchedGeo || GEO_REGION_META[regionCode]?.canonical;

        if (!geoValue) {
            return;
        }

        setSelectedGeo(geoValue);
        onRegionSelect?.(geoValue);
    };

    const getRegionSummary = (regionCode: string): ProvinceSummary | undefined => {
        const matchedGeo = resolveGeoValue(regionCode, geoFilters);
        const regionMeta = GEO_REGION_META[regionCode];
        const keys = [matchedGeo, regionMeta?.canonical, regionMeta?.aliases?.[0]]
            .filter(Boolean)
            .map((value) => normalize(value as string));

        for (const key of keys) {
            const match = summariesByGeo.get(key);
            if (match) {
                return match;
            }
        }

        return undefined;
    };

    const hoveredSummary = tooltip ? getRegionSummary(tooltip.regionCode) : undefined;
    const hoveredRegion = tooltip ? CANADA_REGION_PATHS.find((region) => region.code === tooltip.regionCode) : undefined;
    const activeLegend = metricLegendLabels[metric];

    return (
        <section className="bg-[#111111] rounded-2xl border border-white/10 p-5 mb-4">
            <div className="flex flex-col gap-4 mb-4 lg:flex-row lg:items-start lg:justify-between">
                <div>
                    <h2 className="text-lg font-black text-white">Provincial Accessibility Heatmap</h2>
                    <p className="text-sm text-gray-400">
                        Compare provinces and territories by accessible share or overall facility condition.
                    </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                    <div className="inline-flex rounded-full border border-white/10 bg-white/5 p-1">
                        <button
                            type="button"
                            onClick={() => setMetric('accessible')}
                            className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                                metric === 'accessible'
                                    ? 'bg-[#2979ff] text-white'
                                    : 'text-gray-300 hover:bg-white/10'
                            }`}
                        >
                            Accessibility
                        </button>
                        <button
                            type="button"
                            onClick={() => setMetric('condition')}
                            className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                                metric === 'condition'
                                    ? 'bg-[#2ac769] text-[#06120d]'
                                    : 'text-gray-300 hover:bg-white/10'
                            }`}
                        >
                            Condition
                        </button>
                    </div>
                    <button
                        type="button"
                        onClick={() => setSelectedGeo('')}
                        disabled={isLoading}
                        className="text-xs px-3 py-1.5 rounded-full border border-white/20 text-gray-200 hover:bg-white/10 transition disabled:opacity-50"
                    >
                        Clear Region
                    </button>
                </div>
            </div>

            <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_260px]">
                <div className="relative w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117] p-3">
                    <svg
                        viewBox={CANADA_MAP_VIEWBOX}
                        className="w-full h-auto"
                        role="img"
                        aria-label="Interactive heatmap of Canada by province and territory"
                    >
                        <defs>
                            <pattern id="missingProvincePattern" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                                <rect width="8" height="8" fill="#3a3d46" />
                                <line x1="0" y1="0" x2="0" y2="8" stroke="#5c6372" strokeWidth="3" />
                            </pattern>
                        </defs>
                        <rect x="0" y="0" width="720" height="420" fill="#0d1117" rx="14" />
                        {CANADA_REGION_PATHS.map((region) => {
                            const matchedGeo = resolveGeoValue(region.code, geoFilters);
                            const selectedValue = matchedGeo || GEO_REGION_META[region.code]?.canonical;
                            const isSelected = !!selectedValue && selectedValue === selectedGeo;
                            const summary = getRegionSummary(region.code);
                            const hasData = !!summary && summary.totalFacilities > 0;
                            const fill = hasData
                                ? getMetricFill(metric, summary)
                                : 'url(#missingProvincePattern)';
                            const labelTextColor = getLabelTextColor(metric, summary);

                            return (
                                <g
                                    key={region.code}
                                    className={!isLoading ? 'cursor-pointer' : 'cursor-not-allowed'}
                                >
                                    <path
                                        d={region.path}
                                        fill={fill}
                                        stroke={isSelected ? '#f8fafc' : hasData ? 'rgba(255,255,255,0.26)' : '#8b93a7'}
                                        strokeWidth={isSelected ? 2.8 : 1.2}
                                        strokeLinejoin="round"
                                        className="transition-colors duration-200"
                                        role="button"
                                        tabIndex={!isLoading ? 0 : -1}
                                        aria-label={`Open scatterplot for ${region.label}`}
                                        onClick={() => handleRegionActivation(region.code)}
                                        onMouseEnter={(event) => {
                                            setTooltip({ regionCode: region.code, x: event.clientX, y: event.clientY });
                                        }}
                                        onMouseMove={(event) => {
                                            setTooltip({ regionCode: region.code, x: event.clientX, y: event.clientY });
                                        }}
                                        onMouseLeave={() => setTooltip((current) => current?.regionCode === region.code ? null : current)}
                                        onBlur={() => setTooltip((current) => current?.regionCode === region.code ? null : current)}
                                        onFocus={() => {
                                            setTooltip({ regionCode: region.code, x: 24, y: 120 });
                                        }}
                                        onKeyDown={(event) => {
                                            if (event.key === 'Enter' || event.key === ' ') {
                                                event.preventDefault();
                                                handleRegionActivation(region.code);
                                            }
                                        }}
                                    >
                                        <title>{region.label}</title>
                                    </path>
                                    <g
                                        className={`transition-all duration-200 ${!isLoading ? 'cursor-pointer hover:opacity-90' : 'cursor-not-allowed'}`}
                                        onClick={() => handleRegionActivation(region.code)}
                                    >
                                        <rect
                                            x={region.labelX - 16}
                                            y={region.labelY - 10}
                                            width="32"
                                            height="20"
                                            rx="10"
                                            fill="rgba(10, 10, 10, 0.72)"
                                            stroke={isSelected ? '#f8fafc' : 'rgba(255, 255, 255, 0.18)'}
                                            strokeWidth="1"
                                        />
                                        <text
                                            x={region.labelX}
                                            y={region.labelY}
                                            textAnchor="middle"
                                            dominantBaseline="middle"
                                            fontSize="10"
                                            fontWeight="900"
                                            fill={labelTextColor}
                                            className="select-none pointer-events-none font-sans"
                                            style={{ fontFamily: "'Inter', sans-serif" }}
                                        >
                                            {region.code}
                                        </text>
                                    </g>
                                </g>
                            );
                        })}
                    </svg>

                    {tooltip && hoveredRegion && (
                        <div
                            className="pointer-events-none fixed z-10 w-[220px] rounded-xl border border-white/10 bg-[#06090f]/95 p-3 shadow-2xl"
                            style={{
                                left: `max(12px, min(calc(100vw - 232px), ${tooltip.x + 16}px))`,
                                top: `max(12px, ${tooltip.y - 140}px)`
                            }}
                            role="status"
                            aria-live="polite"
                        >
                            <p className="text-sm font-bold text-white">{hoveredRegion.label}</p>
                            {hoveredSummary && hoveredSummary.totalFacilities > 0 ? (
                                <div className="mt-2 space-y-1.5 text-xs text-gray-200">
                                    <p>Total facilities: <span className="font-semibold text-white">{hoveredSummary.totalFacilities.toLocaleString()}</span></p>
                                    <p>% accessible: <span className="font-semibold text-[#87b5ff]">{formatPercent(hoveredSummary.accessiblePct)}</span></p>
                                    <p>% poor condition: <span className="font-semibold text-[#ff8f8f]">{formatPercent(hoveredSummary.poorConditionPct)}</span></p>
                                </div>
                            ) : (
                                <p className="mt-2 text-xs text-gray-300">No data available for the current filter set.</p>
                            )}
                        </div>
                    )}
                </div>

                <aside className="rounded-2xl border border-white/10 bg-[#0c0f14] p-4">
                    <h3 className="text-sm font-black uppercase tracking-[0.2em] text-white">Legend</h3>
                    <p className="mt-2 text-sm font-semibold text-gray-200">{activeLegend.title}</p>
                    <div
                        className="mt-3 h-3 w-full rounded-full border border-white/10"
                        style={{
                            background: metric === 'accessible'
                                ? 'linear-gradient(90deg, #ffffff 0%, #2979ff 100%)'
                                : 'linear-gradient(90deg, #d83434 0%, #2ac769 100%)'
                        }}
                    />
                    <div className="mt-2 flex items-center justify-between text-xs text-gray-400">
                        <span>{activeLegend.start}</span>
                        <span>{activeLegend.end}</span>
                    </div>
                    <p className="mt-3 text-xs leading-5 text-gray-400">{activeLegend.note}</p>
                    <div className="mt-4 rounded-xl border border-dashed border-white/10 bg-white/5 p-3">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-300">Missing Data</p>
                        <p className="mt-1 text-xs leading-5 text-gray-400">
                            Provinces shown with the neutral striped fill do not have summary data for the current filters.
                        </p>
                    </div>
                    <p className="mt-4 text-xs text-gray-500">
                        Selected region: <span className="font-semibold text-gray-300">{selectedGeo || 'All Regions'}</span>
                    </p>
                </aside>
            </div>
        </section>
    );
};

export default CanadaMap;
