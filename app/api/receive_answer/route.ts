// File: app/api/receive-answer/route.ts

import { NextResponse, type NextRequest } from 'next/server';
import { requestManager } from '@/lib/request-manager';

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();

    // Kita harapkan Jarwo mengirimkan kembali requestId dan jawaban AI
    const { requestId, answer } = data;

    if (!requestId || !answer) {
      return NextResponse.json({ error: 'requestId atau answer tidak ada' }, { status: 400 });
    }

    // Gunakan requestManager untuk 'membangunkan' Promise yang sedang menunggu
    const resolved = requestManager.resolve(requestId, answer);

    if (resolved) {
      console.log(`✅ Jawaban untuk requestId ${requestId} berhasil dikirim.`);
      return NextResponse.json({ message: 'Jawaban berhasil diteruskan' }, { status: 200 });
    } else {
      console.warn(`⚠️ Diterima jawaban untuk requestId ${requestId}, tapi tidak ada yang menunggu.`);
      return NextResponse.json({ error: 'Request sudah tidak valid atau timeout' }, { status: 404 });
    }
  } catch (error) {
    console.error('Error di /api/receive-answer:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}