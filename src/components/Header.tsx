import React, { useState, useEffect } from 'react';
import { Sun, Moon, Volume2, VolumeX, HardDrive, Clock } from 'lucide-react';

interface HeaderProps {
  themeMode: 'auto' | 'light' | 'dark';
  darkMode: boolean;
  onCycleThemeMode: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  cloudStatus: 'syncing' | 'synced' | 'offline' | 'error';
  onOpenBackupModal: () => void;
}

// Hook Penghitung Mundur (Countdown Timer) Waktu Produktif Pak Margono hingga 22:00
function useProductiveCountdown() {
  const [timeLeft, setTimeLeft] = useState<{
    hours: string;
    minutes: string;
    seconds: string;
    isPast22: boolean;
  }>({ hours: '00', minutes: '00', seconds: '00', isPast22: false });

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date();
      const target = new Date();
      target.setHours(22, 0, 0, 0);

      const diff = target.getTime() - now.getTime();
      if (diff > 0) {
        const h = Math.floor(diff / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diff % (1000 * 60)) / 1000);
        setTimeLeft({
          hours: String(h).padStart(2, '0'),
          minutes: String(m).padStart(2, '0'),
          seconds: String(s).padStart(2, '0'),
          isPast22: false
        });
      } else {
        setTimeLeft({
          hours: '00',
          minutes: '00',
          seconds: '00',
          isPast22: true
        });
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  return timeLeft;
}

export const Header: React.FC<HeaderProps> = ({
  themeMode,
  darkMode,
  onCycleThemeMode,
  soundEnabled,
  onToggleSound,
  cloudStatus,
  onOpenBackupModal
}) => {
  const countdown = useProductiveCountdown();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 dark:border-slate-800/80 glass-panel">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-18 py-2.5 sm:py-3 flex flex-wrap items-center justify-between gap-2.5 sm:gap-4">
        {/* Brand Logo & Name */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-slate-900 dark:bg-slate-800 flex items-center justify-center text-white font-extrabold text-base sm:text-lg shadow-sm border border-slate-700/60 shrink-0">
            MW
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight leading-none">
                My Journey
              </h1>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                · Margono Wibowo
              </span>
            </div>
          </div>
        </div>

        {/* Countdown Timer Sisa Waktu Produktif (hingga 22:00) - Rapi & Tidak Mencolok Berlebihan */}
        <div
          className={`px-3.5 sm:px-4 py-2 rounded-2xl border flex items-center gap-2.5 shadow-2xs transition-colors ${
            countdown.isPast22
              ? 'bg-slate-100 dark:bg-slate-800/90 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
              : 'bg-slate-900 dark:bg-slate-800 text-white border-slate-800 dark:border-slate-700'
          }`}
          title="Sisa waktu produktif harian Margono wibowo hingga pukul 22:00 setiap harinya"
        >
          <div className={`p-1.5 rounded-xl ${countdown.isPast22 ? 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300' : 'bg-white/10 text-amber-300'} flex items-center justify-center shrink-0`}>
            <Clock className="w-4 h-4" />
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2 leading-none">
            <span className={`text-[11px] sm:text-xs font-semibold ${countdown.isPast22 ? 'text-slate-500 dark:text-slate-400' : 'text-slate-300'}`}>
              {countdown.isPast22 ? 'Waktu Istirahat' : 'Sisa Waktu Produktif:'}
            </span>
            {countdown.isPast22 ? (
              <span className="font-bold text-xs sm:text-sm font-mono tabular-nums mt-0.5 sm:mt-0">
                Selesai (22:00)
              </span>
            ) : (
              <span className="font-bold font-mono tabular-nums tracking-wider text-sm sm:text-base text-white mt-0.5 sm:mt-0">
                {countdown.hours} : {countdown.minutes} : {countdown.seconds}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Cloud Status Indicator */}
          <div className="px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 flex items-center gap-1.5 text-xs font-medium">
            {cloudStatus === 'syncing' && <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />}
            {cloudStatus === 'synced' && <span className="w-2 h-2 rounded-full bg-emerald-500" />}
            {cloudStatus === 'offline' && <span className="w-2 h-2 rounded-full bg-slate-400" />}
            {cloudStatus === 'error' && <span className="w-2 h-2 rounded-full bg-rose-500" />}
            <span className="hidden sm:inline">
              {cloudStatus === 'syncing' && 'Menyimpan...'}
              {cloudStatus === 'synced' && 'Tersinkron'}
              {cloudStatus === 'offline' && 'Lokal'}
              {cloudStatus === 'error' && 'Gagal Sinkron'}
            </span>
          </div>

          {/* Theme Toggle with Auto Schedule Support */}
          <button
            onClick={onCycleThemeMode}
            type="button"
            title="Klik untuk beralih mode: Otomatis (Jadwal Istirahat) -> Manual Terang -> Manual Gelap"
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center gap-2 text-xs font-semibold cursor-pointer"
          >
            {themeMode === 'auto' ? (
              <div className="flex items-center gap-1.5">
                {darkMode ? (
                  <Moon className="w-4 h-4 text-slate-400" />
                ) : (
                  <Sun className="w-4 h-4 text-amber-500" />
                )}
                <span className="hidden sm:inline">
                  {darkMode ? 'Auto: Gelap' : 'Auto: Terang'}
                </span>
                <span className="sm:hidden text-[10px] font-bold">Auto</span>
              </div>
            ) : darkMode ? (
              <div className="flex items-center gap-1.5">
                <Moon className="w-4 h-4 text-slate-400" />
                <span className="hidden sm:inline">Gelap</span>
                <span className="sm:hidden text-[10px]">Gelap</span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <Sun className="w-4 h-4 text-amber-500" />
                <span className="hidden sm:inline">Terang</span>
                <span className="sm:hidden text-[10px]">Terang</span>
              </div>
            )}
          </button>

          {/* Sound Toggle */}
          <button
            onClick={onToggleSound}
            title={soundEnabled ? 'Bunyi Efek Suara Aktif' : 'Efek Suara Dimatikan'}
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:text-sky-600 dark:hover:text-sky-400 shadow-sm transition-all flex items-center gap-1.5 text-xs font-medium active:scale-95 cursor-pointer"
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <VolumeX className="w-4 h-4 text-slate-400" />
            )}
          </button>

          {/* Backup Button */}
          <button
            onClick={onOpenBackupModal}
            title="Cadangkan Data"
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all active:scale-95 cursor-pointer"
          >
            <HardDrive className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
