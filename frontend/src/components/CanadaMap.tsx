import React from 'react';
import { CANADA_MAP_VIEWBOX, CANADA_REGION_PATHS } from '../data/canadaMapData';

interface CanadaMapProps {
    geoFilters: string[];
    selectedGeo: string;
    setSelectedGeo: (geo: string) => void;
    onRegionSelect?: (geo: string) => void;
    isLoading?: boolean;
}

interface GeoRegionMeta {
    canonical: string;
    aliases: string[];
}

const GEO_REGION_META: Record<string, GeoRegionMeta> = {
    YT: { canonical: 'Yukon', aliases: ['yukon territory', 'yukon', 'yt'] },
    NT: { canonical: 'Northwest Territories', aliases: ['northwest territories', 'northwest territory', 'n.w.t.', 'nwt', 'nt'] },
    NU: { canonical: 'Nunavut', aliases: ['nunavut', 'nu'] },
    BC: { canonical: 'British Columbia', aliases: ['british columbia', 'b.c.', 'bc'] },
    AB: { canonical: 'Alberta', aliases: ['alberta', 'ab'] },
    SK: { canonical: 'Saskatchewan', aliases: ['saskatchewan', 'sk'] },
    MB: { canonical: 'Manitoba', aliases: ['manitoba', 'mb'] },
    ON: { canonical: 'Ontario', aliases: ['ontario', 'on'] },
    QC: { canonical: 'Quebec', aliases: ['quebec', 'québec', 'qc', 'pq'] },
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

const CanadaMap: React.FC<CanadaMapProps> = ({
    geoFilters,
    selectedGeo,
    setSelectedGeo,
    onRegionSelect,
    isLoading = false
}) => {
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

    return (
        <section className="bg-[#111111] rounded-2xl border border-white/10 p-5 mb-4">
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h2 className="text-lg font-black text-white">Canada Map</h2>
                    <p className="text-sm text-gray-500">Click a province or territory to filter the scatterplot</p>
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

            <div className="w-full">
                <svg
                    viewBox={CANADA_MAP_VIEWBOX}
                    className="w-full h-auto"
                    role="img"
                    aria-label="Interactive map of Canada by province and territory"
                >
                    <rect x="0" y="0" width="720" height="420" fill="#0d0d0d" rx="14" />
                    {CANADA_REGION_PATHS.map((region) => {
                        const matchedGeo = resolveGeoValue(region.code, geoFilters);
                        const selectedValue = matchedGeo || GEO_REGION_META[region.code]?.canonical;
                        const isSelected = !!selectedValue && selectedValue === selectedGeo;

                        return (
                            <g
                                key={region.code}
                                className={!isLoading ? 'cursor-pointer' : 'cursor-not-allowed'}
                            >
                                <path
                                    d={region.path}
                                    fill={
                                        isSelected
                                            ? '#00ff84'
                                            : matchedGeo
                                                ? '#181818'
                                                : '#141414'
                                    }
                                    stroke={isSelected ? '#00ff84' : '#3a3a3a'}
                                    strokeWidth={isSelected ? 2.6 : 1.2}
                                    strokeLinejoin="round"
                                    className="transition-colors"
                                    role="button"
                                    tabIndex={!isLoading ? 0 : -1}
                                    aria-label={`Open scatterplot for ${region.label}`}
                                    onClick={() => handleRegionActivation(region.code)}
                                    onKeyDown={(event) => {
                                        if (event.key === 'Enter' || event.key === ' ') {
                                            event.preventDefault();
                                            handleRegionActivation(region.code);
                                        }
                                    }}
                                >
                                    <title>{region.label}</title>
                                </path>
                                <circle
                                    cx={region.labelX}
                                    cy={region.labelY}
                                    r="16"
                                    fill="transparent"
                                    className={!isLoading ? 'cursor-pointer' : 'cursor-not-allowed'}
                                    onClick={() => handleRegionActivation(region.code)}
                                />
                                <g
                                    className={`transition-all duration-200 ${!isLoading ? 'cursor-pointer hover:opacity-80' : 'cursor-not-allowed'}`}
                                    onClick={() => handleRegionActivation(region.code)}
                                >
                                    <rect
                                        x={region.labelX - 16}
                                        y={region.labelY - 10}
                                        width="32"
                                        height="20"
                                        rx="10"
                                        fill={isSelected ? '#00ff84' : 'rgba(15, 15, 15, 0.8)'}
                                        stroke={isSelected ? '#00ff84' : 'rgba(255, 255, 255, 0.15)'}
                                        strokeWidth="1"
                                        className="transition-colors"
                                    />
                                    <text
                                        x={region.labelX}
                                        y={region.labelY}
                                        textAnchor="middle"
                                        dominantBaseline="middle"
                                        fontSize="10"
                                        fontWeight="900"
                                        fill={isSelected ? '#06120d' : '#ffffff'}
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
            </div>

            <p className="text-xs text-gray-500 mt-3">
                Selected region: <span className="text-gray-300 font-semibold">{selectedGeo || 'All Regions'}</span>
            </p>
        </section>
    );
};

export default CanadaMap;
