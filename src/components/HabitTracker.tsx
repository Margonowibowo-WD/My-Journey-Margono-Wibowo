import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Check, Eye, EyeOff } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { Habit } from '../types';
import { formatDateKey } from '../utils/initialData';

interface HabitTrackerProps {
  habits: Habit[];
  currentViewYear: number;
  currentViewMonth: number;
  selectedDate: Date;
  todayDate: Date;
  onToggleHabitDay: (habitId: string, dateStr: string) => void;
  onEditHabit: (habit: Habit) => void;
  onDeleteHabit: (habitId: string) => void;
  onOpenAddHabitModal: () => void;
  forceExpanded?: boolean;
}

export const normalizeHabitColor = (color: string): string => {
  const legacyMap: Record<string, string> = {
    emerald: '#10b981',
    indigo: '#6366f1',
    amber: '#f59e0b',
    rose: '#e11d48',
    purple: '#8b5cf6'
  };
  return legacyMap[color] || color || '#10b981';
};

const monthNames = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];

export const HabitTracker: React.FC<HabitTrackerProps> = ({
  habits,
  currentViewYear,
  currentViewMonth,
  selectedDate,
  todayDate,
  onToggleHabitDay,
  onEditHabit,
  onDeleteHabit,
  onOpenAddHabitModal,
  forceExpanded
}) => {
  const [isCollapsed, setIsCollapsed] = useState(forceExpanded !== undefined ? !forceExpanded : true);

  useEffect(() => {
    if (forceExpanded !== undefined) {
      setIsCollapsed(!forceExpanded);
    }
  }, [forceExpanded]);

  const daysInMonth = new Date(currentViewYear, currentViewMonth + 1, 0).getDate();
  const todayStr = formatDateKey(todayDate);
  const selectedStr = formatDateKey(selectedDate);

  const completedHabitsCount = habits.filter(h => !!(h.completions && h.completions[selectedStr])).length;
  const habitDailyPct = habits.length > 0 ? Math.round((completedHabitsCount / habits.length) * 100) : 0;

  return (
    <section className="bg-white dark:bg-slate-900 rounded-2xl p-5 sm:p-6 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200/70 dark:border-emerald-800/60 flex items-center justify-center shrink-0">
            <Check className="w-4 h-4 stroke-[2.5]" />
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight truncate">
            Habit Tracker Matrix <span className="text-slate-500 dark:text-slate-400 font-medium text-sm">({monthNames[currentViewMonth]} {currentViewYear})</span>
          </h3>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap">
            {habits.length} Kebiasaan
          </span>

          {!forceExpanded && (
            <button
              type="button"
              onClick={() => setIsCollapsed(prev => !prev)}
              className="h-8 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-colors flex items-center gap-1.5 border border-slate-200 dark:border-slate-700 cursor-pointer whitespace-nowrap"
            >
              {isCollapsed ? (
                <>
                  <Eye className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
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
            key="habit-matrix-collapsible"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs text-slate-600 dark:text-slate-300 font-medium">
                Tanggal Aktif:{' '}
                <strong className="text-slate-900 dark:text-white">
                  {selectedDate.getDate()} {monthNames[selectedDate.getMonth()]} {selectedDate.getFullYear()}
                </strong>
              </div>
              <button
                type="button"
                onClick={onOpenAddHabitModal}
                className="h-9 px-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer self-start sm:self-auto whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Kebiasaan</span>
              </button>
            </div>

            {habits.length > 0 && (
              <div
                className={`p-3.5 rounded-xl border space-y-2 ${
                  habitDailyPct === 100
                    ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800'
                    : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200/80 dark:border-slate-800'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-slate-800 dark:text-slate-100 truncate">
                    {habitDailyPct === 100
                      ? 'Semua habit hari ini tuntas 100%'
                      : `Progres Habit (${selectedDate.getDate()} ${monthNames[selectedDate.getMonth()]}) · ${completedHabitsCount}/${habits.length}`}
                  </span>
                  <span className="font-bold font-mono tabular-nums text-emerald-600 dark:text-emerald-400 shrink-0">
                    {habitDailyPct}%
                  </span>
                </div>
                <div className="w-full h-2 bg-white dark:bg-slate-900 rounded-full overflow-hidden border border-slate-200/80 dark:border-slate-700">
                  <motion.div
                    className="h-full rounded-full bg-emerald-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${habitDailyPct}%` }}
                    transition={{ type: 'spring', stiffness: 90, damping: 16 }}
                  />
                </div>
              </div>
            )}

            {/* Matrix Table */}
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <div className="min-w-[780px] p-4">
                <div
                  className="grid gap-1 items-center pb-2.5 border-b border-slate-100 dark:border-slate-800 text-[11px] font-semibold text-slate-400 dark:text-slate-500 tabular-nums"
                  style={{
                    gridTemplateColumns: `190px repeat(${daysInMonth}, minmax(22px, 1fr)) 60px`
                  }}
                >
                  <div>Kebiasaan</div>
                  {Array.from({ length: daysInMonth }).map((_, idx) => {
                    const day = idx + 1;
                    const cellDate = new Date(currentViewYear, currentViewMonth, day);
                    const cellDateStr = formatDateKey(cellDate);
                    const isCurrentDay = cellDateStr === todayStr;
                    const isSelectedDayCol = cellDateStr === selectedStr;

                    let colHighlightClass = '';
                    if (isCurrentDay) {
                      colHighlightClass = 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 rounded-md font-bold';
                    } else if (isSelectedDayCol) {
                      colHighlightClass = 'bg-sky-500/15 text-sky-700 dark:text-sky-300 rounded-md font-bold';
                    }

                    return (
                      <div key={`header-day-${day}`} className={`text-center py-1 ${colHighlightClass}`}>
                        {day}
                      </div>
                    );
                  })}
                  <div className="text-center">Aksi</div>
                </div>

                <div className="space-y-1.5 mt-2.5">
                  {habits.length === 0 ? (
                    <div className="text-center py-8 text-slate-400 text-xs font-medium">
                      Belum ada kebiasaan yang ditambahkan.
                    </div>
                  ) : (
                    habits.map(habit => {
                      const hexColor = normalizeHabitColor(habit.color);
                      return (
                        <div
                          key={habit.id}
                          className="grid gap-1 items-center py-0.5 rounded-lg hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                          style={{
                            gridTemplateColumns: `190px repeat(${daysInMonth}, minmax(22px, 1fr)) 60px`
                          }}
                        >
                          <div className="flex items-center gap-2 min-w-0 pr-2 pl-1">
                            <span
                              className="w-2.5 h-2.5 rounded-full shrink-0"
                              style={{ backgroundColor: hexColor }}
                            />
                            <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate" title={habit.name}>
                              {habit.name}
                            </span>
                          </div>

                          {Array.from({ length: daysInMonth }).map((_, idx) => {
                            const day = idx + 1;
                            const dateStr = `${currentViewYear}-${String(currentViewMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                            const isDone = !!(habit.completions && habit.completions[dateStr]);
                            const isCurrentDay = dateStr === todayStr;
                            const isSelectedDayCol = dateStr === selectedStr;

                            let colRing = '';
                            if (isCurrentDay) {
                              colRing = 'ring-1 ring-emerald-500/70';
                            } else if (isSelectedDayCol) {
                              colRing = 'ring-1 ring-sky-500/70';
                            }

                            return (
                              <button
                                key={`habit-${habit.id}-day-${day}`}
                                type="button"
                                onClick={() => onToggleHabitDay(habit.id, dateStr)}
                                className={`h-6 w-full rounded-md cursor-pointer transition-transform active:scale-90 flex items-center justify-center text-[10px] font-bold select-none ${colRing} ${
                                  isDone
                                    ? 'text-white'
                                    : 'bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700'
                                }`}
                                style={isDone ? { backgroundColor: hexColor } : undefined}
                                title={`${habit.name} · ${day} ${monthNames[currentViewMonth]}`}
                              >
                                {isDone ? '✓' : ''}
                              </button>
                            );
                          })}

                          <div className="flex items-center justify-center gap-0.5">
                            <button
                              type="button"
                              onClick={() => onEditHabit(habit)}
                              className="p-1 rounded-lg text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 transition-colors cursor-pointer"
                              title="Edit Kebiasaan"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onDeleteHabit(habit.id)}
                              className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors cursor-pointer"
                              title="Hapus Kebiasaan"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
