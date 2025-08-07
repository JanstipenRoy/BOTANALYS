// File: lib/requestManager.ts

// Tipe data untuk status permintaan (tidak berubah)
type RequestStatus = {
  status: 'pending' | 'completed';
  data?: any;
};

// --- BAGIAN PERUBAHAN UTAMA ---

// 1. Deklarasikan tipe untuk properti kustom di objek `global` Node.js
//    Ini memberitahu TypeScript bahwa kita berencana menambahkan `requestMap` ke global.
declare global {
  var requestMap: Map<string, RequestStatus> | undefined;
}

// 2. Gunakan Map yang sudah ada di `global`, atau buat yang baru jika belum ada.
//    Ini adalah inti dari pola singleton. Kode ini memastikan bahwa
//    kita selalu menggunakan instance Map yang SAMA di seluruh aplikasi,
//    bahkan saat Next.js melakukan hot-reload pada modul ini.
const requestMap = global.requestMap || (global.requestMap = new Map<string, RequestStatus>());

// --- AKHIR BAGIAN PERUBAHAN ---


// Logika di dalam objek `requestManager` tidak perlu diubah,
// karena sekarang ia akan beroperasi pada `requestMap` yang persisten.
export const requestManager = {
  create: (requestId: string) => {
    console.log(`[requestManager] Membuat requestId: ${requestId}`);
    requestMap.set(requestId, { status: 'pending' });
    console.log(`[requestManager] Map setelah set:`, Array.from(requestMap.keys()));
  },
  
  resolve: (requestId: string, data: any) => {
    console.log(`[requestManager] Menerima jawaban untuk requestId: ${requestId}`);
    // Pengecekan .has() sekarang akan berfungsi dengan andal
    if (requestMap.has(requestId)) {
      requestMap.set(requestId, { status: 'completed', data });
      console.log(`[requestManager] Jawaban untuk ${requestId} berhasil disimpan.`);
    } else {
      console.warn(`⚠️ Diterima jawaban untuk requestId ${requestId}, tapi tidak ada yang menunggu.`);
    }
  },

  getStatus: (requestId: string): RequestStatus | undefined => {
    return requestMap.get(requestId);
  },

  delete: (requestId: string) => {
    if (requestMap.has(requestId)) {
      requestMap.delete(requestId);
      console.log(`[requestManager] RequestId ${requestId} telah dihapus.`);
    }
  },
};