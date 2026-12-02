// Penyimpanan & Cache Gambar Pribadi di Browser (IndexedDB + Cache API + LocalStorage Marker)
// Memastikan gambar berukuran besar tersimpan permanen di browser tanpa memenuhi kuota LocalStorage atau batas karakter Google Sheet.

const DB_NAME = 'myjourney_margono_media_db';
const DB_VERSION = 1;
const STORE_NAME = 'assets';
const IMAGE_KEY = 'affirmation_image';
const CACHE_NAME = 'myjourney-image-cache-v1';
const CACHE_URL = '/__myjourney_affirmation_image_cache__';
const STATUS_KEY = 'myjourney_affirmation_image_status'; // 'custom' | 'removed' | ''

export const BROWSER_IMAGE_MARKER = '__BROWSER_CACHE__';

function openMediaDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB tidak didukung di browser ini.'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Gagal membuka IndexedDB.'));
  });
}

async function writeToIndexedDB(key: string, value: string): Promise<void> {
  const db = await openMediaDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const req = store.put(value, key);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error || new Error('Gagal menulis ke IndexedDB.'));
    tx.oncomplete = () => db.close();
    tx.onerror = () => db.close();
  });
}

async function readFromIndexedDB(key: string): Promise<string | null> {
  const db = await openMediaDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const store = tx.objectStore(STORE_NAME);
    const req = store.get(key);
    req.onsuccess = () => resolve(typeof req.result === 'string' ? req.result : null);
    req.onerror = () => reject(req.error || new Error('Gagal membaca IndexedDB.'));
    tx.oncomplete = () => db.close();
    tx.onerror = () => db.close();
  });
}

async function deleteFromIndexedDB(key: string): Promise<void> {
  const db = await openMediaDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const req = store.delete(key);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error || new Error('Gagal menghapus dari IndexedDB.'));
    tx.oncomplete = () => db.close();
    tx.onerror = () => db.close();
  });
}

async function writeToCacheAPI(dataUrl: string): Promise<void> {
  if (typeof caches === 'undefined') return;
  try {
    const cache = await caches.open(CACHE_NAME);
    const response = new Response(dataUrl, {
      headers: {
        'Content-Type': 'text/plain;charset=UTF-8',
        'X-Cached-At': new Date().toISOString()
      }
    });
    await cache.put(CACHE_URL, response);
  } catch {
    // Abaikan jika Cache API dibatasi (misal mode incognito tertentu)
  }
}

async function readFromCacheAPI(): Promise<string | null> {
  if (typeof caches === 'undefined') return null;
  try {
    const cache = await caches.open(CACHE_NAME);
    const response = await cache.match(CACHE_URL);
    if (!response) return null;
    const text = await response.text();
    return text || null;
  } catch {
    return null;
  }
}

async function deleteFromCacheAPI(): Promise<void> {
  if (typeof caches === 'undefined') return;
  try {
    const cache = await caches.open(CACHE_NAME);
    await cache.delete(CACHE_URL);
  } catch {
    // Abaikan
  }
}

export function getImageStatusFlag(): 'custom' | 'removed' | '' {
  try {
    const v = localStorage.getItem(STATUS_KEY);
    if (v === 'custom' || v === 'removed') return v;
  } catch {
    // ignore
  }
  return '';
}

export async function saveAffirmationImageToBrowserStorage(imageData: string): Promise<void> {
  if (!imageData) return;

  // 1. Simpan ke IndexedDB (kapasitas ratusan MB)
  let savedToIDB = false;
  try {
    await writeToIndexedDB(IMAGE_KEY, imageData);
    savedToIDB = true;
  } catch {
    savedToIDB = false;
  }

  // 2. Simpan juga ke Browser Cache API sebagai cadangan cache browser
  await writeToCacheAPI(imageData);

  // 3. Tandai status & fallback kecil di localStorage bila IndexedDB tidak tersedia
  try {
    localStorage.setItem(STATUS_KEY, 'custom');
    if (!savedToIDB && imageData.length < 1_500_000) {
      localStorage.setItem('myjourney_affirmation_image_fallback', imageData);
    } else {
      localStorage.removeItem('myjourney_affirmation_image_fallback');
    }
  } catch {
    // Abaikan quota localStorage karena sudah tersimpan di IndexedDB/Cache API
  }
}

