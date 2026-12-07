import React, { useState } from 'react';
import { Save, Sparkles, HardDrive, Eye, EyeOff, Check, Trash2, Plus, BookOpen, Sun, Moon, Crown } from 'lucide-react';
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

  const shortMonthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const dateFormattedText = `${selectedDate.getDate()} ${shortMonthNames[selectedDate.getMonth()]} ${selectedDate.getFullYear()}`;

  return (
    <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs overflow-hidden">
      <div className="px-5 sm:px-6 pt-5 pb-4">
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 border border-sky-200/70 dark:border-sky-800/60 flex items-center justify-center shrink-0">
              <BookOpen className="w-4 h-4" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight truncate">
              Jurnal Pribadi
            </h3>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap">
              {dateFormattedText}
            </span>

            {!forceExpanded && (
              <button
                type="button"
                onClick={() => setIsCollapsed(prev => !prev)}
                className="h-8 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-colors flex items-center gap-1.5 border border-slate-200 dark:border-slate-700 cursor-pointer whitespace-nowrap"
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
            )}
          </div>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {!isCollapsed && (
          <motion.div
            key="journal-collapsible-content"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            {/* Sub Tabs */}
            <div className="px-5 sm:px-6 pb-4">
              <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700/60 gap-1">
                <button
                  type="button"
                  onClick={() => setActiveTab('journal')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                    activeTab === 'journal'
                      ? 'bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-2xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Refleksi Diri</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('vision')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                    activeTab === 'vision'
                      ? 'bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-2xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <span>Pengaturan &amp; Bank Afirmasi</span>
                </button>
              </div>
            </div>

            {activeTab === 'journal' && (
              <div className="px-5 sm:px-6 pb-6 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                    Catatan &amp; Refleksi Diri
                  </h4>
                  <button
                    type="button"
                    onClick={handleSave}
                    className="h-9 px-4 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer self-start sm:self-auto whitespace-nowrap"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Simpan Refleksi</span>
                  </button>
                </div>

                {/* Pilar 1: Mimpi & Tujuan Besar */}
                <div className="rounded-xl p-5 bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 space-y-4">
                  <div className="flex items-center gap-2.5">
                    <Crown className="w-4 h-4 text-amber-500 shrink-0" />
                    <h5 className="text-sm font-bold text-slate-900 dark:text-white">
                      Mimpi &amp; Tujuan Besar
                    </h5>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        1. Apa Impian Terbesarmu Saat Ini?
                      </label>
                      <textarea
                        rows={4}
                        value={formData.impianTerbesar}
                        onChange={e => handleChange('impianTerbesar', e.target.value)}
                        className="w-full rounded-xl border border-slate-200 dark:border-slate-700 p-3 text-sm text-slate-800 dark:text-slate-100 font-body bg-white dark:bg-slate-900 focus:outline-none"
                        placeholder="Tuliskan visi terbesar yang ingin dicapai..."
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        2. Kenapa Impian Ini Penting?
                      </label>
                      <textarea
                        rows={4}
                        value={formData.kenapaPenting}
                        onChange={e => handleChange('kenapaPenting', e.target.value)}
                        className="w-full rounded-xl border border-slate-200 dark:border-slate-700 p-3 text-sm text-slate-800 dark:text-slate-100 font-body bg-white dark:bg-slate-900 focus:outline-none"
                        placeholder="Alasan mendalam di balik impian tersebut..."
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        3. Apa Hal Yang Membuatmu Semangat?
                      </label>
                      <textarea
                        rows={4}
                        value={formData.bikinSemangat}
                        onChange={e => handleChange('bikinSemangat', e.target.value)}
                        className="w-full rounded-xl border border-slate-200 dark:border-slate-700 p-3 text-sm text-slate-800 dark:text-slate-100 font-body bg-white dark:bg-slate-900 focus:outline-none"
                        placeholder="Bahan bakar semangat yang menyalakan tekadmu..."
                      />
                    </div>
                  </div>
                </div>

                {/* Pilar 2 & 3: Refleksi Pagi & Malam */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  <div className="rounded-xl p-5 bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 space-y-4">
                    <div className="flex items-center gap-2.5">
                      <Sun className="w-4 h-4 text-sky-500 shrink-0" />
                      <h5 className="text-sm font-bold text-slate-900 dark:text-white">
                        Refleksi Pagi
                      </h5>
                    </div>

                    <div className="space-y-3.5">
                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                          Siapa Versi Terbaik Hari Ini yang Akan Ditunjukkan?
                        </label>
                        <textarea
                          rows={3}
                          value={formData.versiTerbaik}
                          onChange={e => handleChange('versiTerbaik', e.target.value)}
                          className="w-full rounded-xl border border-slate-200 dark:border-slate-700 p-3 text-sm text-slate-800 dark:text-slate-100 font-body bg-white dark:bg-slate-900 focus:outline-none"
                          placeholder="Identitas & sikap pemenang hari ini..."
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                          Emosi Apa yang Ingin Dirasakan Hari Ini?
                        </label>
                        <textarea
                          rows={3}
                          value={formData.emosiDiinginkan}
                          onChange={e => handleChange('emosiDiinginkan', e.target.value)}
                          className="w-full rounded-xl border border-slate-200 dark:border-slate-700 p-3 text-sm text-slate-800 dark:text-slate-100 font-body bg-white dark:bg-slate-900 focus:outline-none"
                          placeholder="Ketenangan, antusiasme, rasa percaya diri..."
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                          Pola Lama Apa yang Tidak Diizinkan Masuk Hari Ini?
                        </label>
                        <textarea
                          rows={3}
                          value={formData.polaLama}
                          onChange={e => handleChange('polaLama', e.target.value)}
                          className="w-full rounded-xl border border-slate-200 dark:border-slate-700 p-3 text-sm text-slate-800 dark:text-slate-100 font-body bg-white dark:bg-slate-900 focus:outline-none"
                          placeholder="Menunda-nunda, ragu-ragu, distraksi..."
                        />
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl p-5 bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 space-y-4">
                    <div className="flex items-center gap-2.5">
                      <Moon className="w-4 h-4 text-indigo-500 shrink-0" />
                      <h5 className="text-sm font-bold text-slate-900 dark:text-white">
                        Refleksi Malam
                      </h5>
                    </div>

                    <div className="space-y-3.5">
                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                          Hal yang Paling Disyukuri
                        </label>
                        <textarea
                          rows={3}
                          value={formData.gratitude}
                          onChange={e => handleChange('gratitude', e.target.value)}
                          className="w-full rounded-xl border border-slate-200 dark:border-slate-700 p-3 text-sm text-slate-800 dark:text-slate-100 font-body bg-white dark:bg-slate-900 focus:outline-none"
                          placeholder="Rahmat, kesehatan, kelancaran kerja, keluarga..."
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                          Pelajaran Apa yang Didapat
                        </label>
                        <textarea
                          rows={3}
                          value={formData.learning}
                          onChange={e => handleChange('learning', e.target.value)}
                          className="w-full rounded-xl border border-slate-200 dark:border-slate-700 p-3 text-sm text-slate-800 dark:text-slate-100 font-body bg-white dark:bg-slate-900 focus:outline-none"
                          placeholder="Wawasan baru dan hikmah hari ini..."
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                          Hal yang Perlu Diperbaiki
                        </label>
                        <textarea
                          rows={3}
                          value={formData.perbaikan}
                          onChange={e => handleChange('perbaikan', e.target.value)}
                          className="w-full rounded-xl border border-slate-200 dark:border-slate-700 p-3 text-sm text-slate-800 dark:text-slate-100 font-body bg-white dark:bg-slate-900 focus:outline-none"
                          placeholder="Langkah perbaikan untuk esok hari..."
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'vision' && (
              <div className="px-5 sm:px-6 pb-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border border-amber-200/70 dark:border-amber-800/60 flex items-center justify-center shrink-0">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                        Afirmasi Harian
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={onOpenCustomAffirmation}
                      className="h-9 px-3.5 bg-slate-900 hover:bg-slate-800 dark:bg-slate-700 dark:hover:bg-slate-600 text-white font-semibold text-xs rounded-xl transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Tambah Afirmasi</span>
                    </button>
                  </div>

                  <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200/70 dark:border-indigo-800/60 flex items-center justify-center shrink-0">
                        <HardDrive className="w-4 h-4" />
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                        Cadangan &amp; Pemulihan
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={onOpenBackupModal}
                      className="h-9 px-3.5 bg-slate-900 hover:bg-slate-800 dark:bg-slate-700 dark:hover:bg-slate-600 text-white font-semibold text-xs rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Buka Cadangan
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 tabular-nums">
                      Daftar Afirmasi ({affirmations.length})
                    </h4>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-body">
                    {affirmations.map((aff, index) => {
                      const isActive = index === currentAffirmationIndex;
                      return (
                        <div
                          key={`aff-${index}`}
                          className={`p-3.5 rounded-xl border flex flex-col justify-between gap-2.5 transition-colors ${
                            isActive
                              ? 'bg-emerald-50/60 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-700'
                              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                          }`}
                        >
                          <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                            "{aff}"
                          </p>
                          <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                            {isActive ? (
                              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                                <Check className="w-3.5 h-3.5" />
                                <span>Aktif di Banner</span>
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => onSelectAffirmation && onSelectAffirmation(index)}
                                className="text-[11px] font-semibold text-sky-600 dark:text-sky-400 hover:underline cursor-pointer"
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
