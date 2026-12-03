import React, { useState, useEffect } from 'react';
import { RefreshCw, Image as ImageIcon } from 'lucide-react';

interface BannerProps {
  currentAffirmation: string;
  hasAffirmationImage: boolean;
  onShuffle: () => void;
  onOpenImageModal: () => void;
  onOpenImageView: () => void;
}

export const Banner: React.FC<BannerProps> = ({
  currentAffirmation,
  hasAffirmationImage,
  onShuffle,
  onOpenImageModal,
  onOpenImageView
}) => {
  const [now, setNow] = useState<Date>(() => new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');

  const handleRefreshClick = () => {
    setIsRefreshing(true);
    onShuffle();
    setTimeout(() => setIsRefreshing(false), 350);
  };

  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 text-white p-6 sm:p-8 shadow-lg border border-slate-800">
      <div className="absolute -right-20 -top-20 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        {/* Kiri: Teks Afirmasi + 1 Tombol Gambar + Tombol Refresh Kecil */}
        <div className="space-y-3.5 flex-1 min-w-0">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight leading-snug text-white font-sans">
            "{currentAffirmation}"
          </h2>

          {/* Baris Kecil di Bawah Afirmasi: 1 Tombol Gambar + Tombol Refresh Kecil */}
          <div className="flex items-center gap-2 pt-0.5">
            <button
              type="button"
              onClick={hasAffirmationImage ? onOpenImageView : onOpenImageModal}
              className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-slate-100 hover:text-white text-[11px] font-semibold backdrop-blur-sm transition-colors flex items-center gap-1.5 cursor-pointer"
              title={hasAffirmationImage ? 'Buka & Kelola Gambar Afirmasi' : 'Pasang Gambar Afirmasi'}
            >
              <ImageIcon className={`w-3.5 h-3.5 ${hasAffirmationImage ? 'text-emerald-400' : 'text-sky-300'}`} />
              <span>{hasAffirmationImage ? 'Gambar Afirmasi' : 'Pasang Gambar'}</span>
            </button>

            <button
              type="button"
              onClick={handleRefreshClick}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-slate-200 hover:text-white backdrop-blur-sm transition-all active:scale-95 cursor-pointer"
              title="Ganti ke Afirmasi Lain"
              aria-label="Refresh Afirmasi"
            >
              <RefreshCw className={`w-3.5 h-3.5 transition-transform duration-300 ${isRefreshing ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>

        {/* Kanan: Jam Digital Sangat Besar, Jelas & Mencolok di Tengah */}
        <div className="shrink-0 w-full lg:w-auto flex items-center justify-center">
          <div className="relative w-full lg:w-[370px] xl:w-[410px] rounded-3xl bg-slate-950/90 border-2 border-emerald-400/45 px-5 sm:px-7 py-5 sm:py-6 shadow-[0_0_32px_rgba(16,185,129,0.28),inset_0_1px_0_rgba(255,255,255,0.14)] flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(16,185,129,0.22),_transparent_70%)] pointer-events-none" />
            <div className="relative z-10 flex items-center justify-center gap-2 sm:gap-2.5 font-mono tabular-nums select-none">
              <div className="px-3.5 sm:px-4 py-2.5 rounded-2xl bg-gradient-to-b from-white/15 to-white/[0.04] border border-white/20 text-5xl sm:text-6xl xl:text-[66px] font-black tracking-tight text-white leading-none shadow-inner drop-shadow-[0_0_14px_rgba(255,255,255,0.35)]">
                {hours}
              </div>
              <span className="text-4xl sm:text-5xl xl:text-6xl font-black text-emerald-400 animate-pulse leading-none pb-1.5 drop-shadow-[0_0_14px_rgba(52,211,153,0.95)]">
                :
              </span>
              <div className="px-3.5 sm:px-4 py-2.5 rounded-2xl bg-gradient-to-b from-white/15 to-white/[0.04] border border-white/20 text-5xl sm:text-6xl xl:text-[66px] font-black tracking-tight text-white leading-none shadow-inner drop-shadow-[0_0_14px_rgba(255,255,255,0.35)]">
                {minutes}
              </div>
              <div className="ml-0.5 px-3 py-2.5 rounded-2xl bg-emerald-500/25 border border-emerald-400/55 text-2xl sm:text-3xl font-black text-emerald-300 leading-none shadow-[0_0_16px_rgba(16,185,129,0.35)] drop-shadow-[0_0_8px_rgba(52,211,153,0.8)]">
                {seconds}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
