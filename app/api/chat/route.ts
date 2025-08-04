// File: app/api/chat/route.ts (Versi Final yang Sudah Diperbaiki)

import { requestManager } from '@/lib/request-manager';
import { randomUUID } from 'crypto';
import { type NextRequest } from 'next/server';

// Konfigurasi ini penting untuk environment Next.js/Vercel
export const dynamic = 'force-dynamic';

// ======================================================
// PERUBAHAN UTAMA: Diubah dari POST menjadi GET
// ======================================================
export async function GET(request: NextRequest) {
  // Ambil prompt dari parameter URL, bukan dari body JSON
  const { searchParams } = new URL(request.url);
  const message = searchParams.get('prompt');

  // Validasi sederhana
  if (!message) {
    return new Response('Parameter "prompt" tidak ditemukan di URL', { status: 400 });
  }

  // 1. Buat ID unik untuk permintaan ini
  const requestId = randomUUID();

  try {
    // 2. Kirim request ke Jarwo SECARA ASINKRON (fire-and-forget)
    // Pastikan URL webhook Anda sudah benar di file .env.local
    if (!process.env.JARWO_WEBHOOK_URL) {
      throw new Error("JARWO_WEBHOOK_URL belum diatur di .env.local");
    }

    fetch(process.env.JARWO_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      // PENTING: Kirim requestId agar Jarwo bisa mengembalikannya nanti
      body: JSON.stringify({
        message: message, // Pertanyaan pengguna dari parameter URL
        requestId: requestId, // ID unik kita
      }),
    });
    console.log(`🚀 Permintaan ke Jarwo dikirim dengan requestId: ${requestId}`);

  } catch (e) {
    const err = e as Error;
    console.error("Gagal mengirim request ke Jarwo:", err.message);
    // Jika gagal mengirim ke Jarwo, kita juga harus memberitahu browser
    // agar tidak menunggu selamanya.
    return new Response(err.message, { status: 500 });
  }
  
  // 3. Buat stream untuk dikirim kembali ke browser
  const stream = new ReadableStream({
    async start(controller) {
      try {
        // 4. Buat dan tunggu Promise diselesaikan oleh /api/receive-answer
        const aiResponse = await requestManager.create(requestId);

        // 5. Setelah Promise selesai, kirim data ke browser melalui stream
        controller.enqueue(`data: ${JSON.stringify({ text: aiResponse })}\n\n`);
        
        // 6. Kirim sinyal 'end' untuk memberitahu browser bahwa sudah selesai
        controller.enqueue(`event: end\n\n`);
      } catch (error) {
        console.error("Error saat menunggu jawaban dari requestManager:", error);
        controller.enqueue(`event: error\ndata: ${JSON.stringify({ message: "Gagal mendapatkan jawaban dari AI." })}\n\n`);
      } finally {
        // 7. Selalu tutup koneksi
        controller.close();
      }
    },
  });

  // 8. Kembalikan stream ke browser
  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    },
  });
}