// File: hooks/useChat.ts (Versi Final dengan SSE dan localStorage Aman)

import { useState, useRef, useEffect } from 'react';
import { Message } from '@/lib/types';

export const useChat = () => {
  // 1. Inisialisasi state dari localStorage dengan cara yang aman
  const [messages, setMessages] = useState<Message[]>(() => {
    // Fungsi ini hanya dijalankan sekali saat komponen pertama kali dimuat
    try {
      // Coba untuk tidak menjalankan ini di sisi server (SSR)
      if (typeof window !== 'undefined') {
        const savedMessages = localStorage.getItem('chat_history');
        // Jika ada data yang tersimpan DAN data itu tidak kosong, parse.
        if (savedMessages) {
          return JSON.parse(savedMessages);
        }
      }
    } catch (error) {
      console.error("Gagal memuat riwayat chat dari localStorage:", error);
      // Jika terjadi error (misal JSON rusak), hapus data yang rusak.
      if (typeof window !== 'undefined') {
        localStorage.removeItem('chat_history');
      }
    }
    // Jika tidak ada data, terjadi error, atau berada di server, kembalikan array kosong.
    return [];
  });

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const eventSourceRef = useRef<EventSource | null>(null);

  // 2. Hook untuk menyimpan pesan ke localStorage setiap kali 'messages' berubah
  useEffect(() => {
    try {
      // Pastikan kode ini hanya berjalan di browser
      if (typeof window !== 'undefined') {
        localStorage.setItem('chat_history', JSON.stringify(messages));
      }
    } catch (error) {
      console.error("Gagal menyimpan riwayat chat ke localStorage:", error);
    }
  }, [messages]); // Jalankan efek ini setiap kali 'messages' berubah

  const sendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    if (eventSourceRef.current) {
      eventSourceRef.current.close();
    }

    const userMessage: Message = { id: `user-${Date.now()}`, text, role: 'user' };
    const thinkingMessage: Message = { id: `ai-${Date.now()}`, text: '...', role: 'ai' };
    
    setMessages((prev) => [...prev, userMessage, thinkingMessage]);
    setIsLoading(true);
    setError(null);

    const eventSource = new EventSource(`/api/chat?prompt=${encodeURIComponent(text)}`);
    eventSourceRef.current = eventSource;

    eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === thinkingMessage.id ? { ...msg, text: data.text } : msg
          )
        );
      } catch (e) {
         setError("Menerima data tidak valid dari server.");
         console.error("Gagal mem-parse data SSE:", event.data);
      }
    };

    eventSource.addEventListener('end', () => {
      console.log('Stream selesai.');
      eventSource.close();
      eventSourceRef.current = null;
      setIsLoading(false);
    });

    eventSource.onerror = (err) => {
      console.error('EventSource error:', err);
      setError('Gagal terhubung ke server untuk menerima jawaban.');
      eventSource.close();
      eventSourceRef.current = null;
      setIsLoading(false);
      setMessages(prev => prev.filter(msg => msg.id !== thinkingMessage.id));
    };
  };

  const clearChat = () => {
    if (eventSourceRef.current) {
      eventSourceRef.current.close();
    }
    setMessages([]);
    setError(null);
    setIsLoading(false);
  };

  return { messages, isLoading, error, sendMessage, clearChat };
};