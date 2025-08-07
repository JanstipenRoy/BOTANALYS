// File: app/api/get_answer/route.ts

import { NextResponse } from 'next/server';
import { requestManager } from '@/lib/requestManager';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const requestId = searchParams.get('id');

  if (!requestId) {
    return NextResponse.json({ error: 'requestId dibutuhkan' }, { status: 400 });
  }

  const result = requestManager.getStatus(requestId);

  if (!result) {
    // Ini terjadi jika polling terlalu cepat sebelum requestManager.create sempat berjalan
    return NextResponse.json({ status: 'pending' });
  }

  if (result.status === 'completed') {
    // Jika sudah ada jawaban, kirimkan dan hapus dari memory
    requestManager.delete(requestId);
    return NextResponse.json(result);
  }

  // Jika masih pending, beri tahu frontend untuk mencoba lagi
  return NextResponse.json({ status: 'pending' });
}