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
    setTimeout(() => setIsRefreshing(false), 320);
  };

  return (
    <section className="relative overflow-hidden rounded-2xl bg-slate-900 text-white p-5 sm:p-7 border border-slate-800 shadow-sm">
      <div className="absolute -right-16 -top-16 w-56 h-56 bg-emerald-500/8 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-8">
        {/* Kiri: Afirmasi & Kontrol Ringkas */}
        <div className="space-y-3 flex-1 min-w-0">
          <h2 className="text-lg sm:text-2xl font-bold tracking-tight leading-snug text-slate-50 text-balance max-w-3xl">
            "{currentAffirmation}"
          </h2>

          <div className="flex items-center gap-2 pt-0.5">
            <button
              type="button"
              onClick={hasAffirmationImage ? onOpenImageView : onOpenImageModal}
              className="px-3 py-1.5 rounded-lg bg-white/8 hover:bg-white/14 border border-white/12 text-slate-200 hover:text-white text-xs font-medium transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              title={hasAffirmationImage ? 'Buka & Kelola Gambar Afirmasi' : 'Pasang Gambar Afirmasi'}
            >
              <ImageIcon className={`w-3.5 h-3.5 ${hasAffirmationImage ? 'text-emerald-400' : 'text-sky-300'}`} />
              <span>{hasAffirmationImage ? 'Gambar Afirmasi' : 'Pasang Gambar'}</span>
            </button>

            <button
              type="button"
              onClick={handleRefreshClick}
              className="w-8 h-8 rounded-lg bg-white/8 hover:bg-white/14 border border-white/12 text-slate-300 hover:text-white transition-all active:scale-95 flex items-center justify-center shrink-0 cursor-pointer"
              title="Ganti ke Afirmasi Lain"
              aria-label="Refresh Afirmasi"
            >
              <RefreshCw className={`w-3.5 h-3.5 transition-transform duration-300 ${isRefreshing ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>

        {/* Kanan: Jam Digital Proporsional, Tajam & Bersih */}
        <div className="shrink-0 flex items-center justify-center">
          <div className="rounded-xl bg-slate-950/80 border border-white/12 px-5 py-3.5 flex items-center justify-center shadow-inner">
            <div className="flex items-baseline gap-1 font-mono tabular-nums select-none">
              <span className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-none">
                {hours}
              </span>
              <span className="text-2xl sm:text-3xl font-bold text-emerald-400 leading-none px-0.5">
                :
              </span>
              <span className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-none">
                {minutes}
              </span>
              <span className="ml-1.5 text-lg sm:text-xl font-semibold text-emerald-400/90 leading-none">
                {seconds}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
