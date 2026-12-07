import React, { useState, useEffect, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  Clock,
  Play,
  Pause,
  RotateCcw,
  Maximize2,
  Minimize2,
  Palette,
  CheckCircle2,
  ClipboardList,
  ListTodo,
  CalendarClock,
  Check,
  Plus,
  X,
  StickyNote,
  AlertCircle,
  BookOpen,
  Repeat
} from 'lucide-react';
import { motion } from 'framer-motion';
import { DailyTask, ScheduledTask } from '../types';
import { formatDateKey } from '../utils/initialData';
import { calculateDaysRemaining } from './TasksSection';

export type FocusThemeKey = 'red' | 'blue' | 'emerald' | 'purple' | 'amber';

export const FOCUS_THEMES: Record<FocusThemeKey, {
  id: FocusThemeKey;
  name: string;
  emoji: string;
  dotColor: string;
  ringColor: string;
  cardBg: string;
  cardBorder: string;
  accentBar: string;
  badgeBg: string;
  badgePulse: string;
  timerText: string;
  progressBar: string;
  progressTrack: string;
  playBtn: string;
  playShadow: string;
  presetActive: string;
  presetInactive: string;
  stepperInput: string;
  screenPulseClass: string;
  screenRadialBg: string;
  screenRingBorder: string;
  screenRingGlow: string;
  screenPlayBtn: string;
}> = {
  red: {
    id: 'red',
    name: 'Merah Delima',
    emoji: '🍅',
    dotColor: 'bg-rose-500',
    ringColor: 'ring-rose-400',
    cardBg: 'bg-white dark:bg-slate-900',
    cardBorder: 'border-slate-200/90 dark:border-slate-800',
    accentBar: 'bg-rose-500',
    badgeBg: 'bg-rose-600',
    badgePulse: 'bg-rose-500',
    timerText: 'text-rose-700 dark:text-rose-300',
    progressBar: 'from-rose-500 to-pink-500',
    progressTrack: 'border-slate-200 dark:border-slate-700',
    playBtn: 'bg-rose-600 hover:bg-rose-700',
    playShadow: 'shadow-rose-500/15',
    presetActive: 'bg-rose-600 text-white',
    presetInactive: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700',
    stepperInput: 'border-slate-200 dark:border-slate-700',
    screenPulseClass: 'animate-red-pulse-screen',
    screenRadialBg: 'from-rose-900/50 via-red-950/85 to-slate-950',
    screenRingBorder: 'border-rose-500/60 shadow-[0_0_60px_rgba(244,63,94,0.45)]',
    screenRingGlow: 'bg-rose-600/20',
    screenPlayBtn: 'bg-rose-600 hover:bg-rose-700 shadow-rose-500/30'
  },
  blue: {
    id: 'blue',
    name: 'Biru Samudra',
    emoji: '🌊',
    dotColor: 'bg-sky-500',
    ringColor: 'ring-sky-400',
    cardBg: 'bg-white dark:bg-slate-900',
    cardBorder: 'border-slate-200/90 dark:border-slate-800',
    accentBar: 'bg-sky-500',
    badgeBg: 'bg-sky-600',
    badgePulse: 'bg-sky-500',
    timerText: 'text-sky-700 dark:text-sky-300',
    progressBar: 'from-sky-500 to-blue-600',
    progressTrack: 'border-slate-200 dark:border-slate-700',
    playBtn: 'bg-sky-600 hover:bg-sky-700',
    playShadow: 'shadow-sky-500/15',
    presetActive: 'bg-sky-600 text-white',
    presetInactive: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700',
    stepperInput: 'border-slate-200 dark:border-slate-700',
    screenPulseClass: 'animate-blue-pulse-screen',
    screenRadialBg: 'from-sky-900/50 via-blue-950/85 to-slate-950',
    screenRingBorder: 'border-sky-500/60 shadow-[0_0_60px_rgba(14,165,233,0.45)]',
    screenRingGlow: 'bg-sky-600/20',
    screenPlayBtn: 'bg-sky-600 hover:bg-sky-700 shadow-sky-500/30'
  },
  emerald: {
    id: 'emerald',
    name: 'Hijau Zamrud',
    emoji: '🍃',
    dotColor: 'bg-emerald-500',
    ringColor: 'ring-emerald-400',
    cardBg: 'bg-white dark:bg-slate-900',
    cardBorder: 'border-slate-200/90 dark:border-slate-800',
    accentBar: 'bg-emerald-500',
    badgeBg: 'bg-emerald-600',
    badgePulse: 'bg-emerald-500',
    timerText: 'text-emerald-700 dark:text-emerald-300',
    progressBar: 'from-emerald-500 to-teal-500',
    progressTrack: 'border-slate-200 dark:border-slate-700',
    playBtn: 'bg-emerald-600 hover:bg-emerald-700',
    playShadow: 'shadow-emerald-500/15',
    presetActive: 'bg-emerald-600 text-white',
    presetInactive: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700',
    stepperInput: 'border-slate-200 dark:border-slate-700',
    screenPulseClass: 'animate-emerald-pulse-screen',
    screenRadialBg: 'from-emerald-900/50 via-teal-950/85 to-slate-950',
    screenRingBorder: 'border-emerald-500/60 shadow-[0_0_60px_rgba(16,185,129,0.45)]',
    screenRingGlow: 'bg-emerald-600/20',
    screenPlayBtn: 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-500/30'
  },
  purple: {
    id: 'purple',
    name: 'Ungu Royal',
    emoji: '🔮',
    dotColor: 'bg-purple-500',
    ringColor: 'ring-purple-400',
    cardBg: 'bg-white dark:bg-slate-900',
    cardBorder: 'border-slate-200/90 dark:border-slate-800',
    accentBar: 'bg-purple-500',
    badgeBg: 'bg-purple-600',
    badgePulse: 'bg-purple-500',
    timerText: 'text-purple-700 dark:text-purple-300',
    progressBar: 'from-purple-500 to-violet-600',
    progressTrack: 'border-slate-200 dark:border-slate-700',
    playBtn: 'bg-purple-600 hover:bg-purple-700',
    playShadow: 'shadow-purple-500/15',
    presetActive: 'bg-purple-600 text-white',
    presetInactive: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700',
    stepperInput: 'border-slate-200 dark:border-slate-700',
    screenPulseClass: 'animate-purple-pulse-screen',
    screenRadialBg: 'from-purple-900/50 via-violet-950/85 to-slate-950',
    screenRingBorder: 'border-purple-500/60 shadow-[0_0_60px_rgba(168,85,247,0.45)]',
    screenRingGlow: 'bg-purple-600/20',
    screenPlayBtn: 'bg-purple-600 hover:bg-purple-700 shadow-purple-500/30'
  },
  amber: {
    id: 'amber',
    name: 'Oranye Emas',
    emoji: '⚡',
    dotColor: 'bg-amber-500',
    ringColor: 'ring-amber-400',
    cardBg: 'bg-white dark:bg-slate-900',
    cardBorder: 'border-slate-200/90 dark:border-slate-800',
    accentBar: 'bg-amber-500',
    badgeBg: 'bg-amber-600',
    badgePulse: 'bg-amber-500',
    timerText: 'text-amber-700 dark:text-amber-300',
    progressBar: 'from-amber-500 to-orange-500',
    progressTrack: 'border-slate-200 dark:border-slate-700',
    playBtn: 'bg-amber-600 hover:bg-amber-700',
    playShadow: 'shadow-amber-500/15',
    presetActive: 'bg-amber-600 text-white',
    presetInactive: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700',
    stepperInput: 'border-slate-200 dark:border-slate-700',
    screenPulseClass: 'animate-amber-pulse-screen',
    screenRadialBg: 'from-amber-900/50 via-orange-950/85 to-slate-950',
    screenRingBorder: 'border-amber-500/60 shadow-[0_0_60px_rgba(245,158,11,0.45)]',
    screenRingGlow: 'bg-amber-600/20',
    screenPlayBtn: 'bg-amber-600 hover:bg-amber-700 shadow-amber-500/30'
  }
};

