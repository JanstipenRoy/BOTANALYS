// File: app/api/receive_answer/route.ts

import { NextResponse } from 'next/server';
import { requestManager } from '@/lib/requestManager';

export async function POST(request: Request) {
  try {
    // 1. Dapatkan body sebagai teks mentah terlebih dahulu untuk debugging
    const rawBody = await request.text();
    console.log("Menerima body mentah dari Jarwo:", rawBody);

    // 2. Coba parse teks mentah tersebut sebagai JSON
    let body;
    try {
        body = JSON.parse(rawBody);
    } catch (e) {
        console.error("Gagal mem-parse body sebagai JSON:", e);
        return NextResponse.json({ error: "Body bukan JSON yang valid" }, { status: 400 });
    }

    // 3. Ekstrak data dari struktur payload Jarwo
    const requestId = body.requestId;
    const responseText = body.answer;

    console.log("Mencoba mengekstrak requestId:", requestId);
    console.log("Mencoba mengekstrak responseText:", responseText);

    // 4. Lakukan validasi
    if (!requestId || responseText == null) {
      console.error('Payload tidak valid atau tidak lengkap. requestId atau answer hilang.', body);
      return NextResponse.json({ error: 'Payload tidak valid dari webhook' }, { status: 400 });
    }
    
    // 5. Simpan jawaban jika semuanya berhasil
    requestManager.resolve(requestId, responseText);
    console.log(`Jawaban untuk ${requestId} berhasil disimpan.`);

    return NextResponse.json({ message: 'Jawaban diterima dengan sukses' });

  } catch (error: any) {
    console.error('Error kritis di receive_answer API:', error.message);
    return NextResponse.json({ error: 'Gagal memproses jawaban webhook.' }, { status: 500 });
  }
}