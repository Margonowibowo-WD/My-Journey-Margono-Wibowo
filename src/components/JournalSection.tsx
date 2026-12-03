import React, { useState } from 'react';
import { Save, Sparkles, HardDrive, Eye, EyeOff, Check, Trash2, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { DayReflection } from '../types';
import { formatDateKey } from '../utils/initialData';

interface JournalSectionProps {
  selectedDate: Date;
  reflections: Record<string, DayReflection>;
  affirmations: string[];
  currentAffirmationIndex?: number;
  onSaveReflection: (dateStr: string, data: DayReflection) => void;
  onOpenCustomAffirmation: () => void;
  onSelectAffirmation?: (index: number) => void;
  onDeleteAffirmation?: (index: number) => void;
  onOpenBackupModal: () => void;
  forceExpanded?: boolean;
}

export const JournalSection: React.FC<JournalSectionProps> = ({
  selectedDate,
  reflections,
  affirmations,
  currentAffirmationIndex = 0,
  onSaveReflection,
  onOpenCustomAffirmation,
  onSelectAffirmation,
  onDeleteAffirmation,
  onOpenBackupModal,
  forceExpanded
}) => {
  const [activeTab, setActiveTab] = useState<'journal' | 'vision'>('journal');
  const [isCollapsed, setIsCollapsed] = useState(forceExpanded !== undefined ? !forceExpanded : true);

  React.useEffect(() => {
    if (forceExpanded !== undefined) {
      setIsCollapsed(!forceExpanded);
    }
  }, [forceExpanded]);
  const selectedStr = formatDateKey(selectedDate);
  const currentReflection = reflections[selectedStr] || {
    impianTerbesar: '',
    kenapaPenting: '',
    bikinSemangat: '',
    versiTerbaik: '',
    emosiDiinginkan: '',
    polaLama: '',
    gratitude: '',
    learning: '',
    perbaikan: ''
  };

  const [formData, setFormData] = useState<DayReflection>(currentReflection);

  // Sync state when selected date or reflections change
  React.useEffect(() => {
    setFormData(
      reflections[selectedStr] || {
        impianTerbesar: '',
        kenapaPenting: '',
        bikinSemangat: '',
        versiTerbaik: '',
        emosiDiinginkan: '',
        polaLama: '',
        gratitude: '',
        learning: '',
        perbaikan: ''
      }
    );
  }, [selectedStr, reflections]);

  const handleChange = (field: keyof DayReflection, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    onSaveReflection(selectedStr, formData);
  };

  const shortMonthNames = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
  const dateFormattedText = `${selectedDate.getDate()} ${shortMonthNames[selectedDate.getMonth()]} ${selectedDate.getFullYear()}`;

  return (
    <section className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-200/90 dark:border-slate-800 overflow-hidden transition-all duration-300 hover:shadow-md">
      <div className="px-5 sm:px-7 pt-5 sm:pt-6 pb-4">
        <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-1.5 h-10 rounded-full bg-sky-600 shrink-0" />
            <div className="w-10 h-10 rounded-2xl bg-sky-50 dark:bg-sky-950/70 text-sky-600 dark:text-sky-400 border border-sky-200/70 dark:border-sky-800/60 flex items-center justify-center shrink-0 text-xl">
              🌟
            </div>
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white leading-tight truncate">
              Jurnal Pribadi
            </h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 shrink-0">
              {dateFormattedText}
            </span>

            {/* Tombol Show / Hide dengan animasi transisi halus */}
            <button
              type="button"
              onClick={() => setIsCollapsed(prev => !prev)}
              className="px-3.5 py-1.5 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold transition-colors flex items-center gap-1.5 border border-slate-200 dark:border-slate-700 cursor-pointer"
              title={isCollapsed ? 'Tampilkan Jurnal Pribadi' : 'Sembunyikan Jurnal Pribadi'}
            >
              {isCollapsed ? (
                <>
                  <Eye className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                  <span>Show</span>
                </>
              ) : (
                <>
                  <EyeOff className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                  <span>Hide</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Konten Collapsible dengan Animasi Memanjakan Mata */}
      <AnimatePresence initial={false}>
        {!isCollapsed && (
          <motion.div
            key="journal-collapsible-content"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            {/* Sub Tabs */}
            <div className="flex border-b border-slate-200/80 dark:border-slate-800 overflow-x-auto bg-slate-50/70 dark:bg-slate-950/60 p-2 gap-1 sm:gap-2">
              <button
                onClick={() => setActiveTab('journal')}
                className={`px-4 sm:px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 shrink-0 cursor-pointer ${
                  activeTab === 'journal'
                    ? 'bg-white dark:bg-slate-800 text-sky-600 dark:text-sky-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/60 dark:hover:bg-slate-800/60'
                }`}
              >
                <span className="text-base">✨</span>
                Catatan Harian & Refleksi Diri
              </button>

              <button
                onClick={() => setActiveTab('vision')}
                className={`px-4 sm:px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 shrink-0 cursor-pointer ${
                  activeTab === 'vision'
                    ? 'bg-white dark:bg-slate-800 text-sky-600 dark:text-sky-400 shadow-sm font-bold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/60 dark:hover:bg-slate-800/60'
                }`}
              >
                <Sparkles className="w-4 h-4 text-amber-500" />
                Pengaturan &amp; Bank Afirmasi
              </button>
            </div>

            {/* Tab 1: Catatan Harian & Refleksi Diri */}
            {activeTab === 'journal' && (
              <div className="p-5 sm:p-8 space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b-2 border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-3">
                    <span className="w-1.5 h-11 rounded-full bg-sky-500 shrink-0" />
                    <div className="w-11 h-11 rounded-2xl bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0 text-xl shadow-xs">
                      🌟
                    </div>
                    <h3 className="text-base sm:text-xl font-extrabold text-slate-900 dark:text-white leading-tight">
                      Catatan &amp; Refleksi Diri Margono Wibowo
                    </h3>
                  </div>

                  <button
                    onClick={handleSave}
                    className="px-6 py-3 rounded-2xl bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-700 hover:to-indigo-700 text-white text-xs sm:text-sm font-bold shadow-lg shadow-sky-500/25 active:scale-95 transition-all flex items-center gap-2 cursor-pointer self-start sm:self-auto"
                  >
                    <Save className="w-4 h-4" />
                    Simpan Refleksi Lengkap
                  </button>
                </div>

          {/* PILAR 1: MIMPI */}
          <div className="rounded-3xl p-6 sm:p-8 bg-slate-50/80 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200/80 dark:border-amber-800/60 flex items-center justify-center text-2xl shrink-0">
                👑
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                  Pilar Visi Tertinggi
                </span>
                <h4 className="text-base sm:text-xl font-extrabold text-slate-900 dark:text-white">
                  MIMPI &amp; TUJUAN BESAR
                </h4>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="space-y-2">
                <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200">
                  1. Apa Impian Terbesarmu Saat Ini?
                </label>
                <textarea
                  rows={4}
                  value={formData.impianTerbesar}
                  onChange={e => handleChange('impianTerbesar', e.target.value)}
                  className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 p-3.5 text-sm sm:text-base text-slate-800 dark:text-slate-100 font-body bg-white dark:bg-slate-900 focus:ring-2 focus:ring-slate-400 focus:outline-none transition-all shadow-2xs"
                  placeholder="Tuliskan visi terbesar yang ingin dicapai..."
                />
              </div>

              <div className="space-y-2">
                <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200">
                  2. Kenapa Impian Ini Penting?
                </label>
                <textarea
                  rows={4}
                  value={formData.kenapaPenting}
                  onChange={e => handleChange('kenapaPenting', e.target.value)}
                  className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 p-3.5 text-sm sm:text-base text-slate-800 dark:text-slate-100 font-body bg-white dark:bg-slate-900 focus:ring-2 focus:ring-slate-400 focus:outline-none transition-all shadow-2xs"
                  placeholder="Alasan mendalam di balik impian tersebut..."
                />
              </div>

              <div className="space-y-2">
                <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200">
                  3. Apa Hal Yang Membuatmu Semangat Mengejar Impian Itu?
                </label>
                <textarea
                  rows={4}
                  value={formData.bikinSemangat}
                  onChange={e => handleChange('bikinSemangat', e.target.value)}
                  className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 p-3.5 text-sm sm:text-base text-slate-800 dark:text-slate-100 font-body bg-white dark:bg-slate-900 focus:ring-2 focus:ring-slate-400 focus:outline-none transition-all shadow-2xs"
                  placeholder="Bahan bakar semangat yang menyalakan tekadmu..."
                />
              </div>
            </div>
          </div>

          {/* PILAR 2 & 3: PAGI & MALAM */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* REFLEKSI PAGI */}
            <div className="rounded-3xl p-6 sm:p-7 bg-slate-50/80 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-sky-50 dark:bg-sky-950/60 border border-sky-200/80 dark:border-sky-800/60 flex items-center justify-center text-xl shrink-0">
                  ☀️
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                    Intensi Pagi Hari
                  </span>
                  <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    REFLEKSI PAGI
                  </h4>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200">
                    Siapa Versi Terbaik Hari Ini yang Akan Kita Tunjukkan?
                  </label>
                  <textarea
                    rows={3}
                    value={formData.versiTerbaik}
                    onChange={e => handleChange('versiTerbaik', e.target.value)}
                    className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 p-3.5 text-sm text-slate-800 dark:text-slate-100 font-body bg-white dark:bg-slate-900 focus:ring-2 focus:ring-slate-400 focus:outline-none shadow-2xs"
                    placeholder="Identitas & sikap pemenang hari ini..."
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200">
                    Emosi Apa yang Ingin Aku Rasakan Hari Ini?
                  </label>
                  <textarea
                    rows={3}
                    value={formData.emosiDiinginkan}
                    onChange={e => handleChange('emosiDiinginkan', e.target.value)}
                    className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 p-3.5 text-sm text-slate-800 dark:text-slate-100 font-body bg-white dark:bg-slate-900 focus:ring-2 focus:ring-slate-400 focus:outline-none shadow-2xs"
                    placeholder="Ketenangan, antusiasme, rasa percaya diri..."
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200">
                    Pola Lama Apa yang Tidak Aku Izinkan Masuk Hari Ini?
                  </label>
                  <textarea
                    rows={3}
                    value={formData.polaLama}
                    onChange={e => handleChange('polaLama', e.target.value)}
                    className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 p-3.5 text-sm text-slate-800 dark:text-slate-100 font-body bg-white dark:bg-slate-900 focus:ring-2 focus:ring-slate-400 focus:outline-none shadow-2xs"
                    placeholder="Menunda-nunda, ragu-ragu, distraksi yang tidak perlu..."
                  />
                </div>
              </div>
            </div>

            {/* REFLEKSI MALAM */}
            <div className="rounded-3xl p-6 sm:p-7 bg-slate-50/80 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/80 dark:border-indigo-800/60 flex items-center justify-center text-xl shrink-0">
                  🌙
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
                    Evaluasi &amp; Damai Jiwa
                  </span>
                  <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    REFLEKSI MALAM
                  </h4>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200">
                    Hal yang Paling Disyukuri:
                  </label>
                  <textarea
                    rows={3}
                    value={formData.gratitude}
                    onChange={e => handleChange('gratitude', e.target.value)}
                    className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 p-3.5 text-sm text-slate-800 dark:text-slate-100 font-body bg-white dark:bg-slate-900 focus:ring-2 focus:ring-slate-400 focus:outline-none shadow-2xs"
                    placeholder="Rahmat, kesehatan, kelancaran bisnis, kehangatan keluarga..."
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200">
                    Pelajaran Apa yang Didapat:
                  </label>
                  <textarea
                    rows={3}
                    value={formData.learning}
                    onChange={e => handleChange('learning', e.target.value)}
                    className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 p-3.5 text-sm text-slate-800 dark:text-slate-100 font-body bg-white dark:bg-slate-900 focus:ring-2 focus:ring-slate-400 focus:outline-none shadow-2xs"
                    placeholder="Wawasan baru dan hikmah dari pengalaman hari ini..."
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200">
                    Hal yang Perlu Diperbaiki:
                  </label>
                  <textarea
                    rows={3}
                    value={formData.perbaikan}
                    onChange={e => handleChange('perbaikan', e.target.value)}
                    className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 p-3.5 text-sm text-slate-800 dark:text-slate-100 font-body bg-white dark:bg-slate-900 focus:ring-2 focus:ring-slate-400 focus:outline-none shadow-2xs"
                    placeholder="Langkah perbaikan agar esok hari jauh lebih berkualitas..."
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
            <div className="text-xs text-slate-400 dark:text-slate-500 font-body italic flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Seluruh refleksi otomatis tersimpan per tanggal terpilih.
            </div>
            <button
              onClick={handleSave}
              className="px-6 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-all shadow-md shadow-sky-500/20 active:scale-95 cursor-pointer"
            >
              Simpan Refleksi
            </button>
          </div>
        </div>
      )}

      {/* Tab 2: Pengaturan & Bank Afirmasi */}
      {activeTab === 'vision' && (
        <div className="p-5 sm:p-7 space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
            <span className="w-1.5 h-11 rounded-full bg-amber-500 shrink-0" />
            <div className="w-11 h-11 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 text-xl">
              ✨
            </div>
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white leading-tight">
              Pengaturan Afirmasi &amp; Fitur Pendukung
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="p-5 rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/40 space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border border-amber-200/70 dark:border-amber-800/60 flex items-center justify-center text-lg font-bold shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">Pengaturan Afirmasi Harian</h4>
              </div>
              <button
                onClick={onOpenCustomAffirmation}
                className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 dark:bg-slate-700 dark:hover:bg-slate-600 text-white font-bold text-xs rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Afirmasi Baru</span>
              </button>
            </div>

            <div className="p-5 rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/40 space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200/70 dark:border-indigo-800/60 flex items-center justify-center text-lg font-bold shrink-0">
                  <HardDrive className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">Cadangan &amp; Pemulihan</h4>
              </div>
              <button
                onClick={onOpenBackupModal}
                className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 dark:bg-slate-700 dark:hover:bg-slate-600 text-white font-bold text-xs rounded-xl transition-colors cursor-pointer"
              >
                Buka Cadangan
              </button>
            </div>
          </div>

          <div className="bg-slate-50/80 dark:bg-slate-800/40 rounded-3xl p-5 border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                Daftar Afirmasi Margono Wibowo ({affirmations.length}):
              </h4>
              <button
                type="button"
                onClick={onOpenCustomAffirmation}
                className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 text-[11px] font-bold flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Afirmasi</span>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-body text-slate-700 dark:text-slate-300">
              {affirmations.map((aff, index) => {
                const isActive = index === currentAffirmationIndex;
                return (
                  <div
                    key={`aff-${index}`}
                    className={`p-3.5 rounded-2xl border flex flex-col justify-between gap-2.5 transition-colors ${
                      isActive
                        ? 'bg-emerald-50/60 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-700'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <span className="text-amber-500 font-bold shrink-0 mt-0.5">✦</span>
                      <span className="text-slate-700 dark:text-slate-200 leading-relaxed">"{aff}"</span>
                    </div>
                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                      {isActive ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
                          <Check className="w-3 h-3" />
                          <span>Sedang Ditampilkan di Atas</span>
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onSelectAffirmation && onSelectAffirmation(index)}
                          className="text-[11px] font-bold text-sky-600 dark:text-sky-400 hover:underline cursor-pointer"
                        >
                          Tampilkan di Banner
                        </button>
                      )}
                      {affirmations.length > 1 && onDeleteAffirmation && (
                        <button
                          type="button"
                          onClick={() => onDeleteAffirmation(index)}
                          className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer"
                          title="Hapus Afirmasi"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </motion.div>
  )}
</AnimatePresence>
    </section>
  );
};