interface CalendarSectionProps {
  currentViewYear: number;
  currentViewMonth: number;
  selectedDate: Date;
  todayDate: Date;
  dailyTasks: DailyTask[];
  scheduledTasks: ScheduledTask[];
  nationalHolidays: Record<string, string>;
  onSelectDate: (year: number, month: number, day: number) => void;
  onNavigateMonth: (step: number) => void;
  onGoToToday: () => void;
  onOpenJournalTab: () => void;
  onOpenPersonalNotes?: () => void;
  onCompleteFocusSession?: () => void;
  onPlayClickSound?: () => void;
  onToggleDailyTask?: (id: string) => void;
  onToggleScheduledTask?: (id: string) => void;
  onAddDailyTask?: (title: string, dateStr: string, priority: 'high' | 'medium' | 'low') => void;
}

export const CalendarSection: React.FC<CalendarSectionProps> = ({
  currentViewYear,
  currentViewMonth,
  selectedDate,
  todayDate,
  dailyTasks,
  scheduledTasks,
  nationalHolidays,
  onSelectDate,
  onNavigateMonth,
  onGoToToday,
  onOpenJournalTab,
  onOpenPersonalNotes,
  onCompleteFocusSession,
  onPlayClickSound,
  onToggleDailyTask,
  onToggleScheduledTask,
  onAddDailyTask
}) => {
  const [focusMinutes, setFocusMinutes] = useState<number>(25);
  const [secondsRemaining, setSecondsRemaining] = useState<number>(25 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [isFullScreenFocus, setIsFullScreenFocus] = useState<boolean>(false);
  const [focusTheme, setFocusTheme] = useState<FocusThemeKey>(() => {
    try {
      const saved = localStorage.getItem('margono_focus_timer_theme') as FocusThemeKey;
      if (saved && FOCUS_THEMES[saved]) return saved;
    } catch {
      // ignore
    }
    return 'red';
  });

  const [hoveredCellDate, setHoveredCellDate] = useState<string | null>(null);
  const [addingTaskDate, setAddingTaskDate] = useState<string | null>(null);
  const [quickTaskTitles, setQuickTaskTitles] = useState<Record<string, string>>({});
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleCellMouseEnter = (dateStr: string) => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    setHoveredCellDate(dateStr);
  };

  const handleCellMouseLeave = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    hoverTimeoutRef.current = setTimeout(() => {
      setHoveredCellDate(null);
    }, 220);
  };

  const handlePopupMouseEnter = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
  };

  const handlePopupMouseLeave = () => {
    handleCellMouseLeave();
  };

  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    };
  }, []);

  const repeatDisplayMap: Record<string, string> = {
    daily: 'Harian',
    weekly: 'Mingguan',
    monthly: 'Bulanan',
    '3months': 'Per 3 Bulan',
    '6months': 'Per 6 Bulan',
    yearly: 'Tahunan'
  };

  const getDeadlineStatus = (deadlineStr: string) => {
    const daysLeft = calculateDaysRemaining(deadlineStr);
    if (daysLeft <= 0) {
      return {
        daysLeft,
        isMepet: true,
        label: 'Expired',
        badgeText: daysLeft === 0 ? 'Hari Ini' : `Lewat ${Math.abs(daysLeft)}h`,
        badgeStyle: 'bg-rose-600 text-white border border-rose-400/60 font-bold',
        cardStyle: 'border-rose-500/60 bg-rose-950/60 hover:bg-rose-900/50',
        dotClass: 'bg-rose-500'
      };
    }
    if (daysLeft <= 5) {
      return {
        daysLeft,
        isMepet: true,
        label: 'Mepet',
        badgeText: `${daysLeft}h · Mepet`,
        badgeStyle: 'bg-rose-600 text-white border border-rose-400/60 font-bold',
        cardStyle: 'border-rose-500/50 bg-rose-950/50 hover:bg-rose-900/45',
        dotClass: 'bg-rose-500'
      };
    }
    if (daysLeft <= 10) {
      return {
        daysLeft,
        isMepet: false,
        label: 'Segera',
        badgeText: `${daysLeft}h · Segera`,
        badgeStyle: 'bg-amber-500 text-slate-950 border border-amber-300/60 font-bold',
        cardStyle: 'border-amber-500/40 bg-amber-950/40 hover:bg-amber-900/40',
        dotClass: 'bg-amber-400'
      };
    }
    if (daysLeft <= 15) {
      return {
        daysLeft,
        isMepet: false,
        label: 'Siap2',
        badgeText: `${daysLeft}h · Siap2`,
        badgeStyle: 'bg-emerald-600 text-white border border-emerald-400/50 font-semibold',
        cardStyle: 'border-emerald-500/40 bg-emerald-950/40 hover:bg-emerald-900/40',
        dotClass: 'bg-emerald-400'
      };
    }
    return {
      daysLeft,
      isMepet: false,
      label: 'Masih Lama',
      badgeText: `${daysLeft}h lagi`,
      badgeStyle: 'bg-sky-600 text-white border border-sky-400/50 font-semibold',
      cardStyle: 'border-white/15 bg-white/8 hover:bg-white/12',
      dotClass: 'bg-sky-400'
    };
  };

  const handleSelectTheme = (themeKey: FocusThemeKey) => {
    if (onPlayClickSound) onPlayClickSound();
    setFocusTheme(themeKey);
    try {
      localStorage.setItem('margono_focus_timer_theme', themeKey);
    } catch {
      // ignore
    }
  };

  const currentTheme = FOCUS_THEMES[focusTheme] || FOCUS_THEMES.red;

  const handleSetMinutes = (newMinutes: number) => {
    const clamped = Math.max(1, Math.min(180, newMinutes));
    setFocusMinutes(clamped);
    if (!isTimerRunning) {
      setSecondsRemaining(clamped * 60);
    }
  };

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setSecondsRemaining(prev => {
          if (prev <= 1) {
            setIsTimerRunning(false);
            setIsFullScreenFocus(false);
            if (onCompleteFocusSession) {
              onCompleteFocusSession();
            }
            return focusMinutes * 60;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning, focusMinutes, onCompleteFocusSession]);

  const startAndExpandTimer = () => {
    if (onPlayClickSound) onPlayClickSound();
    setIsTimerRunning(true);
    setIsFullScreenFocus(true);
  };

  const toggleTimer = () => {
    if (onPlayClickSound) onPlayClickSound();
    const nextRunning = !isTimerRunning;
    setIsTimerRunning(nextRunning);
    if (nextRunning) {
      setIsFullScreenFocus(true);
    }
  };

  const openFullScreen = () => {
    if (onPlayClickSound) onPlayClickSound();
    setIsFullScreenFocus(true);
  };

  const resetTimer = () => {
    if (onPlayClickSound) onPlayClickSound();
    setIsTimerRunning(false);
    setSecondsRemaining(focusMinutes * 60);
  };

  const timerM = Math.floor(secondsRemaining / 60);
  const timerS = secondsRemaining % 60;
  const timerFormatted = `${String(timerM).padStart(2, '0')}:${String(timerS).padStart(2, '0')}`;
  const totalSeconds = focusMinutes * 60;
  const progressPct = totalSeconds > 0 ? Math.round(((totalSeconds - secondsRemaining) / totalSeconds) * 100) : 0;

  const monthNames = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];
  const shortMonthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const dayNamesFull = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

  const todayStr = formatDateKey(todayDate);
  const selectedStr = formatDateKey(selectedDate);

  const firstDay = new Date(currentViewYear, currentViewMonth, 1).getDay();
  const daysInMonth = new Date(currentViewYear, currentViewMonth + 1, 0).getDate();
  const prevMonthDays = new Date(currentViewYear, currentViewMonth, 0).getDate();

  // Semua tugas belum selesai dalam 1 bulan tampilan kalender
  const monthPrefix = `${currentViewYear}-${String(currentViewMonth + 1).padStart(2, '0')}`;
  const monthDailyTasks = dailyTasks.filter(t => t.dateStr.startsWith(monthPrefix));
  const monthScheduledTasks = scheduledTasks.filter(s => s.deadline && s.deadline.startsWith(monthPrefix));

  const pendingMonthDaily = monthDailyTasks
    .filter(t => !t.completed)
    .sort((a, b) => a.dateStr.localeCompare(b.dateStr));
  const pendingMonthScheduled = monthScheduledTasks
    .filter(s => !s.completed)
    .sort((a, b) => a.deadline.localeCompare(b.deadline));

  const totalMonthPending = pendingMonthDaily.length + pendingMonthScheduled.length;
  const monthTotal = monthDailyTasks.length + monthScheduledTasks.length;
  const completedMonthCount = Math.max(0, monthTotal - totalMonthPending);
  const completedMonthPct = monthTotal === 0 ? 100 : Math.round((completedMonthCount / monthTotal) * 100);

  const combinedPendingMonthItems = [
    ...pendingMonthDaily.map(t => ({
      id: t.id,
      kind: 'daily' as const,
      title: t.title,
      dateStr: t.dateStr
    })),
    ...pendingMonthScheduled.map(s => ({
      id: s.id,
      kind: 'scheduled' as const,
      title: s.title,
      dateStr: s.deadline
    }))
  ].sort((a, b) => a.dateStr.localeCompare(b.dateStr));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
      {/* Kalender Bulanan */}
      <section className="lg:col-span-8 bg-white dark:bg-slate-900 rounded-2xl p-5 sm:p-6 border border-slate-200/90 dark:border-slate-800 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200/70 dark:border-emerald-800/60 flex items-center justify-center shrink-0">
              <CalendarIcon className="w-4 h-4" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight truncate">
              {dayNamesFull[selectedDate.getDay()]}, {selectedDate.getDate()} {monthNames[selectedDate.getMonth()]} {selectedDate.getFullYear()}
            </h3>
          </div>

          <div className="flex items-center gap-1.5 self-end sm:self-auto shrink-0">
            <div className="flex items-center rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-slate-800/60 p-0.5">
              <button
                type="button"
                onClick={() => onNavigateMonth(-1)}
                className="w-7 h-7 rounded-lg hover:bg-white dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors flex items-center justify-center cursor-pointer"
                title="Bulan Sebelumnya"
                aria-label="Bulan Sebelumnya"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="px-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap select-none">
                {monthNames[currentViewMonth]} {currentViewYear}
              </span>
              <button
                type="button"
                onClick={() => onNavigateMonth(1)}
                className="w-7 h-7 rounded-lg hover:bg-white dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors flex items-center justify-center cursor-pointer"
                title="Bulan Berikutnya"
                aria-label="Bulan Berikutnya"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={onGoToToday}
              className="h-8 px-3 rounded-xl text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 transition-colors border border-emerald-200 dark:border-emerald-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Hari Ini
            </button>
          </div>
        </div>

        {/* Hari Header */}
        <div className="grid grid-cols-7 gap-1 sm:gap-2 text-center py-2.5 text-[11px] font-semibold text-slate-400 dark:text-slate-500 border-b border-slate-100 dark:border-slate-800/80 mb-2">
          <span className="text-rose-500/90 dark:text-rose-400/90">Min</span>
          <span>Sen</span>
          <span>Sel</span>
          <span>Rab</span>
          <span>Kam</span>
          <span>Jum</span>
          <span>Sab</span>
        </div>

        {/* Grid Kalender */}
        <div className="grid grid-cols-7 gap-1.5 sm:gap-2 min-h-[320px]">
          {/* Previous month empty dates */}
          {Array.from({ length: firstDay }).map((_, idx) => {
            const dayNum = prevMonthDays - firstDay + 1 + idx;
            return (
              <div
                key={`prev-${dayNum}`}
                className="min-h-[64px] sm:min-h-[76px] p-2 rounded-xl bg-slate-50/40 dark:bg-slate-900/20 text-slate-300 dark:text-slate-700 text-xs tabular-nums select-none"
              >
                <span className="font-medium">{dayNum}</span>
              </div>
            );
          })}

          {/* Current month days */}
          {Array.from({ length: daysInMonth }).map((_, idx) => {
            const day = idx + 1;
            const cellDate = new Date(currentViewYear, currentViewMonth, day);
            const cellDateStr = formatDateKey(cellDate);
            const isToday = cellDateStr === todayStr;
            const isSelected = cellDateStr === selectedStr;
            const dayOfWeek = cellDate.getDay();

            const holidayName = nationalHolidays[cellDateStr];
            const isNationalHoliday = !!holidayName;

            const myDailyList = dailyTasks.filter(t => t.dateStr === cellDateStr);
            const pendingMyDaily = myDailyList.filter(t => !t.completed);

            const myScheduledList = scheduledTasks.filter(t => t.deadline === cellDateStr);
            const pendingScheduled = myScheduledList.filter(t => !t.completed);

            const totalPending = pendingMyDaily.length + pendingScheduled.length;
            const hasPendingTasks = totalPending > 0;
            const isHovered = hoveredCellDate === cellDateStr;
            const isAllCompleted = (myDailyList.length > 0 || myScheduledList.length > 0) && totalPending === 0;

            let cellClasses =
              'group/cell relative min-h-[64px] sm:min-h-[76px] p-1.5 sm:p-2 rounded-xl transition-transform duration-150 ease-out cursor-pointer flex flex-col justify-between hover:-translate-y-1 hover:shadow-lg hover:z-30 ';
            if (isHovered) {
              cellClasses += ' -translate-y-1 shadow-lg z-30 ';
            } else {
              cellClasses += ' z-0 ';
            }

            if (isSelected) {
              cellClasses += ' bg-sky-600 text-white border border-sky-500 shadow-sm ';
            } else if (isToday) {
              cellClasses += ' bg-emerald-50/90 dark:bg-emerald-950/40 today-green-glow ';
            } else if (isAllCompleted) {
              cellClasses += ' bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200/80 dark:border-emerald-900/50 hover:bg-emerald-50/80 ';
            } else {
              cellClasses += ' bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50/80 dark:hover:bg-slate-800/60 ';
            }

            let dayColorClass = '';
            if (isSelected) {
              dayColorClass = 'text-white font-bold text-xs sm:text-sm';
            } else if (isToday) {
              dayColorClass = 'text-emerald-700 dark:text-emerald-300 font-extrabold text-xs sm:text-sm';
            } else if (isAllCompleted) {
              dayColorClass = 'text-emerald-700 dark:text-emerald-400 font-bold text-xs sm:text-sm';
            } else if (dayOfWeek === 0 || isNationalHoliday) {
              dayColorClass = 'text-rose-600 dark:text-rose-400 font-bold text-xs sm:text-sm';
            } else {
              dayColorClass = 'text-slate-800 dark:text-slate-100 font-semibold text-xs sm:text-sm';
            }

            return (
              <div
                key={`curr-${day}`}
                className={cellClasses}
                onClick={() => onSelectDate(currentViewYear, currentViewMonth, day)}
                onMouseEnter={() => {
                  if ((hasPendingTasks || isNationalHoliday) && addingTaskDate !== cellDateStr) {
                    handleCellMouseEnter(cellDateStr);
                  }
                }}
                onMouseLeave={handleCellMouseLeave}
              >
                {/* Baris Atas: Angka Tanggal, Tambah Cepat (Hover), & Penanda Hari Ini 1 Baris */}
                <div className="flex items-center justify-between gap-1 min-w-0">
                  <span className={`${dayColorClass} tabular-nums shrink-0`}>{day}</span>
                  <div className="flex items-center gap-1 shrink-0 min-w-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setHoveredCellDate(null);
                        setAddingTaskDate(addingTaskDate === cellDateStr ? null : cellDateStr);
                      }}
                      title="Tambah tugas harian di tanggal ini"
                      className={`p-0.5 rounded-md transition-opacity cursor-pointer ${
                        addingTaskDate === cellDateStr
                          ? 'bg-emerald-500 text-white opacity-100'
                          : isSelected
                          ? 'text-white/80 hover:text-white hover:bg-white/20 opacity-0 group-hover/cell:opacity-100 focus:opacity-100 max-sm:opacity-70'
                          : 'text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-slate-700/60 opacity-0 group-hover/cell:opacity-100 focus:opacity-100 max-sm:opacity-60'
                      }`}
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                    {isToday && (
                      <span
                        className={`whitespace-nowrap text-[8px] sm:text-[9px] font-bold px-1.5 py-0.5 rounded-md leading-none shrink-0 inline-flex items-center justify-center select-none ${
                          isSelected
                            ? 'bg-white/20 text-white'
                            : 'bg-emerald-600 text-white'
                        }`}
                      >
                        Hari Ini
                      </span>
                    )}
                  </div>
                </div>

                {/* Baris Bawah: Libur Nasional / Indikator Tugas Belum Selesai / Centang Tuntas */}
                <div className="mt-1 space-y-1">
                  {isNationalHoliday && (
                    <p
                      className={`text-[9px] font-medium truncate ${
                        isSelected ? 'text-sky-100' : 'text-rose-600 dark:text-rose-400'
                      }`}
                      title={holidayName}
                    >
                      {holidayName}
                    </p>
                  )}

                  <div className="flex items-center gap-1 flex-wrap justify-end">
                    {(() => {
                      const dailyIconClass = isSelected
                        ? 'bg-white text-emerald-700 font-bold'
                        : 'bg-emerald-600 text-white font-semibold';

                      const scheduledDaysLeft =
                        pendingScheduled.length > 0
                          ? Math.min(...pendingScheduled.map(t => calculateDaysRemaining(t.deadline)))
                          : 999;

                      let schedIconClass = '';
                      let schedLabel = '';
                      if (scheduledDaysLeft <= 5) {
                        schedLabel = 'Mepet';
                        schedIconClass = isSelected
                          ? 'bg-white text-rose-700 font-bold'
                          : 'bg-rose-600 text-white font-bold';
                      } else if (scheduledDaysLeft <= 10) {
                        schedLabel = 'Segera';
                        schedIconClass = isSelected
                          ? 'bg-white text-amber-700 font-bold'
                          : 'bg-amber-500 text-white font-bold';
                      } else if (scheduledDaysLeft <= 15) {
                        schedLabel = 'Siap2';
                        schedIconClass = isSelected
                          ? 'bg-white text-emerald-700 font-bold'
                          : 'bg-emerald-600 text-white font-semibold';
                      } else {
                        schedLabel = 'Masih Lama';
                        schedIconClass = isSelected
                          ? 'bg-white text-sky-700 font-bold'
                          : 'bg-sky-600 text-white font-semibold';
                      }

                      return (
                        <>
                          {pendingMyDaily.length > 0 && (
                            <span
                              className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[9px] tabular-nums ${dailyIconClass}`}
                              title={`${pendingMyDaily.length} Tugas Harian belum selesai`}
                            >
                              <ListTodo className="w-2.5 h-2.5 stroke-[2.2]" />
                              <span>{pendingMyDaily.length}</span>
                            </span>
                          )}

                          {pendingScheduled.length > 0 && (
                            <span
                              className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[9px] tabular-nums ${schedIconClass}`}
                              title={`${pendingScheduled.length} Tugas Terjadwal (${schedLabel})`}
                            >
                              <CalendarClock className="w-2.5 h-2.5 stroke-[2.2]" />
                              <span>{pendingScheduled.length}</span>
                            </span>
                          )}
                        </>
                      );
                    })()}

                    {isAllCompleted && (
                      <span
                        className={`inline-flex items-center justify-center ${
                          isSelected ? 'text-white' : 'text-emerald-600 dark:text-emerald-400'
                        }`}
                        title="Semua tugas pada tanggal ini selesai"
                      >
                        <CheckCircle2 className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                      </span>
                    )}
                  </div>
                </div>

                {/* POPUP HOVER: Hanya Tugas Belum Selesai, Tanpa Animasi Berdenyut, Langsung Hilang Saat Diklik */}
                {isHovered && (hasPendingTasks || isNationalHoliday) && addingTaskDate !== cellDateStr && (
                  <div
                    onMouseEnter={handlePopupMouseEnter}
                    onMouseLeave={handlePopupMouseLeave}
                    onMouseDown={(e) => e.stopPropagation()}
                    onClick={(e) => e.stopPropagation()}
                    className={`absolute z-50 pointer-events-auto cursor-default w-76 sm:w-88 p-3.5 rounded-2xl bg-slate-900 text-white shadow-2xl border border-slate-700/80 text-left ${
                      day <= 7 ? 'top-full mt-2' : 'bottom-full mb-2'
                    } ${
                      dayOfWeek <= 1
                        ? 'left-0'
                        : dayOfWeek >= 5
                        ? 'right-0'
                        : 'left-1/2 -translate-x-1/2'
                    }`}
                  >
                    <div className="flex items-center justify-between pb-2.5 border-b border-slate-800 gap-2">
                      <p className="text-xs sm:text-sm font-bold text-white truncate">
                        {dayNamesFull[dayOfWeek]}, {day} {shortMonthNames[currentViewMonth]} {currentViewYear}
                      </p>
                      {totalPending > 0 && (
                        <span className="text-[11px] font-bold text-white shrink-0 whitespace-nowrap drop-shadow-[0_0_6px_rgba(255,255,255,0.65)] tabular-nums">
                          {totalPending} Belum Selesai
                        </span>
                      )}
                    </div>

                    {isNationalHoliday && (
                      <div className="mt-2.5 px-2.5 py-1.5 rounded-xl bg-rose-950/70 border border-rose-800/70 text-rose-200 text-xs font-medium">
                        Libur Nasional: {holidayName}
                      </div>
                    )}

                    {/* Tugas Harian (Hijau Emerald) */}
                    {pendingMyDaily.length > 0 && (
                      <div className="mt-3 p-2.5 rounded-xl bg-emerald-950/50 border border-emerald-500/35">
                        <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-emerald-500/20">
                          <div className="flex items-center gap-1.5">
                            <ClipboardList className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-[11px] font-bold text-emerald-300">Tugas Harian</span>
                          </div>
                          <span className="text-[10px] font-semibold text-emerald-300/90 tabular-nums">
                            {pendingMyDaily.length} Belum
                          </span>
                        </div>
                        <div className="space-y-1.5 max-h-40 overflow-y-auto pr-0.5">
                          {pendingMyDaily.map((task) => (
                            <div
                              key={task.id}
                              onMouseDown={(e) => e.stopPropagation()}
                              onClick={(e) => {
                                e.stopPropagation();
                                if (onToggleDailyTask) onToggleDailyTask(task.id);
                              }}
                              className="p-2 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-emerald-500/25 hover:border-emerald-400/60 flex items-center justify-between gap-2 text-xs transition-colors cursor-pointer group/item"
                              title="Klik untuk selesaikan (langsung hilang dari kalender)"
                            >
                              <div className="flex items-center gap-2 min-w-0 flex-1">
                                <span className="w-4 h-4 rounded border border-emerald-400/70 group-hover/item:border-emerald-300 group-hover/item:bg-emerald-500/25 text-emerald-300 flex items-center justify-center shrink-0">
                                  <Check className="w-3 h-3 opacity-0 group-hover/item:opacity-100 transition-opacity" />
                                </span>
                                <span className="font-medium leading-snug line-clamp-2 text-slate-100 group-hover/item:text-emerald-200">
                                  {task.title}
                                </span>
                              </div>
                              <span className="text-[10px] font-semibold text-emerald-300 shrink-0">Selesai</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Tugas Terjadwal & Catatan */}
                    {pendingScheduled.length > 0 && (
                      <div className="mt-2.5 p-2.5 rounded-xl bg-white/5 border border-white/12">
                        <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-white/10">
                          <div className="flex items-center gap-1.5">
                            <CalendarClock className="w-3.5 h-3.5 text-slate-200" />
                            <span className="text-[11px] font-bold text-slate-100">Tugas Terjadwal</span>
                          </div>
                          <span className="text-[10px] font-semibold text-slate-300 tabular-nums">
                            {pendingScheduled.length} Belum
                          </span>
                        </div>
                        <div className="space-y-1.5 max-h-44 overflow-y-auto pr-0.5">
                          {pendingScheduled.map((task) => {
                            const status = getDeadlineStatus(task.deadline);
                            return (
                              <div
                                key={task.id}
                                onMouseDown={(e) => e.stopPropagation()}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  if (onToggleScheduledTask) onToggleScheduledTask(task.id);
                                }}
                                className={`p-2 rounded-lg border ${status.cardStyle} flex flex-col gap-1 text-xs transition-colors cursor-pointer group/sched`}
                                title="Klik untuk selesaikan (langsung hilang dari kalender)"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <div className="flex items-center gap-2 min-w-0 flex-1">
                                    <span className="w-4 h-4 rounded border border-white/50 group-hover/sched:border-emerald-300 group-hover/sched:bg-emerald-500/25 text-white flex items-center justify-center shrink-0">
                                      <Check className="w-3 h-3 opacity-0 group-hover/sched:opacity-100 transition-opacity" />
                                    </span>
                                    <span className="font-semibold leading-snug line-clamp-2 text-white group-hover/sched:text-emerald-200">
                                      {task.title}
                                    </span>
                                  </div>
                                  <span className={`text-[10px] px-2 py-0.5 rounded-md shrink-0 whitespace-nowrap tabular-nums ${status.badgeStyle}`}>
                                    {status.badgeText}
                                  </span>
                                </div>
                                {task.repeat && task.repeat !== 'none' && (
                                  <div className="text-[10px] text-slate-300 flex items-center gap-1 pl-6">
                                    <Repeat className="w-3 h-3" />
                                    <span>Berulang {repeatDisplayMap[task.repeat] || task.repeat}</span>
                                  </div>
                                )}
                                {task.notes && (
                                  <div className="text-[11px] text-slate-200 bg-black/30 px-2 py-1 rounded-md ml-6 line-clamp-2">
                                    {task.notes}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* POPUP TAMBAH TUGAS CEPAT (+) */}
                {addingTaskDate === cellDateStr && (
                  <div
                    onMouseDown={(e) => e.stopPropagation()}
                    onClick={(e) => e.stopPropagation()}
                    className={`absolute z-50 pointer-events-auto cursor-default w-72 sm:w-80 p-3.5 rounded-2xl bg-slate-900 text-white shadow-2xl border border-emerald-500/60 text-left ${
                      day <= 7 ? 'top-full mt-2' : 'bottom-full mb-2'
                    } ${
                      dayOfWeek <= 1
                        ? 'left-0'
                        : dayOfWeek >= 5
                        ? 'right-0'
                        : 'left-1/2 -translate-x-1/2'
                    }`}
                  >
                    <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                      <span className="text-xs font-bold text-emerald-400">
                        Tambah Tugas · {day} {shortMonthNames[currentViewMonth]}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setAddingTaskDate(null);
                        }}
                        className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                        title="Tutup"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        const text = (quickTaskTitles[cellDateStr] || '').trim();
                        if (!text) return;
                        if (onAddDailyTask) {
                          onAddDailyTask(text, cellDateStr, 'medium');
                          setQuickTaskTitles(prev => ({ ...prev, [cellDateStr]: '' }));
                          setAddingTaskDate(null);
                        }
                      }}
                      className="mt-3 space-y-2.5"
                    >
                      <input
                        autoFocus
                        type="text"
                        value={quickTaskTitles[cellDateStr] || ''}
                        onChange={(e) => {
                          const val = e.target.value;
                          setQuickTaskTitles(prev => ({ ...prev, [cellDateStr]: val }));
                        }}
                        onClick={(e) => e.stopPropagation()}
                        onKeyDown={(e) => e.stopPropagation()}
                        placeholder="Ketik tugas harian lalu Enter..."
                        className="w-full bg-slate-950 text-white placeholder:text-slate-500 text-xs rounded-xl px-3 py-2 border border-slate-700 focus:border-emerald-400 focus:outline-none"
                      />
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setAddingTaskDate(null);
                          }}
                          className="px-2.5 py-1.5 rounded-lg text-slate-400 hover:text-white text-xs font-medium cursor-pointer"
                        >
                          Batal
                        </button>
                        <button
                          type="submit"
                          onClick={(e) => e.stopPropagation()}
                          disabled={!(quickTaskTitles[cellDateStr] || '').trim()}
                          className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold text-xs rounded-lg transition-colors cursor-pointer flex items-center gap-1"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Tambah</span>
                        </button>
                      </div>
                    </form>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Sidebar Kanan */}
      <section className="lg:col-span-4 space-y-4">
        {/* Tombol Catatan Saya & Jurnal */}
        <div className="grid grid-cols-[1fr_auto] gap-2">
          <button
            type="button"
            onClick={() => onOpenPersonalNotes && onOpenPersonalNotes()}
            className="h-11 px-4 rounded-2xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white font-semibold text-sm border border-slate-800 dark:border-slate-700 flex items-center justify-center gap-2 cursor-pointer transition-colors whitespace-nowrap"
            title="Buka Catatan Saya"
          >
            <StickyNote className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Catatan Saya</span>
          </button>
          <button
            type="button"
            onClick={onOpenJournalTab}
            className="h-11 px-3.5 rounded-2xl bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 font-semibold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 whitespace-nowrap"
            title="Buka Jurnal & Refleksi"
          >
            <BookOpen className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            <span>Jurnal</span>
          </button>
        </div>

        {/* Tugas Belum Selesai Dalam 1 Bulan (Scrollable Top-3 View) */}
        <div
          className={`bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200/90 dark:border-slate-800 shadow-xs ${
            totalMonthPending === 0 && monthTotal > 0 ? 'animate-celebrate-glow' : ''
          }`}
        >
          <div className="flex items-center justify-between mb-2.5">
            <div className="flex items-center gap-2 min-w-0">
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                  totalMonthPending === 0
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400'
                    : 'bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400'
                }`}
              >
                {totalMonthPending === 0 ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
              </div>
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                Tugas Belum Selesai
              </h4>
            </div>
            <div className="text-right shrink-0 tabular-nums">
              <motion.span
                key={totalMonthPending}
                initial={{ scale: 1.15 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.2 }}
                className={`text-base font-extrabold ${
                  totalMonthPending === 0
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-amber-600 dark:text-amber-400'
                }`}
              >
                {totalMonthPending}
              </motion.span>
              <span className="text-[11px] font-medium text-slate-400 ml-1">Tugas</span>
            </div>
          </div>

          <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <motion.div
              className={`h-full rounded-full ${
                totalMonthPending === 0 ? 'bg-emerald-500' : 'bg-amber-500'
              }`}
              initial={{ width: 0 }}
              animate={{ width: `${completedMonthPct}%` }}
              transition={{ type: 'spring', stiffness: 90, damping: 16 }}
            />
          </div>

          {combinedPendingMonthItems.length > 0 ? (
            <div className="mt-3 max-h-[116px] overflow-y-auto space-y-1.5 pr-1">
              {combinedPendingMonthItems.map(item => {
                const dayPart = item.dateStr.split('-')[2] || '';
                return (
                  <div
                    key={`${item.kind}-${item.id}`}
                    className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl bg-slate-50/90 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-800 text-[11px] hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
                  >
                    <label className="flex items-center gap-2 min-w-0 flex-1 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={false}
                        onChange={() => {
                          if (item.kind === 'daily' && onToggleDailyTask) {
                            onToggleDailyTask(item.id);
                          } else if (item.kind === 'scheduled' && onToggleScheduledTask) {
                            onToggleScheduledTask(item.id);
                          }
                        }}
                        className="w-3.5 h-3.5 rounded accent-emerald-600 cursor-pointer shrink-0"
                      />
                      <span
                        onClick={(e) => {
                          e.preventDefault();
                          const parts = item.dateStr.split('-');
                          if (parts.length === 3) {
                            onSelectDate(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
                          }
                        }}
                        className="font-medium text-slate-700 dark:text-slate-200 truncate hover:text-sky-600 dark:hover:text-sky-400"
                        title={`${item.title} (${item.dateStr})`}
                      >
                        {item.title}
                      </span>
                    </label>
                    <span className="text-[10px] font-medium text-slate-400 tabular-nums shrink-0">
                      Tgl {parseInt(dayPart, 10) || '-'}
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="mt-3 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              {monthTotal > 0 ? 'Semua tugas bulan ini tuntas.' : 'Belum ada tugas bulan ini.'}
            </p>
          )}
        </div>

        {/* Fokus Timer Margono */}
        <div className={`${currentTheme.cardBg} border ${currentTheme.cardBorder} rounded-2xl p-4 shadow-xs space-y-3`}>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className={`w-7 h-7 rounded-lg ${currentTheme.badgeBg} text-white flex items-center justify-center shrink-0`}>
                <Clock className="w-3.5 h-3.5" />
              </div>
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                Fokus Timer
              </h4>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div className="flex items-center gap-1.5">
                {(Object.keys(FOCUS_THEMES) as FocusThemeKey[]).map(key => {
                  const item = FOCUS_THEMES[key];
                  const isSelected = focusTheme === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleSelectTheme(key)}
                      title={`Pilih Tema ${item.name}`}
                      aria-label={`Pilih Tema ${item.name}`}
                      className={`w-2.5 h-2.5 rounded-full ${item.dotColor} transition-transform cursor-pointer ${
                        isSelected ? `ring-2 ring-offset-2 ring-offset-white dark:ring-offset-slate-900 ${item.ringColor} scale-110` : 'opacity-50 hover:opacity-100'
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={openFullScreen}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                title="Perbesar ke Layar Penuh"
                aria-label="Layar Penuh Fokus Timer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl px-3.5 py-2.5 border border-slate-200/70 dark:border-slate-800">
            <button
              type="button"
              className="text-left cursor-pointer group"
              onClick={openFullScreen}
              title="Buka tampilan fokus layar penuh"
            >
              <div className={`text-2xl sm:text-3xl font-bold font-mono tabular-nums ${currentTheme.timerText} tracking-tight leading-none`}>
                {timerFormatted}
              </div>
              <div className="w-24 h-1 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden mt-2">
                <div
                  className={`h-full bg-gradient-to-r ${currentTheme.progressBar} rounded-full transition-all duration-300`}
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </button>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={isTimerRunning ? toggleTimer : startAndExpandTimer}
                className={`h-8 px-3 rounded-lg font-semibold text-xs transition-colors flex items-center gap-1.5 cursor-pointer text-white whitespace-nowrap ${
                  isTimerRunning
                    ? 'bg-amber-600 hover:bg-amber-700'
                    : `${currentTheme.playBtn}`
                }`}
              >
                {isTimerRunning ? (
                  <>
                    <Pause className="w-3 h-3" />
                    <span>Jeda</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3 fill-current" />
                    <span>Mulai</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={resetTimer}
                title="Reset Timer"
                aria-label="Reset Timer"
                className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors flex items-center justify-center cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 text-[11px]">
            <div className="flex items-center gap-1">
              {[15, 25, 45, 60].map(val => (
                <button
                  key={val}
                  type="button"
                  disabled={isTimerRunning}
                  onClick={() => handleSetMinutes(val)}
                  className={`px-2 py-1 font-semibold rounded-md transition-colors cursor-pointer disabled:opacity-40 tabular-nums ${
                    focusMinutes === val
                      ? currentTheme.presetActive
                      : currentTheme.presetInactive
                  }`}
                >
                  {val}m
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => handleSetMinutes(focusMinutes - 5)}
                disabled={isTimerRunning || focusMinutes <= 5}
                className="w-6 h-6 rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold flex items-center justify-center disabled:opacity-40 cursor-pointer"
                title="Kurangi 5 Menit"
              >
                -
              </button>
              <input
                type="number"
                min={1}
                max={180}
                value={focusMinutes}
                disabled={isTimerRunning}
                onChange={e => handleSetMinutes(parseInt(e.target.value, 10) || 1)}
                className={`w-10 py-0.5 text-center font-bold font-mono tabular-nums rounded-md border ${currentTheme.stepperInput} bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-[11px] focus:outline-none`}
              />
              <button
                type="button"
                onClick={() => handleSetMinutes(focusMinutes + 5)}
                disabled={isTimerRunning || focusMinutes >= 180}
                className="w-6 h-6 rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold flex items-center justify-center disabled:opacity-40 cursor-pointer"
                title="Tambah 5 Menit"
              >
                +
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Layar Penuh Fokus */}
      {isFullScreenFocus && (
        <div className={`fixed inset-0 z-50 flex flex-col items-center justify-between p-6 sm:p-10 select-none overflow-hidden animate-pop-check ${currentTheme.screenPulseClass} text-white`}>
          <div className={`absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] ${currentTheme.screenRadialBg} pointer-events-none`} />

          <div
            className={`absolute w-[420px] h-[420px] sm:w-[640px] sm:h-[640px] rounded-full ${currentTheme.screenRingGlow} blur-3xl pointer-events-none animate-focus-ring`}
            style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
          />

          <div className="relative z-10 w-full max-w-4xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl ${currentTheme.badgeBg} border border-white/20 text-white flex items-center justify-center font-bold text-lg`}>
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold tracking-tight text-white">
                  Sesi Fokus Margono
                </h3>
                <p className="text-xs text-slate-300 font-body">
                  {currentTheme.name} · {isTimerRunning ? 'Sedang Berjalan' : 'Dijeda'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 bg-black/40 px-2.5 py-1.5 rounded-full border border-white/15 backdrop-blur-md">
                <Palette className="w-3.5 h-3.5 text-white/70 mr-1" />
                {(Object.keys(FOCUS_THEMES) as FocusThemeKey[]).map(key => {
                  const item = FOCUS_THEMES[key];
                  const isSelected = focusTheme === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleSelectTheme(key)}
                      title={`Ganti Warna: ${item.name}`}
                      className={`w-3.5 h-3.5 rounded-full ${item.dotColor} transition-all cursor-pointer ${
                        isSelected ? 'ring-2 ring-offset-1 ring-white scale-115' : 'opacity-55 hover:opacity-100'
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setIsFullScreenFocus(false)}
                className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer backdrop-blur-md"
                title="Kecilkan Layar"
              >
                <Minimize2 className="w-4 h-4" />
                <span className="hidden sm:inline">Kecilkan</span>
              </button>
            </div>
          </div>

          <div className="relative z-10 my-auto flex flex-col items-center justify-center text-center max-w-2xl px-4 py-6">
            <div className={`relative flex items-center justify-center px-10 py-12 sm:px-14 sm:py-16 rounded-full border-2 ${currentTheme.screenRingBorder} animate-focus-ring backdrop-blur-sm bg-black/35`}>
              <div className="text-6xl sm:text-8xl md:text-9xl font-bold font-mono tabular-nums tracking-tight text-white animate-focus-glow leading-none select-none">
                {timerFormatted}
              </div>
            </div>

            <div className="w-full max-w-md mt-8 space-y-2">
              <div className="w-full h-2.5 bg-black/50 rounded-full overflow-hidden border border-white/15">
                <div
                  className={`h-full bg-gradient-to-r ${currentTheme.progressBar} rounded-full transition-all duration-700`}
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-xs font-semibold text-white/85 tabular-nums">
                <span>Durasi: {focusMinutes} Menit</span>
                <span>{progressPct}% Selesai</span>
              </div>
            </div>
          </div>

          <div className="relative z-10 w-full max-w-sm flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={toggleTimer}
              className={`flex-1 py-3 px-6 rounded-xl font-bold text-sm active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer ${
                isTimerRunning
                  ? 'bg-amber-500 hover:bg-amber-600 text-slate-950'
                  : `${currentTheme.screenPlayBtn}`
              }`}
            >
              {isTimerRunning ? (
                <>
                  <Pause className="w-4 h-4 fill-current" />
                  <span>Jeda Fokus</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" />
                  <span>Lanjutkan Fokus</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={resetTimer}
              title="Reset Timer"
              className="py-3 px-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white font-semibold text-sm transition-colors cursor-pointer backdrop-blur-md flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
