import React, { useRef, useEffect, useCallback } from 'react';
import { ScatterPoint } from '../services/api';

interface ScatterPlotChartProps {
    data: ScatterPoint[];
    xLabel: string;
    yLabel: string;
    isLoading: boolean;
}

const MARGIN = { top: 30, right: 40, bottom: 60, left: 70 };

const ScatterPlotChart: React.FC<ScatterPlotChartProps> = ({ data, xLabel, yLabel, isLoading }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const tooltipRef = useRef<HTMLDivElement>(null);

    const validData = data.filter((d) => d.x != null && d.y != null);

    const draw = useCallback(() => {
        const canvas = canvasRef.current;
        const container = containerRef.current;
        if (!canvas || !container || validData.length === 0) return;

        const W = container.clientWidth;
        const H = container.clientHeight;
        canvas.width = W;
        canvas.height = H;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.clearRect(0, 0, W, H);

        const plotW = W - MARGIN.left - MARGIN.right;
        const plotH = H - MARGIN.top - MARGIN.bottom;

        const xs = validData.map(d => d.x);
        const ys = validData.map(d => d.y);
        const xMin = Math.min(...xs);
        const xMax = Math.max(...xs);
        const yMin = Math.min(...ys);
        const yMax = Math.max(...ys);

        const xPad = (xMax - xMin) * 0.05 || 1;
        const yPad = (yMax - yMin) * 0.05 || 1;

        const scaleX = (v: number) => MARGIN.left + ((v - xMin + xPad) / (xMax - xMin + 2 * xPad)) * plotW;
        const scaleY = (v: number) => MARGIN.top + plotH - ((v - yMin + yPad) / (yMax - yMin + 2 * yPad)) * plotH;

        // Grid lines
        ctx.strokeStyle = '#e5e7eb';
        ctx.lineWidth = 1;
        const xTicks = 6;
        const yTicks = 5;

        for (let i = 0; i <= xTicks; i++) {
            const v = xMin + (i / xTicks) * (xMax - xMin);
            const px = scaleX(v);
            ctx.beginPath();
            ctx.moveTo(px, MARGIN.top);
            ctx.lineTo(px, MARGIN.top + plotH);
            ctx.stroke();

            ctx.fillStyle = '#6b7280';
            ctx.font = '11px Inter, system-ui, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(Math.round(v).toString(), px, MARGIN.top + plotH + 18);
        }

        for (let i = 0; i <= yTicks; i++) {
            const v = yMin + (i / yTicks) * (yMax - yMin);
            const py = scaleY(v);
            ctx.beginPath();
            ctx.moveTo(MARGIN.left, py);
            ctx.lineTo(MARGIN.left + plotW, py);
            ctx.stroke();

            ctx.fillStyle = '#6b7280';
            ctx.font = '11px Inter, system-ui, sans-serif';
            ctx.textAlign = 'right';
            ctx.fillText(v.toFixed(1), MARGIN.left - 8, py + 4);
        }

        // Axes
        ctx.strokeStyle = '#d1d5db';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(MARGIN.left, MARGIN.top);
        ctx.lineTo(MARGIN.left, MARGIN.top + plotH);
        ctx.lineTo(MARGIN.left + plotW, MARGIN.top + plotH);
        ctx.stroke();

        // X label
        ctx.fillStyle = '#374151';
        ctx.font = 'bold 13px Inter, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(xLabel, MARGIN.left + plotW / 2, H - 10);

        // Y label
        ctx.save();
        ctx.translate(16, MARGIN.top + plotH / 2);
        ctx.rotate(-Math.PI / 2);
        ctx.fillText(yLabel, 0, 0);
        ctx.restore();

        // Points
        validData.forEach((d) => {
            const px = scaleX(d.x);
            const py = scaleY(d.y);
            ctx.beginPath();
            ctx.arc(px, py, 4, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(99, 102, 241, 0.6)';
            ctx.fill();
            ctx.strokeStyle = '#4f46e5';
            ctx.lineWidth = 1;
            ctx.stroke();
        });
    }, [validData, xLabel, yLabel]);

    useEffect(() => {
        draw();
        const observer = new ResizeObserver(draw);
        if (containerRef.current) observer.observe(containerRef.current);
        return () => observer.disconnect();
    }, [draw]);

    // Hover tooltip
    const handleMouseMove = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
        const canvas = canvasRef.current;
        const container = containerRef.current;
        const tooltip = tooltipRef.current;
        if (!canvas || !container || !tooltip || validData.length === 0) return;

        const rect = canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;

        const W = container.clientWidth;
        const H = container.clientHeight;
        const plotW = W - MARGIN.left - MARGIN.right;
        const plotH = H - MARGIN.top - MARGIN.bottom;

        const xs = validData.map(d => d.x);
        const ys = validData.map(d => d.y);
        const xMin = Math.min(...xs), xMax = Math.max(...xs);
        const yMin = Math.min(...ys), yMax = Math.max(...ys);
        const xPad = (xMax - xMin) * 0.05 || 1;
        const yPad = (yMax - yMin) * 0.05 || 1;

        const scaleX = (v: number) => MARGIN.left + ((v - xMin + xPad) / (xMax - xMin + 2 * xPad)) * plotW;
        const scaleY = (v: number) => MARGIN.top + plotH - ((v - yMin + yPad) / (yMax - yMin + 2 * yPad)) * plotH;

        let closest: ScatterPoint | null = null;
        let minDist = Infinity;
        for (const d of validData) {
            const dx = scaleX(d.x) - mx;
            const dy = scaleY(d.y) - my;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < minDist) { minDist = dist; closest = d; }
        }

        if (closest && minDist < 12) {
            tooltip.style.display = 'block';
            tooltip.style.left = `${mx + 12}px`;
            tooltip.style.top = `${my - 12}px`;
            tooltip.innerHTML = `
                <p class="font-semibold text-gray-800 border-b border-gray-100 pb-1 mb-1">Facility Details</p>
                <p><span class="font-medium">Region:</span> ${closest.geo}</p>
                <p><span class="font-medium">Year:</span> ${closest.x}</p>
                <p><span class="font-medium">Value:</span> ${closest.y.toFixed(2)}%</p>
                ${closest.facilityType ? `<p><span class="font-medium">Type:</span> ${closest.facilityType}</p>` : ''}
            `;
        } else {
            tooltip.style.display = 'none';
        }
    }, [validData]);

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

    if (!data || data.length === 0 || validData.length === 0) {
        return (
            <div className="h-full w-full flex items-center justify-center min-h-[400px]">
                <div className="text-center">
                    <h3 className="text-gray-900 font-medium text-lg">No Results Found</h3>
                    <p className="text-gray-500">Try adjusting your variables or filters.</p>
                </div>
            </div>
        );
    }

    return (
        <div ref={containerRef} data-testid="scatterplot-container" className="relative h-[500px] w-full mt-4">
            <canvas
                ref={canvasRef}
                data-testid="scatterplot-canvas"
                className="w-full h-full"
                onMouseMove={handleMouseMove}
                onMouseLeave={() => { if (tooltipRef.current) tooltipRef.current.style.display = 'none'; }}
            />
            <div
                ref={tooltipRef}
                data-testid="scatterplot-tooltip"
                style={{ display: 'none', position: 'absolute', pointerEvents: 'none' }}
                className="bg-white p-3 border border-gray-200 shadow-lg rounded-lg text-sm text-gray-600 max-w-xs z-50"
            />
        </div>
    );
};

export default ScatterPlotChart;