export async function loadAffirmationImageFromBrowserStorage(): Promise<{
  status: 'custom' | 'removed' | 'default';
  data: string | null;
}> {
  const statusFlag = getImageStatusFlag();

  // Cek IndexedDB terlebih dahulu
  try {
    const fromIDB = await readFromIndexedDB(IMAGE_KEY);
    if (fromIDB) {
      return { status: 'custom', data: fromIDB };
    }
  } catch {
    // Lanjut ke Cache API
  }

  // Cek Browser Cache API
  const fromCache = await readFromCacheAPI();
  if (fromCache) {
    // Pulihkan kembali ke IndexedDB jika tersedia
    try {
      await writeToIndexedDB(IMAGE_KEY, fromCache);
    } catch {
      // ignore
    }
    return { status: 'custom', data: fromCache };
  }

  // Cek fallback localStorage
  try {
    const fallback = localStorage.getItem('myjourney_affirmation_image_fallback');
    if (fallback) {
      return { status: 'custom', data: fallback };
    }
  } catch {
    // ignore
  }

  if (statusFlag === 'removed') {
    return { status: 'removed', data: null };
  }

  return { status: 'default', data: null };
}

export async function removeAffirmationImageFromBrowserStorage(): Promise<void> {
  try {
    await deleteFromIndexedDB(IMAGE_KEY);
  } catch {
    // ignore
  }
  await deleteFromCacheAPI();
  try {
    localStorage.removeItem('myjourney_affirmation_image_fallback');
    localStorage.setItem(STATUS_KEY, 'removed');
  } catch {
    // ignore
  }
}

// Konversi & optimasi file gambar ke DataURL siap tampil & simpan di browser storage/cache
export function processImageFileToDataUrl(file: File): Promise<{ dataUrl: string; sizeKB: number }> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/') && !/\.(jpg|jpeg|png|webp|gif|bmp|svg)$/i.test(file.name)) {
      reject(new Error('File yang dipilih bukan format gambar yang didukung.'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file gambar dari perangkat.'));
    reader.onload = ev => {
      const rawUrl = ev.target?.result as string;
      if (!rawUrl) {
        reject(new Error('Isi file gambar kosong.'));
        return;
      }

      // Untuk GIF animasi atau SVG, simpan langsung agar animasi/vektor tidak rusak
      if (file.type === 'image/gif' || file.type === 'image/svg+xml') {
        const sizeKB = Math.max(1, Math.round((rawUrl.length * 0.75) / 1024));
        resolve({ dataUrl: rawUrl, sizeKB });
        return;
      }

      const img = new Image();
      img.onload = () => {
        try {
          const maxDim = 1600;
          let width = img.naturalWidth || img.width;
          let height = img.naturalHeight || img.height;

          if (width > maxDim || height > maxDim) {
            if (width > height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }

          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, width);
          canvas.height = Math.max(1, height);
          const ctx = canvas.getContext('2d');

          if (ctx) {
            // Beri latar belakang putih lembut agar PNG transparan tidak menjadi hitam
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            const compressed = canvas.toDataURL('image/jpeg', 0.86);
            const sizeKB = Math.max(1, Math.round((compressed.length * 0.75) / 1024));
            resolve({ dataUrl: compressed, sizeKB });
          } else {
            const sizeKB = Math.max(1, Math.round((rawUrl.length * 0.75) / 1024));
            resolve({ dataUrl: rawUrl, sizeKB });
          }
        } catch {
          const sizeKB = Math.max(1, Math.round((rawUrl.length * 0.75) / 1024));
          resolve({ dataUrl: rawUrl, sizeKB });
        }
      };
      img.onerror = () => {
        // Fallback jika canvas/Image gagal decode, tetap kembalikan raw Data URL
        const sizeKB = Math.max(1, Math.round((rawUrl.length * 0.75) / 1024));
        resolve({ dataUrl: rawUrl, sizeKB });
      };
      img.src = rawUrl;
    };

    reader.readAsDataURL(file);
  });
}
