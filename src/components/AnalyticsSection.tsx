import React, { useState, useMemo } from 'react';
import { PieChart as PieIcon } from 'lucide-react';
import { Habit, TimeCategory, DailyTask } from '../types';
import { formatDateKey, normalizeHabitColor } from '../utils/initialData';

interface AnalyticsSectionProps {
  dailyTasks?: DailyTask[];
  habits: Habit[];
  timeCategories: TimeCategory[];
  timeTracking: Record<string, Record<number, string>>;
  currentViewYear: number;
  currentViewMonth: number;
  selectedDate: Date;
}

interface ChartSlice {
  id: string;
  name: string;
  emoji?: string;
  value: number;
  color: string;
  percentage: number;
}

function polarToCartesian(cx: number, cy: number, r: number, angleDegrees: number) {
  const angleInRadians = ((angleDegrees - 90) * Math.PI) / 180.0;
  return {
    x: cx + r * Math.cos(angleInRadians),
    y: cy + r * Math.sin(angleInRadians)
  };
}

function describeDonutSlice(
  cx: number,
  cy: number,
  rOuter: number,
  rInner: number,
  startAngle: number,
  endAngle: number
) {
  const delta = endAngle - startAngle;
  const isFull = delta >= 359.99;
  const actualEndAngle = isFull ? startAngle + 359.99 : endAngle;

  const p1 = polarToCartesian(cx, cy, rOuter, startAngle);
  const p2 = polarToCartesian(cx, cy, rOuter, actualEndAngle);
  const largeArc = delta > 180 ? 1 : 0;

  if (rInner <= 0) {
    return `M ${cx} ${cy} L ${p1.x} ${p1.y} A ${rOuter} ${rOuter} 0 ${largeArc} 1 ${p2.x} ${p2.y} Z`;
  }

  const p3 = polarToCartesian(cx, cy, rInner, actualEndAngle);
  const p4 = polarToCartesian(cx, cy, rInner, startAngle);

  return `M ${p1.x} ${p1.y} A ${rOuter} ${rOuter} 0 ${largeArc} 1 ${p2.x} ${p2.y} L ${p3.x} ${p3.y} A ${rInner} ${rInner} 0 ${largeArc} 0 ${p4.x} ${p4.y} Z`;
}

interface SvgChartRendererProps {
  slices: ChartSlice[];
  type: 'doughnut' | 'pie';
  hoveredId: string | null;
  onHover: (id: string | null) => void;
  centerTitle?: string;
  centerSubtitle?: string;
  unit: string;
}

