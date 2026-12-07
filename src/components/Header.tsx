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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <div className="flex items-center gap-2.5 shrink-0 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-slate-900 dark:bg-slate-800 flex items-center justify-center text-white font-bold text-sm border border-slate-700/60 shrink-0">
            MW
          </div>
          <div className="flex items-baseline gap-1.5 whitespace-nowrap">
            <h1 className="text-base font-bold text-slate-900 dark:text-white tracking-tight">
              My Journey
            </h1>
            <span className="hidden sm:inline text-xs font-medium text-slate-500 dark:text-slate-400">
              · Margono Wibowo
            </span>
          </div>
        </div>

        {/* Zone 2: Productive Countdown (Clean Inline Instrument) */}
        <div
          className="hidden md:flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/80 whitespace-nowrap shrink-0"
          title="Sisa waktu produktif harian Margono Wibowo hingga pukul 22:00 setiap harinya"
        >
          <Clock className={`w-3.5 h-3.5 shrink-0 ${countdown.isPast22 ? 'text-slate-400' : 'text-emerald-600 dark:text-emerald-400'}`} />
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {countdown.isPast22 ? 'Waktu Istirahat' : 'Sisa Produktif'}
          </span>
          <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
          {countdown.isPast22 ? (
            <span className="text-xs font-semibold font-mono tabular-nums text-slate-700 dark:text-slate-200">
              Selesai (22:00)
            </span>
          ) : (
            <span className="text-sm font-bold font-mono tabular-nums tracking-tight text-slate-900 dark:text-white">
              {countdown.hours}:{countdown.minutes}:{countdown.seconds}
            </span>
          )}
        </div>

        {/* Zone 3: Workspace Controls */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Cloud Sync Status */}
          <div
            className="hidden sm:flex items-center gap-1.5 px-2.5 h-9 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 text-xs font-medium whitespace-nowrap"
            title="Status sinkronisasi Google Sheet"
          >
            {cloudStatus === 'syncing' && <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />}
            {cloudStatus === 'synced' && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
            {cloudStatus === 'offline' && <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />}
            {cloudStatus === 'error' && <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />}
            <span>
              {cloudStatus === 'syncing' && 'Menyimpan'}
              {cloudStatus === 'synced' && 'Tersinkron'}
              {cloudStatus === 'offline' && 'Lokal'}
              {cloudStatus === 'error' && 'Gagal'}
            </span>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={onCycleThemeMode}
            type="button"
            title="Beralih mode: Otomatis (Jadwal Istirahat) -> Manual Terang -> Manual Gelap"
            className="h-9 px-3 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            {themeMode === 'auto' ? (
              <>
                {darkMode ? <Moon className="w-3.5 h-3.5 text-slate-400" /> : <Sun className="w-3.5 h-3.5 text-amber-500" />}
                <span className="hidden sm:inline">{darkMode ? 'Auto · Gelap' : 'Auto · Terang'}</span>
                <span className="sm:hidden">Auto</span>
              </>
            ) : darkMode ? (
              <>
                <Moon className="w-3.5 h-3.5 text-slate-400" />
                <span>Gelap</span>
              </>
            ) : (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-500" />
                <span>Terang</span>
              </>
            )}
          </button>

          {/* Sound Toggle */}
          <button
            onClick={onToggleSound}
            type="button"
            title={soundEnabled ? 'Efek suara aktif' : 'Efek suara mati'}
            aria-label={soundEnabled ? 'Matikan efek suara' : 'Aktifkan efek suara'}
            className="w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center justify-center shrink-0 cursor-pointer"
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
            type="button"
            title="Cadangkan & Pulihkan Data"
            aria-label="Cadangkan Data"
            className="h-9 px-3 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            <HardDrive className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">Cadangan</span>
          </button>
        </div>
      </div>
    </header>
  );
};
