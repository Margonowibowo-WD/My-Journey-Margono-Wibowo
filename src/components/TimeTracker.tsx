import React, { useState, useEffect, useRef } from 'react';
import { Plus, Trash2, Edit2, Clock, Eye, EyeOff } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { TimeCategory, TimeTrackingData } from '../types';

interface TimeTrackerProps {
  currentViewYear: number;
  currentViewMonth: number;
  selectedDate: Date;
  todayDate: Date;
  timeCategories: TimeCategory[];
  activeCategoryId: string;
  timeTracking: TimeTrackingData;
  onSelectCategory: (id: string) => void;
  onEditCategory: (cat: TimeCategory) => void;
  onDeleteCategory: (id: string) => void;
  onTogglePixel: (dateStr: string, hour: number) => void;
  onPaintPixel?: (dateStr: string, hour: number, categoryId: string | null) => void;
  onResetMonth: () => void;
  onOpenAddCategoryModal: () => void;
  onSelectDate: (year: number, month: number, day: number) => void;
  forceExpanded?: boolean;
}

const monthNames = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];

export const TimeTracker: React.FC<TimeTrackerProps> = ({
  currentViewYear,
  currentViewMonth,
  selectedDate,
  todayDate,
  timeCategories,
  activeCategoryId,
  timeTracking,
  onSelectCategory,
  onEditCategory,
  onDeleteCategory,
  onTogglePixel,
  onPaintPixel,
  onResetMonth,
  onOpenAddCategoryModal,
  onSelectDate,
  forceExpanded
}) => {
  const [isCollapsed, setIsCollapsed] = useState(forceExpanded !== undefined ? !forceExpanded : true);

  useEffect(() => {
    if (forceExpanded !== undefined) {
      setIsCollapsed(!forceExpanded);
    }
  }, [forceExpanded]);

  const daysInMonth = new Date(currentViewYear, currentViewMonth + 1, 0).getDate();

  const isDraggingRef = useRef<boolean>(false);
  const dragTargetCategoryRef = useRef<string | null>(null);
  const lastDraggedCellRef = useRef<string | null>(null);

  useEffect(() => {
    const handleGlobalEnd = () => {
      isDraggingRef.current = false;
      dragTargetCategoryRef.current = null;
      lastDraggedCellRef.current = null;
    };
    window.addEventListener('mouseup', handleGlobalEnd);
    window.addEventListener('touchend', handleGlobalEnd);
    return () => {
      window.removeEventListener('mouseup', handleGlobalEnd);
      window.removeEventListener('touchend', handleGlobalEnd);
    };
  }, []);

  const handlePixelMouseDown = (e: React.MouseEvent, dateStr: string, hour: number) => {
    e.preventDefault();
    isDraggingRef.current = true;
    const currentCat = timeTracking[dateStr]?.[hour];
    const newCategory = currentCat === activeCategoryId ? null : activeCategoryId;
    dragTargetCategoryRef.current = newCategory;
    lastDraggedCellRef.current = `${dateStr}-${hour}`;

    if (onPaintPixel) {
      onPaintPixel(dateStr, hour, newCategory);
    } else {
      onTogglePixel(dateStr, hour);
    }
  };

  const handlePixelMouseEnter = (dateStr: string, hour: number) => {
    if (!isDraggingRef.current) return;
    const cellKey = `${dateStr}-${hour}`;
    if (lastDraggedCellRef.current === cellKey) return;
    lastDraggedCellRef.current = cellKey;

    const targetCat = dragTargetCategoryRef.current;
    if (onPaintPixel) {
      onPaintPixel(dateStr, hour, targetCat);
    } else {
      const currentCat = timeTracking[dateStr]?.[hour];
      if (targetCat === null && currentCat !== undefined) {
        onTogglePixel(dateStr, hour);
      } else if (targetCat !== null && currentCat !== targetCat) {
        onTogglePixel(dateStr, hour);
      }
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDraggingRef.current) return;
    const touch = e.touches[0];
    if (!touch) return;
    const targetEl = document.elementFromPoint(touch.clientX, touch.clientY);
    const pixelButton = targetEl?.closest('[data-pixel-date]') as HTMLElement | null;
    if (pixelButton) {
      const dStr = pixelButton.getAttribute('data-pixel-date');
      const hourStr = pixelButton.getAttribute('data-pixel-hour');
      if (dStr && hourStr !== null) {
        handlePixelMouseEnter(dStr, parseInt(hourStr, 10));
      }
    }
  };

  const categoryMap: Record<string, TimeCategory> = {};
  timeCategories.forEach(c => {
    categoryMap[c.id] = c;
  });

  const counts: Record<string, number> = {};
  let totalFilledHours = 0;

  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${currentViewYear}-${String(currentViewMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const dayData = timeTracking[dateStr] || {};
    for (let h = 0; h < 24; h++) {
      const catId = dayData[h];
      if (catId) {
        counts[catId] = (counts[catId] || 0) + 1;
        totalFilledHours++;
      }
    }
  }

  return (
    <section className="bg-white dark:bg-slate-900 rounded-2xl p-5 sm:p-6 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-violet-50 dark:bg-violet-950/60 text-violet-600 dark:text-violet-400 border border-violet-200/70 dark:border-violet-800/60 flex items-center justify-center shrink-0">
            <Clock className="w-4 h-4" />
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight truncate">
            Time Tracker 24 Jam Pixel <span className="text-slate-500 dark:text-slate-400 font-medium text-sm">({monthNames[currentViewMonth]} {currentViewYear})</span>
          </h3>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap">
            {totalFilledHours} Jam Tercatat
          </span>

          {!forceExpanded && (
            <button
              type="button"
              onClick={() => setIsCollapsed(prev => !prev)}
              className="h-8 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-colors flex items-center gap-1.5 border border-slate-200 dark:border-slate-700 cursor-pointer whitespace-nowrap"
            >
              {isCollapsed ? (
                <>
                  <Eye className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
                  <span>Show</span>
                </>
              ) : (
                <>
                  <EyeOff className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                  <span>Hide</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      <AnimatePresence initial={false}>
        {!isCollapsed && (
          <motion.div
            key="time-tracker-collapsible"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden space-y-4"
          >
            {/* Brush & Actions Bar */}
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <div className="flex flex-wrap items-center gap-1.5">
                {timeCategories.map(cat => {
                  const isSelected = cat.id === activeCategoryId;
                  return (
                    <div
                      key={cat.id}
                      onClick={() => onSelectCategory(cat.id)}
                      className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer bg-white dark:bg-slate-800/80 ${
                        isSelected
                          ? 'ring-2 ring-slate-900 dark:ring-white border border-transparent'
                          : 'border border-slate-200 dark:border-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: cat.color }} />
                      <span className="text-slate-800 dark:text-slate-100 whitespace-nowrap">{cat.name}</span>
                      <div className="flex items-center gap-0.5 ml-0.5">
                        <button
                          type="button"
                          onClick={e => {
                            e.stopPropagation();
                            onEditCategory(cat);
                          }}
                          title={`Edit ${cat.name}`}
                          className="p-0.5 rounded text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                        >
                          <Edit2 className="w-3 h-3" />
                        </button>
                        {timeCategories.length > 1 && (
                          <button
                            type="button"
                            onClick={e => {
                              e.stopPropagation();
                              onDeleteCategory(cat.id);
                            }}
                            title={`Hapus ${cat.name}`}
                            className="p-0.5 rounded text-slate-400 hover:text-rose-600 cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={onOpenAddCategoryModal}
                  className="h-9 px-3.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Indikator Baru</span>
                </button>
                <button
                  type="button"
                  onClick={onResetMonth}
                  title="Kosongkan Catatan Jam Bulan Ini"
                  aria-label="Kosongkan Catatan Jam Bulan Ini"
                  className="w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-slate-500 hover:text-rose-600 transition-colors flex items-center justify-center cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Pixel Matrix Table */}
            <div
              onTouchMove={handleTouchMove}
              className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 select-none"
            >
              <div className="min-w-[760px] p-4">
                <div className="grid grid-cols-[76px_repeat(24,_1fr)] gap-1 items-center pb-2.5 border-b border-slate-100 dark:border-slate-800 text-[10px] font-mono font-semibold text-slate-400 dark:text-slate-500 text-center tabular-nums">
                  <div className="text-left font-sans pl-1">Tanggal</div>
                  {Array.from({ length: 24 }).map((_, h) => (
                    <div key={`th-hour-${h}`} title={`Pukul ${String(h).padStart(2, '0')}:00`}>
                      {String(h).padStart(2, '0')}
                    </div>
                  ))}
                </div>

                <div className="space-y-1 mt-2">
                  {Array.from({ length: daysInMonth }).map((_, dIdx) => {
                    const day = dIdx + 1;
                    const dateStr = `${currentViewYear}-${String(currentViewMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                    const dayTracking = timeTracking[dateStr] || {};

                    const isCurrentDay =
                      todayDate.getDate() === day &&
                      todayDate.getMonth() === currentViewMonth &&
                      todayDate.getFullYear() === currentViewYear;

                    const isSelectedDay =
                      selectedDate.getDate() === day &&
                      selectedDate.getMonth() === currentViewMonth &&
                      selectedDate.getFullYear() === currentViewYear;

                    let rowStyle = 'hover:bg-slate-50 dark:hover:bg-slate-800/40 rounded-lg py-0.5 transition-colors';
                    if (isSelectedDay) {
                      rowStyle = 'bg-sky-50/80 dark:bg-sky-950/30 rounded-lg py-0.5 ring-1 ring-sky-300 dark:ring-sky-800';
                    }

                    return (
                      <div
                        key={`row-day-${day}`}
                        className={`grid grid-cols-[76px_repeat(24,_1fr)] gap-1 items-center ${rowStyle}`}
                      >
                        <button
                          type="button"
                          onClick={() => onSelectDate(currentViewYear, currentViewMonth, day)}
                          className={`text-left text-xs px-2 cursor-pointer tabular-nums whitespace-nowrap ${
                            isCurrentDay
                              ? 'font-bold text-emerald-600 dark:text-emerald-400'
                              : isSelectedDay
                              ? 'font-bold text-sky-600 dark:text-sky-400'
                              : 'font-medium text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          Tgl {day}
                        </button>

                        {Array.from({ length: 24 }).map((_, h) => {
                          const catId = dayTracking[h];
                          const cat = catId ? categoryMap[catId] : null;

                          return (
                            <button
                              key={`pixel-${day}-${h}`}
                              type="button"
                              data-pixel-date={dateStr}
                              data-pixel-hour={h}
                              onMouseDown={(e) => handlePixelMouseDown(e, dateStr, h)}
                              onMouseEnter={() => handlePixelMouseEnter(dateStr, h)}
                              onTouchStart={(e) => handlePixelMouseDown(e as unknown as React.MouseEvent, dateStr, h)}
                              title={
                                cat
                                  ? `Tgl ${day}, ${String(h).padStart(2, '0')}:00 · ${cat.name}`
                                  : `Tgl ${day}, ${String(h).padStart(2, '0')}:00 · Kosong`
                              }
                              className="h-5 rounded-xs transition-transform cursor-pointer active:scale-90 flex items-center justify-center select-none touch-none"
                              style={{
                                backgroundColor: cat ? cat.color : undefined
                              }}
                            >
                              {!cat && (
                                <span className="w-full h-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/70 dark:hover:bg-slate-700 rounded-xs block pointer-events-none" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Alokasi Waktu Bulan Ini */}
            <div className="bg-slate-50/80 dark:bg-slate-800/40 rounded-xl p-4 border border-slate-200/80 dark:border-slate-800 space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-100">
                <span>Alokasi Waktu Bulan Ini</span>
                <span className="font-mono tabular-nums text-violet-600 dark:text-violet-400">
                  {totalFilledHours} Jam Total
                </span>
              </div>

              <div className="w-full h-2.5 bg-white dark:bg-slate-900 rounded-full overflow-hidden flex border border-slate-200/70 dark:border-slate-700">
                {timeCategories.map(cat => {
                  const count = counts[cat.id] || 0;
                  if (count > 0 && totalFilledHours > 0) {
                    const pct = (count / totalFilledHours) * 100;
                    return (
                      <div
                        key={`stacked-${cat.id}`}
                        style={{ width: `${pct}%`, backgroundColor: cat.color }}
                        title={`${cat.name}: ${count} Jam (${Math.round(pct)}%)`}
                        className="h-full transition-all duration-300"
                      />
                    );
                  }
                  return null;
                })}
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                {totalFilledHours === 0 ? (
                  <span className="text-slate-400">Belum ada alokasi waktu di bulan ini.</span>
                ) : (
                  timeCategories.map(cat => {
                    const count = counts[cat.id] || 0;
                    if (count === 0) return null;
                    return (
                      <div key={`badge-cat-${cat.id}`} className="inline-flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: cat.color }} />
                        <span>{cat.name}:</span>
                        <span className="font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                          {count} Jam
                        </span>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
