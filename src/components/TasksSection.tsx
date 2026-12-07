import React, { useState } from 'react';
import {
  Plus,
  Edit2,
  Trash2,
  ListTodo,
  Calendar,
  Clock,
  Info,
  Repeat,
  StickyNote,
  Eye,
  EyeOff,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { DailyTask, ScheduledTask } from '../types';
import { formatDateKey } from '../utils/initialData';

interface TasksSectionProps {
  selectedDate: Date;
  todayDate: Date;
  dailyTasks: DailyTask[];
  scheduledTasks: ScheduledTask[];
  nationalHolidays: Record<string, string>;
  onToggleDailyTask: (id: string) => void;
  onEditDailyTask?: (task: DailyTask) => void;
  onDeleteDailyTask: (id: string) => void;
  onOpenAddDailyTask: () => void;
  onToggleScheduledTask: (id: string) => void;
  onEditScheduledTask: (task: ScheduledTask) => void;
  onDeleteScheduledTask: (id: string) => void;
  onOpenAddScheduledTask: () => void;
  onAdvanceRecurringScheduledTask?: (id: string) => void;
  forceExpanded?: boolean;
}

export function calculateDaysRemaining(deadlineStr: string): number {
  if (!deadlineStr) return 999;
  const target = new Date(deadlineStr + 'T23:59:59');
  const now = new Date();
  const diffTime = target.getTime() - now.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

export function getDeadlineColorStyle(days: number) {
  if (days <= 0) {
    return {
      label: 'Expired',
      badgeClass: 'bg-rose-600 text-white',
      textClass: 'text-rose-600 dark:text-rose-400',
      borderClass: 'border-rose-300 dark:border-rose-800/80',
      isMepet: true
    };
  }
  if (days >= 1 && days <= 5) {
    return {
      label: 'Mepet Deadline',
      badgeClass: 'bg-rose-600 text-white',
      textClass: 'text-rose-600 dark:text-rose-400',
      borderClass: 'border-rose-300 dark:border-rose-800/80',
      isMepet: true
    };
  }
  if (days >= 6 && days <= 10) {
    return {
      label: 'Segera',
      badgeClass: 'bg-amber-500 text-slate-950',
      textClass: 'text-amber-600 dark:text-amber-400',
      borderClass: 'border-amber-200 dark:border-amber-800/60',
      isMepet: false
    };
  }
  if (days >= 11 && days <= 15) {
    return {
      label: 'Siap2',
      badgeClass: 'bg-emerald-600 text-white',
      textClass: 'text-emerald-600 dark:text-emerald-400',
      borderClass: 'border-emerald-200 dark:border-emerald-800/60',
      isMepet: false
    };
  }
  return {
    label: 'Masih Lama',
    badgeClass: 'bg-sky-600 text-white',
    textClass: 'text-sky-600 dark:text-sky-400',
    borderClass: 'border-slate-200 dark:border-slate-800',
    isMepet: false
  };
}

export const TasksSection: React.FC<TasksSectionProps> = ({
  selectedDate,
  todayDate,
  dailyTasks,
  scheduledTasks,
  onToggleDailyTask,
  onEditDailyTask,
  onDeleteDailyTask,
  onOpenAddDailyTask,
  onToggleScheduledTask,
  onEditScheduledTask,
  onDeleteScheduledTask,
  onOpenAddScheduledTask,
  forceExpanded
}) => {
  const [activeTab, setActiveTab] = useState<'daily' | 'scheduled'>('daily');
  const [scheduledFilter, setScheduledFilter] = useState<'all' | 'mepet' | 'active' | 'done'>('all');
  const [openNotesId, setOpenNotesId] = useState<string | null>(null);
  const [showInfoTooltip, setShowInfoTooltip] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(forceExpanded !== undefined ? !forceExpanded : true);

  React.useEffect(() => {
    if (forceExpanded !== undefined) {
      setIsCollapsed(!forceExpanded);
    }
  }, [forceExpanded]);

  const shortMonthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const selectedStr = formatDateKey(selectedDate);
  const isToday = selectedStr === formatDateKey(todayDate);
  const selectedYear = selectedDate.getFullYear();

  const myDailyList = dailyTasks.filter(t => t.dateStr === selectedStr);
  const pendingCount = myDailyList.filter(t => !t.completed).length;
  const completedDailyCount = myDailyList.filter(t => t.completed).length;
  const dailyPct = myDailyList.length > 0 ? Math.round((completedDailyCount / myDailyList.length) * 100) : 0;

  const sortedDaily = [...myDailyList].sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    return 0;
  });

  const sortedScheduled = [...scheduledTasks].sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    return calculateDaysRemaining(a.deadline) - calculateDaysRemaining(b.deadline);
  });

  const filteredScheduled = sortedScheduled.filter(task => {
    if (scheduledFilter === 'mepet') return !task.completed && calculateDaysRemaining(task.deadline) <= 5;
    if (scheduledFilter === 'active') return !task.completed;
    if (scheduledFilter === 'done') return task.completed;
    return true;
  });

  const completedScheduledCount = scheduledTasks.filter(t => t.completed).length;
  const scheduledPct = scheduledTasks.length > 0 ? Math.round((completedScheduledCount / scheduledTasks.length) * 100) : 0;
  const mepetCount = scheduledTasks.filter(t => !t.completed && calculateDaysRemaining(t.deadline) <= 5).length;

  const repeatLabels: Record<string, string> = {
    daily: 'Harian',
    weekly: 'Mingguan',
    monthly: 'Bulanan',
    '3months': 'Per 3 Bulan',
    '6months': 'Per 6 Bulan',
    yearly: 'Tahunan'
  };

  return (
    <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs overflow-hidden">
      <div className="px-5 sm:px-6 pt-5 pb-4">
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200/70 dark:border-indigo-800/60 flex items-center justify-center shrink-0">
              <ListTodo className="w-4 h-4" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight truncate">
              Pekerjaan Saya
            </h3>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap">
              {myDailyList.length + scheduledTasks.length} Agenda
            </span>

            {!forceExpanded && (
              <button
                type="button"
                onClick={() => setIsCollapsed(prev => !prev)}
                className="h-8 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-colors flex items-center gap-1.5 border border-slate-200 dark:border-slate-700 cursor-pointer whitespace-nowrap"
              >
                {isCollapsed ? (
                  <>
                    <Eye className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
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
              key="tasks-collapsible-content"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              {/* Sub-Tab Switcher */}
              <div className="pt-4 pb-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700/60 gap-1">
                  <button
                    type="button"
                    onClick={() => setActiveTab('daily')}
                    className={`py-2 px-3.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors flex items-center justify-between gap-2 cursor-pointer whitespace-nowrap ${
                      activeTab === 'daily'
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <Calendar className="w-4 h-4 text-slate-500 shrink-0" />
                      <span className="truncate">Catatan Harian</span>
                    </span>
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
                      {pendingCount > 0 ? `${pendingCount} Belum` : myDailyList.length > 0 ? 'Tuntas' : '0'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('scheduled')}
                    className={`py-2 px-3.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors flex items-center justify-between gap-2 cursor-pointer whitespace-nowrap ${
                      activeTab === 'scheduled'
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <Clock className="w-4 h-4 text-indigo-500 shrink-0" />
                      <span className="truncate">Catatan Jangan Sampai Lupa</span>
                    </span>
                    <span className="text-xs font-semibold tabular-nums shrink-0 flex items-center gap-2">
                      {mepetCount > 0 && (
                        <span className="text-rose-600 dark:text-rose-400 font-bold">{mepetCount} Mepet</span>
                      )}
                      <span className="text-slate-500 dark:text-slate-400">{scheduledTasks.length}</span>
                    </span>
                  </button>
                </div>
              </div>

              <div className="pt-1 pb-2">
                <AnimatePresence mode="wait">
                  {activeTab === 'daily' ? (
                    <motion.div
                      key="tab-content-daily"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                    >
                      {/* Catatan Harian (Warna Netral Nyaman) */}
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-3 flex-wrap">
                          <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200 font-semibold">
                            <span>
                              {selectedDate.getDate()} {shortMonthNames[selectedDate.getMonth()]} {selectedYear}
                            </span>
                            {isToday && (
                              <>
                                <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">·</span>
                                <span className="text-slate-500 dark:text-slate-400 font-medium">Hari Ini</span>
                              </>
                            )}
                            {myDailyList.length > 0 && (
                              <>
                                <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">·</span>
                                <span className="text-slate-500 dark:text-slate-400 font-medium tabular-nums">
                                  {pendingCount > 0 ? `${pendingCount} belum selesai` : 'Semua tuntas'}
                                </span>
                              </>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={onOpenAddDailyTask}
                            className="h-9 px-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-700 dark:hover:bg-slate-600 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap shrink-0"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Tambah Tugas</span>
                          </button>
                        </div>

                        {myDailyList.length > 0 && (
                          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 space-y-2">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-medium text-slate-600 dark:text-slate-300">
                                {dailyPct === 100
                                  ? 'Target harian tuntas 100%'
                                  : `${completedDailyCount} dari ${myDailyList.length} tugas selesai`}
                              </span>
                              <span className="font-bold font-mono tabular-nums text-slate-800 dark:text-slate-200">
                                {dailyPct}%
                              </span>
                            </div>
                            <div className="w-full h-2 bg-white dark:bg-slate-900 rounded-full overflow-hidden border border-slate-200/80 dark:border-slate-700">
                              <motion.div
                                className="h-full rounded-full bg-slate-700 dark:bg-slate-400"
                                initial={{ width: 0 }}
                                animate={{ width: `${dailyPct}%` }}
                                transition={{ type: 'spring', stiffness: 90, damping: 16 }}
                              />
                            </div>
                          </div>
                        )}

                        <div className="space-y-2">
                          {sortedDaily.length === 0 ? (
                            <div className="text-center py-8 px-4 text-slate-500 dark:text-slate-400 text-xs font-body bg-slate-50/70 dark:bg-slate-800/30 rounded-xl border border-dashed border-slate-200 dark:border-slate-800 space-y-2">
                              <p>
                                Belum ada catatan harian untuk {selectedDate.getDate()} {shortMonthNames[selectedDate.getMonth()]} {selectedYear}.
                              </p>
                              <button
                                type="button"
                                onClick={onOpenAddDailyTask}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-xs hover:bg-slate-50 transition-colors cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                                <span>Catat Tugas Pertama</span>
                              </button>
                            </div>
                          ) : (
                            sortedDaily.map(task => (
                              <div
                                key={task.id}
                                className={`px-3.5 py-2.5 rounded-xl border flex items-center justify-between gap-3 transition-colors ${
                                  task.completed
                                    ? 'bg-slate-50/70 dark:bg-slate-900/40 border-slate-200/60 dark:border-slate-800/60 opacity-65'
                                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                                }`}
                              >
                                <label className="flex items-center gap-3 flex-1 min-w-0 cursor-pointer">
                                  <input
                                    type="checkbox"
                                    checked={task.completed}
                                    onChange={() => onToggleDailyTask(task.id)}
                                    className="w-4 h-4 rounded text-slate-700 focus:ring-slate-500 cursor-pointer accent-slate-700 dark:accent-slate-400 shrink-0"
                                  />
                                  <span
                                    className={`text-xs sm:text-sm font-medium truncate ${
                                      task.completed
                                        ? 'line-through text-slate-400 dark:text-slate-500'
                                        : 'text-slate-800 dark:text-slate-100'
                                    }`}
                                  >
                                    {task.title}
                                  </span>
                                </label>
                                <div className="flex items-center gap-1 shrink-0">
                                  {onEditDailyTask && (
                                    <button
                                      type="button"
                                      onClick={() => onEditDailyTask(task)}
                                      className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors cursor-pointer"
                                      title="Edit Catatan Harian"
                                    >
                                      <Edit2 className="w-3.5 h-3.5" />
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() => onDeleteDailyTask(task.id)}
                                    className="p-1.5 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/50 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                                    title="Hapus"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="tab-content-scheduled"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="space-y-4">
                        {/* Filter & Aksi */}
                        <div className="flex items-center justify-between gap-3 flex-wrap">
                          <div className="flex items-center gap-2 flex-wrap">
                            <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700/60">
                              {[
                                { id: 'all', label: 'Semua' },
                                { id: 'mepet', label: `Mepet (${mepetCount})` },
                                { id: 'active', label: 'Aktif' },
                                { id: 'done', label: 'Selesai' }
                              ].map(opt => (
                                <button
                                  key={opt.id}
                                  type="button"
                                  onClick={() => setScheduledFilter(opt.id as typeof scheduledFilter)}
                                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                                    scheduledFilter === opt.id
                                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs'
                                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                                  }`}
                                >
                                  {opt.label}
                                </button>
                              ))}
                            </div>

                            {/* Info Indikator Sisa Hari */}
                            <div className="relative inline-block">
                              <button
                                type="button"
                                onClick={() => setShowInfoTooltip(prev => !prev)}
                                className="w-7 h-7 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-center transition-colors cursor-pointer"
                                title="Info Indikator Sisa Hari"
                                aria-label="Info Indikator Sisa Hari"
                              >
                                <Info className="w-3.5 h-3.5" />
                              </button>

                              {showInfoTooltip && (
                                <div className="absolute left-0 top-full mt-2 z-40 w-60 p-3 rounded-xl bg-white dark:bg-slate-900 shadow-xl border border-slate-200 dark:border-slate-700 text-xs space-y-1.5">
                                  <div className="font-bold text-slate-900 dark:text-white pb-1 border-b border-slate-100 dark:border-slate-800">
                                    Indikator Batas Waktu
                                  </div>
                                  <div className="flex justify-between text-rose-600 dark:text-rose-400 font-semibold">
                                    <span>1 – 5 Hari</span>
                                    <span>Mepet Deadline</span>
                                  </div>
                                  <div className="flex justify-between text-amber-600 dark:text-amber-400 font-semibold">
                                    <span>6 – 10 Hari</span>
                                    <span>Segera</span>
                                  </div>
                                  <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-semibold">
                                    <span>11 – 15 Hari</span>
                                    <span>Siap2</span>
                                  </div>
                                  <div className="flex justify-between text-sky-600 dark:text-sky-400 font-semibold">
                                    <span>&gt; 15 Hari</span>
                                    <span>Masih Lama</span>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={onOpenAddScheduledTask}
                            className="h-9 px-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap shrink-0"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Tambah Catatan</span>
                          </button>
                        </div>

                        {scheduledTasks.length > 0 && (
                          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 space-y-2">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-medium text-slate-600 dark:text-slate-300">
                                {scheduledPct === 100
                                  ? 'Semua catatan jatuh tempo tuntas 100%'
                                  : `${completedScheduledCount} dari ${scheduledTasks.length} catatan selesai`}
                              </span>
                              <span className="font-bold font-mono tabular-nums text-indigo-600 dark:text-indigo-400">
                                {scheduledPct}%
                              </span>
                            </div>
                            <div className="w-full h-2 bg-white dark:bg-slate-900 rounded-full overflow-hidden border border-slate-200/80 dark:border-slate-700">
                              <motion.div
                                className={`h-full rounded-full ${
                                  scheduledPct === 100 ? 'bg-emerald-500' : 'bg-indigo-600'
                                }`}
                                initial={{ width: 0 }}
                                animate={{ width: `${scheduledPct}%` }}
                                transition={{ type: 'spring', stiffness: 90, damping: 16 }}
                              />
                            </div>
                          </div>
                        )}

                        <div className="space-y-2.5">
                          {filteredScheduled.length === 0 ? (
                            <div className="text-center py-8 px-4 text-slate-500 dark:text-slate-400 text-xs font-body bg-slate-50/70 dark:bg-slate-800/30 rounded-xl border border-dashed border-slate-200 dark:border-slate-800">
                              Tidak ada catatan pada filter ini.
                            </div>
                          ) : (
                            filteredScheduled.map(task => {
                              const days = calculateDaysRemaining(task.deadline);
                              const style = getDeadlineColorStyle(days);
                              const isTaskMepet = style.isMepet && !task.completed;
                              const repeatLabel = task.repeat && repeatLabels[task.repeat];
                              const isNotesOpen = openNotesId === task.id;

                              return (
                                <div
                                  key={task.id}
                                  className={`p-3.5 rounded-xl border transition-colors ${
                                    task.completed
                                      ? 'bg-slate-50/70 dark:bg-slate-900/40 border-slate-200/60 dark:border-slate-800/60 opacity-65'
                                      : isTaskMepet
                                      ? 'task-mepet-deadline-pulse'
                                      : `bg-white dark:bg-slate-900 ${style.borderClass} hover:border-slate-300 dark:hover:border-slate-700`
                                  }`}
                                >
                                  <div className="flex items-start justify-between gap-3">
                                    <div className="flex items-start gap-3 flex-1 min-w-0">
                                      <input
                                        type="checkbox"
                                        checked={task.completed}
                                        onChange={() => onToggleScheduledTask(task.id)}
                                        className="w-4 h-4 mt-0.5 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer accent-indigo-600 shrink-0"
                                      />
                                      <div className="min-w-0 flex-1 space-y-1.5">
                                        <p
                                          className={`text-xs sm:text-sm font-semibold leading-snug ${
                                            task.completed
                                              ? 'line-through text-slate-400 dark:text-slate-500'
                                              : 'text-slate-900 dark:text-slate-100'
                                          }`}
                                        >
                                          {task.title}
                                        </p>

                                        {/* Clean Unboxed Metadata Line */}
                                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                                          <span className="text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                                            {task.deadline || 'Tanpa Batas'}
                                          </span>

                                          <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>

                                          {task.completed ? (
                                            <span className="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400">
                                              <Check className="w-3 h-3" />
                                              <span>Selesai</span>
                                            </span>
                                          ) : (
                                            <span className={`font-bold tabular-nums ${style.textClass}`}>
                                              {days > 0 ? `${days} Hari Lagi` : 'Lewat Deadline'} ({style.label})
                                            </span>
                                          )}

                                          {repeatLabel && (
                                            <>
                                              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
                                              <span className="inline-flex items-center gap-1 text-indigo-600 dark:text-indigo-400 font-medium">
                                                <Repeat className="w-3 h-3" />
                                                <span>{repeatLabel}</span>
                                              </span>
                                            </>
                                          )}

                                          {task.notes && (
                                            <>
                                              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
                                              <button
                                                type="button"
                                                onClick={() => setOpenNotesId(isNotesOpen ? null : task.id)}
                                                className="inline-flex items-center gap-1 font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                                              >
                                                <StickyNote className="w-3 h-3" />
                                                <span>{isNotesOpen ? 'Tutup Keterangan' : 'Keterangan'}</span>
                                              </button>
                                            </>
                                          )}
                                        </div>

                                        {task.notes && isNotesOpen && (
                                          <div className="mt-2 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 font-body whitespace-pre-wrap leading-relaxed">
                                            {task.notes}
                                          </div>
                                        )}
                                      </div>
                                    </div>

                                    <div className="flex items-center gap-1 shrink-0">
                                      <button
                                        type="button"
                                        onClick={() => onEditScheduledTask(task)}
                                        className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-indigo-600 transition-colors cursor-pointer"
                                        title="Edit Catatan"
                                      >
                                        <Edit2 className="w-3.5 h-3.5" />
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => onDeleteScheduledTask(task.id)}
                                        className="p-1.5 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/50 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                                        title="Hapus"
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              );
                            })
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
