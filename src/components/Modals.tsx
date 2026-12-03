import React, { useState, useEffect } from 'react';
import { X, Sparkles, Trophy, Copy, Check, FileText, Cloud, CloudUpload, CloudDownload, RefreshCw, Code, AlertTriangle, FileSpreadsheet, FileCode } from 'lucide-react';
import { ScheduledTask, DailyTask, Habit, TimeCategory } from '../types';

// 1. Personal Notes Modal (Besar, Lega, dan Nyaman Dibaca)
export const PersonalNotesModal: React.FC<{
  isOpen: boolean;
  notes: string;
  onClose: () => void;
  onSave: (notes: string) => void;
}> = ({ isOpen, notes, onClose, onSave }) => {
  const [content, setContent] = useState(notes);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setContent(notes);
    setCopied(false);
  }, [notes, isOpen]);

  if (!isOpen) return null;

  const handleCopy = () => {
    if (!content) return;
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      onSave(content);
    }
  };

  const charCount = content.length;
  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/75 backdrop-blur-md animate-pop-check">
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl border-2 border-amber-300/40 dark:border-amber-600/30">
        {/* Header Modal */}
        <div className="flex items-start justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-400/40 text-amber-600 dark:text-amber-400 flex items-center justify-center text-2xl shadow-xs">
              📝
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
                <span>Catatan Pribadi & Ide Strategis</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700">
                  Margono wibowo
                </span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-body mt-0.5">
                Ruang luas untuk mencatat gagasan spontan, poin penting, rencana kerja, dan afirmasi pribadi.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            title="Tutup Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Isi Textarea Ukuran Besar */}
        <div className="flex-1 my-4 flex flex-col min-h-0">
          <textarea
            value={content}
            onChange={e => setContent(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full flex-1 min-h-[380px] sm:min-h-[440px] p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/80 text-slate-900 dark:text-slate-100 font-sans leading-relaxed focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 focus:outline-none text-sm sm:text-base resize-y shadow-inner"
            placeholder="Tuliskan ide brilian, target masa depan, atau catatan kilat Anda di sini... (Tekan Ctrl + Enter untuk simpan cepat)"
            autoFocus
          />
        </div>

        {/* Footer Modal: Statistik & Tombol Aksi */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
            <span className="font-semibold text-slate-600 dark:text-slate-300">
              {charCount} karakter • {wordCount} kata
            </span>
            <button
              onClick={handleCopy}
              disabled={!content.trim()}
              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-[11px] flex items-center gap-1.5 transition-all disabled:opacity-40 cursor-pointer"
              title="Salin seluruh isi catatan ke clipboard"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Tersalin!' : 'Salin Teks'}</span>
            </button>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
            <span className="hidden md:inline text-[11px] text-slate-400 italic">
              Shortcut: Ctrl + Enter untuk simpan
            </span>
            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold text-xs hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Batal
            </button>
            <button
              onClick={() => onSave(content)}
              className="px-6 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-md shadow-amber-500/25 active:scale-95 transition-all cursor-pointer flex items-center gap-1.5"
            >
              <Check className="w-4 h-4" />
              <span>Simpan Catatan</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// 2. Add / Edit Scheduled Task Modal (Pengingat / Catatan Jangan Sampai Lupa)
export const ScheduledTaskModal: React.FC<{
  isOpen: boolean;
  taskToEdit: ScheduledTask | null;
  defaultDate?: string;
  defaultDeadline: string;
  onClose: () => void;
  onSave: (task: {
    id?: string;
    title: string;
    deadline: string;
    notes?: string;
    repeat?: 'none' | 'daily' | 'weekly' | 'monthly' | '3months' | '6months' | 'yearly';
  }) => void;
}> = ({ isOpen, taskToEdit, defaultDeadline, onClose, onSave }) => {
  const [title, setTitle] = useState('');
  const [deadline, setDeadline] = useState('');
  const [repeat, setRepeat] = useState<'none' | 'daily' | 'weekly' | 'monthly' | '3months' | '6months' | 'yearly'>('none');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title);
      setDeadline(taskToEdit.deadline || defaultDeadline);
      setRepeat(taskToEdit.repeat || 'none');
      setNotes(taskToEdit.notes || '');
    } else {
      setTitle('');
      setDeadline(defaultDeadline);
      setRepeat('none');
      setNotes('');
    }
  }, [taskToEdit, defaultDeadline, isOpen]);

  if (!isOpen) return null;

  const repeatOptions = [
    { value: 'none', label: 'Sekali Saja', desc: 'Tanpa Pengulangan' },
    { value: 'daily', label: 'Harian', desc: 'Setiap Hari' },
    { value: 'weekly', label: 'Mingguan', desc: 'Setiap Minggu' },
    { value: 'monthly', label: 'Bulanan', desc: 'Setiap Bulan' },
    { value: '3months', label: 'Per 3 Bulan', desc: 'Triwulanan' },
    { value: '6months', label: 'Per 6 Bulan', desc: 'Semesteran' },
    { value: 'yearly', label: 'Tahunan', desc: 'Setiap Tahun' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-pop-check">
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 max-w-lg w-full shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4 max-h-[92vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span>⏰</span>
            <span>{taskToEdit ? 'Edit Catatan Jangan Sampai Lupa' : 'Tambah Catatan Jangan Sampai Lupa'}</span>
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 rounded-lg cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3.5 text-xs">
          {/* Judul Catatan / Pengingat */}
          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
              Nama Catatan / Agenda Pengingat:
            </label>
            <input
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              placeholder="Contoh: Pembayaran Pajak, Audit Keuangan Bulanan, Upload Video YouTube..."
              autoFocus
            />
          </div>

          {/* Batas Waktu (Deadline Saja - Tanggal Mulai Ditiadakan) */}
          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1 flex items-center justify-between">
              <span>Batas Waktu (Deadline Jatuh Tempo):</span>
              <span className="text-[10px] text-slate-400 font-normal">Waktu target penyelesaian</span>
            </label>
            <input
              type="date"
              value={deadline}
              onChange={e => setDeadline(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500 focus:outline-none font-sans"
            />
          </div>

          {/* Pengulangan Rutin (Hari, Minggu, Bulan, Tahun) */}
          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1.5 flex items-center gap-1.5">
              <span>🔁 Pengulangan Rutin:</span>
              <span className="text-[10px] text-slate-400 font-normal">(Untuk pengingat berkala)</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {repeatOptions.map(opt => {
                const isSelected = repeat === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setRepeat(opt.value as any)}
                    className={`p-2 rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-indigo-50 dark:bg-indigo-950/70 border-indigo-500 text-indigo-700 dark:text-indigo-300 font-bold ring-2 ring-indigo-500/20'
                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-750'
                    }`}
                  >
                    <p className="text-xs font-bold leading-tight">{opt.label}</p>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">{opt.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Keterangan / Informasi Tambahan */}
          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
              Keterangan / Informasi Tambahan:
            </label>
            <textarea
              value={notes}
              onChange={e => setNotes(e.target.value)}
              rows={3}
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500 focus:outline-none resize-y font-body text-xs leading-relaxed"
              placeholder="Tuliskan catatan penting, nomor rekening, link berkas, syarat dokumen, atau rincian lainnya di sini..."
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold text-xs hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            Batal
          </button>
          <button
            onClick={() => {
              if (title.trim()) {
                onSave({
                  id: taskToEdit?.id,
                  title: title.trim(),
                  deadline,
                  notes: notes.trim() || undefined,
                  repeat
                });
              }
            }}
            className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 active:scale-95 cursor-pointer"
          >
            {taskToEdit ? 'Perbarui Catatan' : 'Simpan Catatan'}
          </button>
        </div>
      </div>
    </div>
  );
};

// 3. Add / Edit Daily Task Modal
export const DailyTaskModal: React.FC<{
  isOpen: boolean;
  defaultDate: string;
  taskToEdit?: DailyTask | null;
  onClose: () => void;
  onSave: (title: string, dateStr: string, priority: 'high' | 'medium' | 'low', id?: string) => void;
}> = ({ isOpen, defaultDate, taskToEdit, onClose, onSave }) => {
  const [title, setTitle] = useState('');
  const [dateStr, setDateStr] = useState(defaultDate);
  const [priority, setPriority] = useState<'high' | 'medium' | 'low'>('medium');

  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title);
      setDateStr(taskToEdit.dateStr || defaultDate);
      setPriority(taskToEdit.priority || 'medium');
    } else {
      setTitle('');
      setDateStr(defaultDate);
      setPriority('medium');
    }
  }, [defaultDate, taskToEdit, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-pop-check">
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            {taskToEdit ? 'Edit Catatan Harian Pribadi' : 'Tambah Catatan Harian Pribadi'}
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 rounded-lg cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="space-y-3 text-xs">
          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Nama Agenda Harian:</label>
            <input
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              placeholder="Tuliskan agenda pribadi hari ini..."
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Tanggal Pelaksanaan:</label>
            <input
              type="date"
              value={dateStr}
              onChange={e => setDateStr(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
          </div>
        </div>
        <div className="flex items-center justify-end gap-2 pt-2">
          <button onClick={onClose} className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold text-xs hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
            Batal
          </button>
          <button
            onClick={() => {
              if (title.trim()) {
                onSave(title.trim(), dateStr, priority, taskToEdit?.id);
              }
            }}
            className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-500/20 active:scale-95 cursor-pointer"
          >
            {taskToEdit ? 'Perbarui Agenda' : 'Simpan Agenda'}
          </button>
        </div>
      </div>
    </div>
  );
};

// 4. Add / Edit Habit Modal
export const HabitModal: React.FC<{
  isOpen: boolean;
  habitToEdit?: Habit | null;
  onClose: () => void;
  onSave: (name: string, color: string, id?: string) => void;
}> = ({ isOpen, habitToEdit, onClose, onSave }) => {
  const [name, setName] = useState('');
  const [color, setColor] = useState('#10b981');

  const presets = [
    { name: 'Hijau Zamrud', color: '#10b981' },
    { name: 'Biru Samudra', color: '#0284c7' },
    { name: 'Biru Indigo', color: '#6366f1' },
    { name: 'Ungu Cerah', color: '#8b5cf6' },
    { name: 'Merah Mawar', color: '#e11d48' },
    { name: 'Merah Muda', color: '#ec4899' },
    { name: 'Kuning Emas', color: '#f59e0b' },
    { name: 'Oranye Senja', color: '#f97316' },
    { name: 'Teal Mint', color: '#14b8a6' },
    { name: 'Hijau Muda', color: '#84cc16' },
    { name: 'Cyan Langit', color: '#06b6d4' },
    { name: 'Abu Modern', color: '#64748b' }
  ];

  const normalizeColor = (c: string) => {
    const legacyMap: Record<string, string> = {
      emerald: '#10b981',
      indigo: '#6366f1',
      amber: '#f59e0b',
      rose: '#e11d48',
      purple: '#8b5cf6'
    };
    return legacyMap[c] || c || '#10b981';
  };

  useEffect(() => {
    if (habitToEdit) {
      setName(habitToEdit.name);
      setColor(normalizeColor(habitToEdit.color));
    } else {
      setName('');
      setColor('#10b981');
    }
  }, [habitToEdit, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-pop-check">
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-full shrink-0 shadow-xs" style={{ backgroundColor: color }} />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {habitToEdit ? 'Edit Kebiasaan Baik' : 'Tambah Kebiasaan Baru'}
            </h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 rounded-lg cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="space-y-4 text-xs">
          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Nama Kebiasaan Baik:</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              placeholder="Contoh: Membaca Buku 20 Halaman, Berjalan Santai..."
            />
          </div>

          {/* Pratinjau Tampilan */}
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
            <div className="flex items-center gap-2 min-w-0 pr-2">
              <span
                className="w-3.5 h-3.5 rounded-full shrink-0 shadow-xs ring-2 ring-white dark:ring-slate-900"
                style={{ backgroundColor: color }}
              />
              <span className="font-bold text-slate-800 dark:text-slate-100 truncate text-xs">
                {name.trim() || 'Contoh Nama Kebiasaan'}
              </span>
            </div>
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-black shadow-xs shrink-0 select-none"
              style={{ backgroundColor: color }}
            >
              ✓
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="font-bold text-slate-700 dark:text-slate-300">Pilih Warna Kotak Kebiasaan:</label>
              <div className="flex items-center gap-1.5">
                <input
                  type="color"
                  value={color}
                  onChange={e => setColor(e.target.value)}
                  className="w-7 h-7 rounded-lg cursor-pointer border border-slate-200 dark:border-slate-700 p-0.5 bg-white dark:bg-slate-800"
                  title="Pilih Warna Kustom"
                />
                <span className="text-slate-500 font-mono text-[11px]">{color}</span>
              </div>
            </div>

            <div className="grid grid-cols-6 gap-2 pt-1">
              {presets.map(item => {
                const isSelected = color.toLowerCase() === item.color.toLowerCase();
                return (
                  <button
                    key={item.color}
                    type="button"
                    onClick={() => setColor(item.color)}
                    title={item.name}
                    className={`h-8 rounded-xl flex items-center justify-center transition-all cursor-pointer shadow-xs ${
                      isSelected
                        ? 'ring-2 ring-offset-2 ring-slate-800 dark:ring-white scale-110 shadow-md z-10'
                        : 'hover:scale-105 opacity-85 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: item.color }}
                  >
                    {isSelected && <span className="text-white text-xs font-black drop-shadow">✓</span>}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
        <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          <button onClick={onClose} className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold text-xs hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
            Batal
          </button>
          <button
            onClick={() => {
              if (name.trim()) onSave(name.trim(), color, habitToEdit?.id);
            }}
            className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-500/20 active:scale-95 cursor-pointer"
          >
            {habitToEdit ? 'Perbarui Kebiasaan' : 'Simpan Kebiasaan'}
          </button>
        </div>
      </div>
    </div>
  );
};

// 5. Add / Edit Custom Time Category Modal
export const TimeCategoryModal: React.FC<{
  isOpen: boolean;
  categoryToEdit?: TimeCategory | null;
  onClose: () => void;
  onSave: (name: string, emoji: string, color: string, id?: string) => void;
}> = ({ isOpen, categoryToEdit, onClose, onSave }) => {
  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState('⏱️');
  const [color, setColor] = useState('#3b82f6');

  useEffect(() => {
    if (categoryToEdit) {
      setName(categoryToEdit.name);
      setEmoji(categoryToEdit.emoji || '⏱️');
      setColor(categoryToEdit.color || '#3b82f6');
    } else {
      setName('');
      setEmoji('⏱️');
      setColor('#3b82f6');
    }
  }, [categoryToEdit, isOpen]);

  if (!isOpen) return null;

  const presets = [
    { name: 'Biru Indigo', color: '#6366f1' },
    { name: 'Biru Samudra', color: '#0284c7' },
    { name: 'Hijau Zamrud', color: '#10b981' },
    { name: 'Kuning Emas', color: '#f59e0b' },
    { name: 'Merah Mawar', color: '#e11d48' },
    { name: 'Ungu Cerah', color: '#8b5cf6' },
    { name: 'Merah Muda', color: '#ec4899' },
    { name: 'Teal Mint', color: '#14b8a6' },
    { name: 'Oranye Senja', color: '#f97316' },
    { name: 'Hijau Muda', color: '#84cc16' },
    { name: 'Cyan Langit', color: '#06b6d4' },
    { name: 'Abu Modern', color: '#64748b' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-pop-check">
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-full shrink-0 shadow-xs" style={{ backgroundColor: color }} />
            <span>{categoryToEdit ? 'Edit Indikator Waktu' : 'Buat Indikator Waktu Kustom'}</span>
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 rounded-lg cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="space-y-3.5 text-xs">
          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Nama Kegiatan:</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              placeholder="Contoh: Belajar Coding, Rapat Vendor, Istirahat Siang..."
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Emoji / Ikon:</label>
              <input
                type="text"
                value={emoji}
                maxLength={4}
                onChange={e => setEmoji(e.target.value)}
                className="w-full p-2.5 text-center text-base rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Pilih Warna:</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={color}
                  onChange={e => setColor(e.target.value)}
                  className="w-10 h-10 rounded-xl cursor-pointer border border-slate-200 dark:border-slate-700 p-1 bg-white dark:bg-slate-800"
                />
                <span className="text-slate-500 font-mono text-[11px]">{color}</span>
              </div>
            </div>
          </div>
          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1.5">Preset Warna:</label>
            <div className="grid grid-cols-6 gap-2">
              {presets.map(item => {
                const isSelected = color.toLowerCase() === item.color.toLowerCase();
                return (
                  <button
                    key={item.color}
                    type="button"
                    onClick={() => setColor(item.color)}
                    title={item.name}
                    className={`h-7 rounded-xl flex items-center justify-center transition-all cursor-pointer shadow-xs ${
                      isSelected
                        ? 'ring-2 ring-offset-2 ring-slate-800 dark:ring-white scale-110 shadow-md z-10'
                        : 'hover:scale-105 opacity-85 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: item.color }}
                  >
                    {isSelected && <span className="text-white text-[11px] font-black drop-shadow">✓</span>}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
        <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          <button onClick={onClose} className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold text-xs hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
            Batal
          </button>
          <button
            onClick={() => {
              if (name.trim()) onSave(name.trim(), emoji, color, categoryToEdit?.id);
            }}
            className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 active:scale-95 cursor-pointer"
          >
            {categoryToEdit ? 'Perbarui Indikator' : 'Simpan Indikator'}
          </button>
        </div>
      </div>
    </div>
  );
};

// 6. Focus Timer Modal
export const FocusTimerModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
}> = ({ isOpen, onClose, onComplete }) => {
  const [minutes, setMinutes] = useState(25);
  const [secondsRemaining, setSecondsRemaining] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    setSecondsRemaining(minutes * 60);
    setIsRunning(false);
  }, [minutes, isOpen]);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isRunning) {
      interval = setInterval(() => {
        setSecondsRemaining(prev => {
          if (prev <= 1) {
            setIsRunning(false);
            onComplete();
            return minutes * 60;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, minutes, onComplete]);

  if (!isOpen) return null;

  const m = Math.floor(secondsRemaining / 60);
  const s = secondsRemaining % 60;
  const timeFormatted = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-pop-check">
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 max-w-sm w-full shadow-2xl border border-slate-200 dark:border-slate-800 text-center space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span>🍅</span> Sesi Fokus Margono
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 rounded-lg cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="py-2">
          <div className="text-5xl font-black font-sans text-slate-900 dark:text-white tracking-tight">
            {timeFormatted}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-body mt-2">
            {isRunning ? '🔥 Sedang berjalan... Tetap fokus penuh!' : 'Siap untuk fokus tanpa gangguan'}
          </p>
        </div>
        <div className="p-3 bg-slate-50 dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2 text-left">
          <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300">
            Atur Waktu Kustom (Menit):
          </label>
          <div className="flex items-center gap-2">
            <input
              type="number"
              min={1}
              max={180}
              value={minutes}
              onChange={e => setMinutes(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-20 p-2 text-center text-xs font-bold rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500 focus:outline-none"
            />
            <span className="text-xs text-slate-500 font-body">Menit</span>
          </div>
          <div className="flex items-center justify-between gap-1 pt-1">
            {[15, 25, 45, 60].map(val => (
              <button
                key={val}
                type="button"
                onClick={() => setMinutes(val)}
                className={`px-2.5 py-1 text-[10px] font-semibold rounded-lg cursor-pointer ${
                  minutes === val
                    ? 'bg-rose-100 dark:bg-rose-950/80 text-rose-700 dark:text-rose-300 border border-rose-300 dark:border-rose-800'
                    : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                {val}m
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-center gap-3 pt-1">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className={`px-6 py-2.5 rounded-2xl text-white font-bold text-xs shadow-md active:scale-95 transition-all cursor-pointer ${
              isRunning ? 'bg-amber-600 hover:bg-amber-700 shadow-amber-500/20' : 'bg-rose-600 hover:bg-rose-700 shadow-rose-500/20'
            }`}
          >
            {isRunning ? 'Jeda Timer' : 'Mulai Fokus'}
          </button>
          <button
            onClick={() => {
              setIsRunning(false);
              setSecondsRemaining(minutes * 60);
            }}
            className="px-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold text-xs transition-all cursor-pointer"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

// 7. Affirmation Image Upload Modal
export const AffirmationImageModal: React.FC<{
  isOpen: boolean;
  currentImage: string | null;
  onClose: () => void;
  onSaveImage: (base64: string) => void;
  onRemoveImage: () => void;
}> = ({ isOpen, currentImage, onClose, onSaveImage, onRemoveImage }) => {
  const [preview, setPreview] = useState<string | null>(currentImage);
  const [isCompressing, setIsCompressing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [imageSizeKB, setImageSizeKB] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setPreview(currentImage);
    setErrorMsg(null);
    setImageSizeKB(null);
  }, [currentImage, isOpen]);

  const handleSelectedFile = async (file: File | null | undefined) => {
    if (!file) return;
    setErrorMsg(null);
    setIsCompressing(true);
    try {
      const { processImageFileToDataUrl } = await import('../utils/imageStorage');
      const { dataUrl, sizeKB } = await processImageFileToDataUrl(file);
      setPreview(dataUrl);
      setImageSizeKB(sizeKB);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal memproses gambar. Coba pilih file lain.');
    } finally {
      setIsCompressing(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0];
    handleSelectedFile(file);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-pop-check">
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span>🖼️</span> Kelola Gambar Afirmasi
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 rounded-lg cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="space-y-3 text-xs">
          <p className="text-slate-500 dark:text-slate-400 font-body">
            Unggah gambar afirmasi pribadi Anda. Gambar akan disimpan langsung ke penyimpanan &amp; cache browser (IndexedDB) agar selalu muncul cepat tanpa membebani sinkronisasi cloud.
          </p>

          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              const file = e.dataTransfer.files?.[0];
              handleSelectedFile(file);
            }}
            className={`p-3.5 rounded-2xl border-2 border-dashed transition-colors ${
              isDragging
                ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/30'
                : 'border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <label className="block font-bold text-slate-700 dark:text-slate-300">Pilih atau Seret File Gambar:</label>
              <button
                type="button"
                onClick={() => {
                  setErrorMsg(null);
                  setImageSizeKB(null);
                  setPreview('/afirmasi_margono.jpg');
                }}
                className="text-[11px] font-bold text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white underline cursor-pointer"
              >
                Gunakan Poster Bawaan
              </button>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="block w-full text-xs text-slate-500 dark:text-slate-400 file:mr-3 file:py-2 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-slate-200 dark:file:bg-slate-700 file:text-slate-800 dark:file:text-slate-100 hover:file:bg-slate-300 dark:hover:file:bg-slate-600 cursor-pointer"
            />
          </div>

          {errorMsg && (
            <div className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-[11px] font-semibold">
              ⚠️ {errorMsg}
            </div>
          )}

          {isCompressing && (
            <p className="text-[11px] text-sky-600 dark:text-sky-400 flex items-center gap-1.5 font-medium">
              <span>⏳</span> Memproses gambar &amp; menyiapkan penyimpanan cache browser...
            </p>
          )}

          {preview ? (
            <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 text-center">
              <p className="text-[11px] font-bold text-slate-600 dark:text-slate-400 mb-2">
                Pratinjau Gambar {imageSizeKB ? `(${imageSizeKB} KB)` : ''}:
              </p>
              <img
                src={preview}
                alt="Pratinjau Gambar Afirmasi"
                onError={() => setErrorMsg('Pratinjau gambar gagal dimuat. Silakan pilih file gambar lain.')}
                className="max-h-48 mx-auto object-contain rounded-xl border border-slate-200 dark:border-slate-600 shadow-sm bg-white"
              />
              <p className="text-[10px] text-emerald-700 dark:text-emerald-400 mt-2 font-medium">
                ✓ Siap disimpan ke Penyimpanan &amp; Cache Browser (IndexedDB)
              </p>
            </div>
          ) : (
            <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 text-center text-slate-400 text-[11px]">
              Belum ada gambar dipilih. Pilih file dari perangkat Anda atau klik &quot;Gunakan Poster Bawaan&quot;.
            </div>
          )}
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
          {currentImage ? (
            <button type="button" onClick={onRemoveImage} className="px-3 py-2 rounded-xl text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-xs font-semibold cursor-pointer">
              Hapus Gambar
            </button>
          ) : <span />}
          <div className="flex items-center gap-2 ml-auto">
            <button onClick={onClose} className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold text-xs hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
              Batal
            </button>
            <button
              disabled={isCompressing || !preview}
              onClick={() => {
                if (preview && !isCompressing) onSaveImage(preview);
              }}
              className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold text-xs shadow-sm cursor-pointer transition-colors"
            >
              {isCompressing ? 'Memproses...' : 'Simpan Gambar'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// 8. Fullscreen Lightbox View Modal
export const LightboxModal: React.FC<{
  isOpen: boolean;
  imageSrc: string | null;
  onClose: () => void;
  onOpenManage: () => void;
}> = ({ isOpen, imageSrc, onClose, onOpenManage }) => {
  const [imgLoadFailed, setImgLoadFailed] = useState(false);

  useEffect(() => {
    setImgLoadFailed(false);
  }, [imageSrc, isOpen]);

  if (!isOpen || !imageSrc) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/90 image-lightbox-modal" onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative bg-slate-900 border border-white/15 rounded-3xl overflow-hidden max-w-[94vw] max-h-[92vh] w-full h-full flex flex-col shadow-2xl"
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-slate-900/90 backdrop-blur-md">
          <div className="flex items-center gap-2.5 min-w-0">
            <h3 className="text-sm sm:text-base font-bold text-white tracking-wide truncate">Gambar Afirmasi Margono Wibowo</h3>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button onClick={onOpenManage} className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors cursor-pointer">
              Kelola / Ganti Gambar
            </button>
            <button onClick={onClose} className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer" title="Tutup">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div className="flex-1 overflow-auto p-4 flex items-center justify-center bg-black/40">
          {!imgLoadFailed ? (
            <img
              src={imageSrc}
              alt="Afirmasi Fullscreen"
              onError={() => setImgLoadFailed(true)}
              className="max-h-full max-w-full object-contain rounded-2xl shadow-2xl"
            />
          ) : (
            <div className="text-center space-y-3 p-6 rounded-2xl bg-slate-800/80 border border-white/10 max-w-sm">
              <p className="text-sm font-bold text-white">Gambar tidak dapat ditampilkan</p>
              <p className="text-xs text-slate-300">
                File gambar di cache browser mungkin rusak atau belum tersimpan. Silakan unggah ulang gambar afirmasi Anda.
              </p>
              <button
                type="button"
                onClick={onOpenManage}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
              >
                Pilih Gambar Baru
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// 9. Reward Gift Modal ("MAHKOTA JUARA HARIAN PAK MARGONO")
export const RewardModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onFireFanfare: () => void;
}> = ({ isOpen, onClose, onFireFanfare }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-pop-check">
      <div className="relative overflow-hidden bg-gradient-to-b from-amber-50 via-white to-amber-100/90 dark:from-slate-900 dark:via-slate-900 dark:to-amber-950/70 rounded-3xl p-6 sm:p-9 max-w-lg w-full shadow-2xl border-2 border-amber-400 dark:border-amber-400/90 text-center space-y-6 animate-golden-beacon">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-[radial-gradient(circle,_rgba(251,191,36,0.35)_0%,_rgba(245,158,11,0.15)_45%,_transparent_70%)] rounded-full blur-2xl pointer-events-none animate-sunburst" />
        <div className="relative z-10 mx-auto w-36 h-36 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-yellow-400 via-amber-300 to-orange-500 opacity-40 blur-2xl animate-pulse" />
          <div className="relative w-32 h-32 rounded-3xl bg-gradient-to-tr from-amber-400 via-yellow-300 to-orange-500 flex items-center justify-center shadow-2xl ring-4 ring-amber-200 dark:ring-amber-300 animate-trophy-bounce">
            <Trophy className="w-16 h-16 text-slate-950 drop-shadow-xl" />
          </div>
          <span className="absolute -top-3 -right-3 text-3xl animate-bounce">✨</span>
          <span className="absolute -top-1 -left-3 text-2xl animate-pulse">⭐</span>
          <span className="absolute -bottom-2 -left-2 text-3xl animate-bounce">🌟</span>
          <span className="absolute -bottom-2 -right-2 text-2xl animate-pulse">👑</span>
        </div>

        <div className="relative z-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500 via-yellow-500 to-orange-500 text-slate-950 text-xs font-black uppercase tracking-widest shadow-lg border border-yellow-200">
            <span>👑</span> MAHKOTA JUARA HARIAN MARGONO WIBOWO <span>👑</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
            LUAR BIASA! SEMUA TARGET HARI INI TUNTAS 100%!
          </h3>

          <div className="p-4 rounded-2xl bg-white/90 dark:bg-slate-800/90 border border-amber-300 dark:border-amber-600/70 shadow-md">
            <p className="text-xs sm:text-sm font-bold text-slate-800 dark:text-amber-100 italic font-body leading-relaxed">
              "Setiap langkah kecil yang konsisten hari ini membuka pintu ketenangan dan rezeki besar esok hari."
            </p>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-300 font-body">
            Dedikasi & konsistensi Anda hari ini adalah mahakarya sejati seorang pemenang.
          </p>
        </div>

        <div className="relative z-10 flex flex-col sm:flex-row gap-3 pt-2">
          <button
            onClick={onFireFanfare}
            className="flex-1 py-3.5 px-4 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-500 hover:to-yellow-500 text-slate-950 font-black text-xs sm:text-sm shadow-xl active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer border border-yellow-200"
          >
            <span>🎆</span> Ledakkan Kembang Api & Fanfare Lagi!
          </button>
          <button
            onClick={onClose}
            className="py-3.5 px-6 rounded-2xl bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-slate-900 font-bold text-xs sm:text-sm shadow-md transition-all active:scale-95 cursor-pointer"
          >
            Terima Hadiah
          </button>
        </div>
      </div>
    </div>
  );
};

// 10. Custom Affirmation Modal
export const CustomAffirmationModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onSave: (text: string) => void;
}> = ({ isOpen, onClose, onSave }) => {
  const [text, setText] = useState('');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-pop-check">
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-500" /> Tambah Afirmasi Positif Baru
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 rounded-lg cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="space-y-3 text-xs">
          <label className="block font-bold text-slate-700 dark:text-slate-300">Kalimat Afirmasi:</label>
          <textarea
            rows={3}
            value={text}
            onChange={e => setText(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-sky-500 focus:outline-none"
            placeholder="Tuliskan kalimat inspiratif Anda..."
          />
        </div>
        <div className="flex items-center justify-end gap-2 pt-2">
          <button onClick={onClose} className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold text-xs hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
            Batal
          </button>
          <button
            onClick={() => {
              if (text.trim()) {
                onSave(text.trim());
                setText('');
              }
            }}
            className="px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md shadow-sky-500/20 active:scale-95 cursor-pointer"
          >
            Simpan Afirmasi
          </button>
        </div>
      </div>
    </div>
  );
};

// 11. Backup / Restore Modal (Cadangan Berkas Excel & JSON)
export const BackupModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onExportExcel: () => void;
  onExportJson?: () => void;
  onImport: (file: File) => void;
}> = ({
  isOpen,
  onClose,
  onExportExcel,
  onExportJson,
  onImport
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/75 backdrop-blur-md animate-pop-check">
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-7 max-w-lg w-full shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
        {/* Header Modal */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold text-xl">
              📊
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white leading-tight">
                Cadangkan & Unduh Data
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Arsip berkas Excel (.xlsx) & JSON untuk perangkat Anda
              </p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 rounded-lg cursor-pointer transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 text-xs font-body text-slate-600 dark:text-slate-300">
          {/* Status Google Sheet */}
          <div className="p-3 bg-emerald-50/90 dark:bg-emerald-950/40 rounded-2xl border border-emerald-200 dark:border-emerald-800/60 space-y-1">
            <div className="flex items-center gap-1.5 text-emerald-800 dark:text-emerald-300 font-bold">
              <span>🟢</span>
              <span>Sinkronisasi Otomatis Google Sheet Aktif</span>
            </div>
            <p className="text-[11px] text-emerald-700 dark:text-emerald-400 leading-relaxed">
              Seluruh catatan, tugas harian, tugas terjadwal, dan kebiasaan (habit) sudah tersimpan otomatis ke cloud Google Sheet Pak Margono.
            </p>
          </div>

          {/* Unduh Berkas Excel (.xlsx) */}
          <div className="p-4 bg-gradient-to-br from-emerald-50 to-teal-50/60 dark:from-emerald-950/40 dark:to-slate-800 rounded-2xl border-2 border-emerald-300 dark:border-emerald-700 space-y-2.5 shadow-xs">
            <div className="flex items-center gap-2">
              <FileSpreadsheet className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <div>
                <p className="font-bold text-slate-800 dark:text-slate-100 text-xs">
                  Unduh / Cadangkan Berupa Excel (.xlsx)
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Rapi dan terstruktur dalam lembar kerja: Tugas Terjadwal, Harian, Habit, Time Tracker, dan Jurnal Refleksi.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onExportExcel}
              className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white font-bold text-xs transition-all cursor-pointer flex items-center justify-center gap-2 shadow-md shadow-emerald-600/25"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Unduh Berkas Excel (.xlsx) Sekarang</span>
            </button>
          </div>

          {/* Cadangan JSON & Pemulihan Berkas */}
          <div className="p-3.5 bg-slate-50 dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <FileCode className="w-4 h-4 text-sky-500" />
                <span className="font-bold text-slate-800 dark:text-slate-200 text-xs">
                  Opsi Cadangan JSON & Pulihkan Data:
                </span>
              </div>
              {onExportJson && (
                <button
                  type="button"
                  onClick={onExportJson}
                  className="text-[11px] font-bold text-sky-600 hover:text-sky-700 dark:text-sky-400 underline cursor-pointer"
                >
                  Unduh JSON
                </button>
              )}
            </div>

            <div className="pt-2 border-t border-slate-200 dark:border-slate-700 space-y-2">
              <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                Pulihkan Data dari Berkas (.xlsx atau .json):
              </label>
              <input
                type="file"
                accept=".xlsx, .xls, .json"
                onChange={e => setSelectedFile(e.target.files?.[0] || null)}
                className="block w-full text-[10px] text-slate-500 dark:text-slate-400 file:mr-2 file:py-1 file:px-2.5 file:rounded-lg file:border-0 file:text-[10px] file:font-semibold file:bg-sky-100 dark:file:bg-sky-950 file:text-sky-700 dark:file:text-sky-300 cursor-pointer"
              />
              {selectedFile && (
                <button
                  type="button"
                  onClick={() => onImport(selectedFile)}
                  className="w-full py-2 rounded-xl bg-sky-600 hover:bg-sky-700 active:scale-[0.98] text-white font-bold text-xs transition-all cursor-pointer shadow-xs flex items-center justify-center gap-1.5"
                >
                  <Check className="w-4 h-4" />
                  <span>Terapkan & Pulihkan Data ({selectedFile.name})</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 12. Confirm Delete Modal (Mencegah Hapus Tanpa Sengaja)
export interface ConfirmDeleteModalProps {
  isOpen: boolean;
  title?: string;
  message?: string;
  itemName?: string;
  confirmButtonText?: string;
  onConfirm: () => void;
  onClose: () => void;
}

export const ConfirmDeleteModal: React.FC<ConfirmDeleteModalProps> = ({
  isOpen,
  title = "Konfirmasi Hapus",
  message = "Apakah Anda yakin ingin menghapus data ini?",
  itemName,
  confirmButtonText = "Ya, Hapus Sekarang",
  onConfirm,
  onClose
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-pop-check">
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-7 max-w-sm w-full shadow-2xl border border-rose-200 dark:border-rose-900/60 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-rose-100 dark:bg-rose-950/80 text-rose-600 dark:text-rose-400 flex items-center justify-center text-2xl shrink-0 shadow-xs border border-rose-200 dark:border-rose-800">
            <AlertTriangle className="w-6 h-6 stroke-[2.5]" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white leading-tight">
              {title}
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-body mt-0.5">
              Tindakan ini tidak dapat dibatalkan
            </p>
          </div>
        </div>

        <div className="space-y-2 text-xs font-body text-slate-600 dark:text-slate-300">
          <p className="leading-relaxed">{message}</p>
          {itemName && (
            <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 font-bold text-slate-800 dark:text-slate-200 truncate">
              "{itemName}"
            </div>
          )}
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2.5 px-4 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold text-xs hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer text-center"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="flex-1 py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 active:scale-95 text-white font-extrabold text-xs shadow-md shadow-rose-500/20 transition-all cursor-pointer text-center"
          >
            {confirmButtonText}
          </button>
        </div>
      </div>
    </div>
  );
};
