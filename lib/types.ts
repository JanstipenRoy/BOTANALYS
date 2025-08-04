// File: lib/types.ts

// Mendefinisikan struktur objek untuk satu pesan dalam chat
export interface Message {
  id: string;        // ID unik untuk setiap pesan, berguna untuk key pada list React
  text: string;      // Isi teks dari pesan
  role: 'user' | 'ai'; // Peran pengirim, entah itu pengguna atau AI
}