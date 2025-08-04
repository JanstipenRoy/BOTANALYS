// File: lib/request-manager.ts (dengan timeout yang diperpanjang)

type Resolver = (value: string) => void;
type Rejecter = (reason?: Error) => void;

interface PendingRequest {
  resolve: Resolver;
  reject: Rejecter;
  timer: NodeJS.Timeout;
}

const pendingRequests = new Map<string, PendingRequest>();
// ======================================================
// PERUBAHAN UTAMA ADA DI SINI
// ======================================================
const REQUEST_TIMEOUT = 180000; // 180 detik (3 menit)

export const requestManager = {
  create: (requestId: string): Promise<string> => {
    console.log('[requestManager] Membuat requestId:', requestId);
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        pendingRequests.delete(requestId);
        console.warn(`[requestManager] RequestId timeout: ${requestId}`);
        reject(new Error(`Request ${requestId} timed out after ${REQUEST_TIMEOUT / 1000}s`));
      }, REQUEST_TIMEOUT);

      pendingRequests.set(requestId, { resolve, reject, timer });
    });
  },
  resolve: (requestId: string, data: string): boolean => {
    console.log('[requestManager] Menerima jawaban untuk requestId:', requestId);
    const request = pendingRequests.get(requestId);
    if (request) {
      clearTimeout(request.timer); // Batalkan timer timeout
      request.resolve(data);
      pendingRequests.delete(requestId);
      return true;
    }
    return false;
  },
};