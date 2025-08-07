// File: app/api/send_question/route.ts

import { NextResponse } from 'next/server';
import { requestManager } from '@/lib/requestManager';
import { randomUUID } from 'crypto'; // Menggunakan crypto bawaan Node.js

export async function POST(request: Request) {
  try {
    const { message } = await request.json();
    if (!message) {
      return NextResponse.json({ error: 'Pesan tidak boleh kosong' }, { status: 400 });
    }

    const JARWO_WEBHOOK_URL = 'https://jarwo-flow.golkan.dev/api/v1/webhooks/lTzorJ7fKqHjXBHziAj9Z';
    
    // 1. Buat ID unik untuk permintaan ini
    const requestId = randomUUID();
    
    // 2. Catat ID ini di manajer kita sebagai "pending". 
    //    Operasi ini sinkron dan akan selesai sebelum baris berikutnya.
    requestManager.create(requestId);

    // 3. Kirim permintaan ke Jarwo tanpa menunggu (`await`).
    //    Ini disebut "fire and forget". Kita hanya memicu request-nya
    //    dan tidak peduli kapan selesainya, karena jawabannya akan datang via webhook.
    fetch(JARWO_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: message,
        requestId: requestId, // PENTING: Kirim ID ini ke Jarwo
      }),
    }).catch(err => {
      // Menambahkan .catch untuk menangani error jika request itu sendiri gagal dikirim
      // (misalnya karena masalah jaringan), tanpa menghentikan respons ke frontend.
      console.error("Gagal saat mencoba mengirim request ke Jarwo Flow:", err);
    });
    
    console.log(`🚀 Permintaan ke Jarwo dikirim dengan requestId: ${requestId}`);

    // 4. Langsung kembalikan requestId ke frontend agar polling bisa segera dimulai.
    return NextResponse.json({ requestId });

  } catch (error: any)
  {
    console.error('Error di send_question API:', error.message);
    return NextResponse.json({ error: 'Gagal mengirim pertanyaan ke AI.' }, { status: 500 });
  }
}