const SvgChartRenderer: React.FC<SvgChartRendererProps> = ({
  slices,
  type,
  hoveredId,
  onHover,
  centerTitle,
  centerSubtitle,
  unit
}) => {
  const size = 240;
  const cx = size / 2;
  const cy = size / 2;
  const rOuter = 96;
  const rInner = type === 'doughnut' ? 60 : 0;

  const totalValue = slices.reduce((acc, s) => acc + s.value, 0);

  if (totalValue === 0 || slices.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-56 text-center p-4">
        <div className="w-24 h-24 rounded-full border-2 border-dashed border-slate-300 dark:border-slate-700 flex items-center justify-center mb-3 text-slate-400">
          <PieIcon className="w-6 h-6" />
        </div>
        <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">Belum Ada Data</p>
        <p className="text-[11px] text-slate-400 dark:text-slate-500 max-w-xs mt-1">
          Catat aktivitas di tracker untuk melihat grafik.
        </p>
      </div>
    );
  }

  let currentAngle = 0;
  const calculated = slices.map(slice => {
    const sliceAngle = (slice.value / totalValue) * 360;
    const startAngle = currentAngle;
    const endAngle = currentAngle + sliceAngle;
    currentAngle = endAngle;
    return {
      ...slice,
      startAngle,
      endAngle
    };
  });

  const activeSlice = calculated.find(s => s.id === hoveredId);

  return (
    <div className="relative flex flex-col items-center justify-center w-full gap-4">
      <div className="relative flex items-center justify-center">
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="overflow-visible select-none"
        >
          {calculated.map(slice => {
            const isHovered = hoveredId === slice.id;
            const pathD = describeDonutSlice(
              cx,
              cy,
              isHovered ? rOuter + 5 : rOuter,
              rInner,
              slice.startAngle,
              slice.endAngle
            );

            return (
              <path
                key={slice.id}
                d={pathD}
                fill={slice.color}
                className="cursor-pointer transition-opacity duration-200 stroke-white dark:stroke-slate-900"
                style={{
                  opacity: hoveredId && !isHovered ? 0.35 : 1
                }}
                onMouseEnter={() => onHover(slice.id)}
                onMouseLeave={() => onHover(null)}
                strokeWidth={calculated.length > 1 ? 2 : 0}
              >
                <title>{`${slice.name}: ${slice.value} ${unit} (${slice.percentage.toFixed(1)}%)`}</title>
              </path>
            );
          })}
        </svg>

        {type === 'doughnut' && (
          <div
            className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center px-4"
            style={{ width: size, height: size }}
          >
            <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500">
              {activeSlice ? activeSlice.name : centerSubtitle || 'Total'}
            </p>
            <p className="text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-white leading-tight mt-0.5">
              {activeSlice ? `${activeSlice.value} ${unit}` : centerTitle || `${totalValue} ${unit}`}
            </p>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 font-medium tabular-nums">
              {activeSlice ? `${activeSlice.percentage.toFixed(1)}%` : `${slices.length} Kategori`}
            </p>
          </div>
        )}
      </div>

      {/* Compact Scannable Legend */}
      <div className="w-full space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
        {calculated.map(slice => {
          const isHovered = hoveredId === slice.id;
          return (
            <div
              key={`legend-${slice.id}`}
              onMouseEnter={() => onHover(slice.id)}
              onMouseLeave={() => onHover(null)}
              className={`flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-xs cursor-pointer transition-colors ${
                isHovered
                  ? 'bg-slate-100 dark:bg-slate-800'
                  : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: slice.color }} />
                <span className="font-medium text-slate-700 dark:text-slate-200 truncate">
                  {slice.name}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0 font-mono tabular-nums">
                <span className="font-semibold text-slate-900 dark:text-white">
                  {slice.value} {unit}
                </span>
                <span className="text-[11px] text-slate-400 w-11 text-right">
                  {slice.percentage.toFixed(0)}%
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const AnalyticsSection: React.FC<AnalyticsSectionProps> = ({
  habits,
  timeCategories,
  timeTracking,
  currentViewYear,
  currentViewMonth,
  selectedDate
}) => {
  const monthNames = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];

  const [timeChartType, setTimeChartType] = useState<'doughnut' | 'pie'>('doughnut');
  const [habitChartType, setHabitChartType] = useState<'doughnut' | 'pie'>('pie');
  const [timeFilterMode, setTimeFilterMode] = useState<'month' | 'day'>('month');

  const [hoveredTimeSlice, setHoveredTimeSlice] = useState<string | null>(null);
  const [hoveredHabitSlice, setHoveredHabitSlice] = useState<string | null>(null);

  const daysInMonth = new Date(currentViewYear, currentViewMonth + 1, 0).getDate();
  const selectedDateStr = formatDateKey(selectedDate);

  const timeSlices = useMemo<ChartSlice[]>(() => {
    const categoryMap: Record<string, TimeCategory> = {};
    timeCategories.forEach(c => {
      categoryMap[c.id] = c;
    });

    const counts: Record<string, number> = {};
    let totalHours = 0;

    if (timeFilterMode === 'month') {
      for (let day = 1; day <= daysInMonth; day++) {
        const dateStr = `${currentViewYear}-${String(currentViewMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const dayData = timeTracking[dateStr] || {};
        for (let h = 0; h < 24; h++) {
          const catId = dayData[h];
          if (catId && categoryMap[catId]) {
            counts[catId] = (counts[catId] || 0) + 1;
            totalHours++;
          }
        }
      }
    } else {
      const dayData = timeTracking[selectedDateStr] || {};
      for (let h = 0; h < 24; h++) {
        const catId = dayData[h];
        if (catId && categoryMap[catId]) {
          counts[catId] = (counts[catId] || 0) + 1;
          totalHours++;
        }
      }
    }

    if (totalHours === 0) return [];

    return Object.entries(counts)
      .map(([catId, count]) => {
        const cat = categoryMap[catId];
        return {
          id: catId,
          name: cat ? cat.name : 'Lainnya',
          emoji: cat?.emoji,
          value: count,
          color: cat?.color || '#3b82f6',
          percentage: (count / totalHours) * 100
        };
      })
      .sort((a, b) => b.value - a.value);
  }, [timeCategories, timeTracking, currentViewYear, currentViewMonth, daysInMonth, timeFilterMode, selectedDateStr]);

  const totalTimeHours = useMemo(() => timeSlices.reduce((acc, s) => acc + s.value, 0), [timeSlices]);
  const topTimeCategory = timeSlices[0] || null;

  const habitSlices = useMemo<ChartSlice[]>(() => {
    if (!habits || habits.length === 0) return [];

    let totalCheckmarks = 0;
    const items = habits.map(h => {
      let count = 0;
      for (let day = 1; day <= daysInMonth; day++) {
        const dateStr = `${currentViewYear}-${String(currentViewMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        if (h.completions && h.completions[dateStr]) {
          count++;
        }
      }
      totalCheckmarks += count;
      return {
        id: h.id,
        name: h.name,
        value: count,
        color: normalizeHabitColor(h.color),
        percentage: 0
      };
    });

    if (totalCheckmarks === 0) return [];

    return items
      .map(item => ({
        ...item,
        percentage: (item.value / totalCheckmarks) * 100
      }))
      .sort((a, b) => b.value - a.value);
  }, [habits, currentViewYear, currentViewMonth, daysInMonth]);

  const totalHabitCompletions = useMemo(() => habitSlices.reduce((acc, s) => acc + s.value, 0), [habitSlices]);
  const possibleCompletions = habits.length * daysInMonth;
  const overallComplianceRate = possibleCompletions > 0 ? (totalHabitCompletions / possibleCompletions) * 100 : 0;
  const topHabit = habitSlices[0] || null;

  return (
    <section className="bg-white dark:bg-slate-900 rounded-2xl p-5 sm:p-6 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 border border-sky-200/70 dark:border-sky-800/60 flex items-center justify-center shrink-0">
            <PieIcon className="w-4 h-4" />
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight truncate">
            Grafik Doughnut &amp; Pie Chart Tracker
          </h3>
        </div>

        <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap">
          <span>{monthNames[currentViewMonth]} {currentViewYear}</span>
          <span aria-hidden="true">·</span>
          <span>{totalTimeHours} Jam</span>
          <span aria-hidden="true">·</span>
          <span>{totalHabitCompletions} Ceklis Habit</span>
        </div>
      </div>

      {/* Grid 2 Kolom */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Time Tracker Charts */}
        <div className="rounded-xl p-4 sm:p-5 border border-slate-200/80 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-900/50 space-y-4">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200/70 dark:border-slate-800 flex-wrap">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              Time Tracker 24 Jam
            </h4>

            <div className="flex items-center gap-1.5">
              <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg text-[11px] font-semibold">
                <button
                  type="button"
                  onClick={() => setTimeFilterMode('month')}
                  className={`px-2 py-1 rounded-md transition-colors cursor-pointer ${
                    timeFilterMode === 'month'
                      ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-2xs'
                      : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
                  }`}
                >
                  Bulan
                </button>
                <button
                  type="button"
                  onClick={() => setTimeFilterMode('day')}
                  className={`px-2 py-1 rounded-md transition-colors cursor-pointer ${
                    timeFilterMode === 'day'
                      ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-2xs'
                      : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
                  }`}
                >
                  Hari Ini
                </button>
              </div>

              <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg text-[11px] font-semibold">
                <button
                  type="button"
                  onClick={() => setTimeChartType('doughnut')}
                  className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                    timeChartType === 'doughnut'
                      ? 'bg-sky-600 text-white'
                      : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
                  }`}
                >
                  Donat
                </button>
                <button
                  type="button"
                  onClick={() => setTimeChartType('pie')}
                  className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                    timeChartType === 'pie'
                      ? 'bg-sky-600 text-white'
                      : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
                  }`}
                >
                  Pai
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-lg bg-white dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-800">
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Total Jam Terekam</p>
              <p className="text-base font-bold font-mono tabular-nums text-slate-900 dark:text-white mt-0.5">
                {totalTimeHours} Jam
              </p>
            </div>
            <div className="p-3 rounded-lg bg-white dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-800">
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Aktivitas Terbanyak</p>
              <p className="text-sm font-bold text-sky-600 dark:text-sky-400 mt-1 truncate">
                {topTimeCategory ? topTimeCategory.name : '-'}
              </p>
            </div>
          </div>

          <div className="pt-2">
            <SvgChartRenderer
              slices={timeSlices}
              type={timeChartType}
              hoveredId={hoveredTimeSlice}
              onHover={setHoveredTimeSlice}
              centerTitle={`${totalTimeHours} Jam`}
              centerSubtitle="Total Jam"
              unit="Jam"
            />
          </div>
        </div>

        {/* Habit Tracker Charts */}
        <div className="rounded-xl p-4 sm:p-5 border border-slate-200/80 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-900/50 space-y-4">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200/70 dark:border-slate-800 flex-wrap">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              Habit Tracker Matrix
            </h4>

            <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => setHabitChartType('doughnut')}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                  habitChartType === 'doughnut'
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
                }`}
              >
                Donat
              </button>
              <button
                type="button"
                onClick={() => setHabitChartType('pie')}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                  habitChartType === 'pie'
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
                }`}
              >
                Pai
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-lg bg-white dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-800">
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Total Ceklis Selesai</p>
              <p className="text-base font-bold font-mono tabular-nums text-slate-900 dark:text-white mt-0.5">
                {totalHabitCompletions} Hari
              </p>
            </div>
            <div className="p-3 rounded-lg bg-white dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-800">
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Kebiasaan Terajin</p>
              <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400 mt-1 truncate">
                {topHabit ? topHabit.name : '-'}
              </p>
            </div>
          </div>

          <div className="pt-2">
            <SvgChartRenderer
              slices={habitSlices}
              type={habitChartType}
              hoveredId={hoveredHabitSlice}
              onHover={setHoveredHabitSlice}
              centerTitle={`${overallComplianceRate.toFixed(0)}%`}
              centerSubtitle="Kepatuhan"
              unit="Hari"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
