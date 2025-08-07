// File: hooks/useChat.ts

import { useState } from 'react';
import { Message } from '@/lib/types';

const POLLING_INTERVAL = 2000; // Cek setiap 2 detik
const POLLING_TIMEOUT = 30000; // Berhenti mencoba setelah 30 detik

export const useChat = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const pollForAnswer = (requestId: string, aiMessageId: string) => {
    const startTime = Date.now();

    const intervalId = setInterval(async () => {
      // Cek timeout
      if (Date.now() - startTime > POLLING_TIMEOUT) {
        clearInterval(intervalId);
        setError('Waktu tunggu habis, AI tidak merespons.');
        setIsLoading(false);
        // Hapus pesan "..." dari AI
        setMessages(prev => prev.filter(msg => msg.id !== aiMessageId));
        return;
      }

      // Lakukan polling ke server
      const response = await fetch(`/api/get_answer?id=${requestId}`);
      const data = await response.json();

      if (data.status === 'completed') {
        clearInterval(intervalId);
        
        // Update pesan AI dengan jawaban yang sebenarnya
        setMessages(prev => prev.map(msg => 
          msg.id === aiMessageId ? { ...msg, text: data.data } : msg
        ));
        
        setIsLoading(false);
      }
      // Jika status masih 'pending', tidak melakukan apa-apa, interval akan berjalan lagi
    }, POLLING_INTERVAL);
  };

  const sendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage: Message = { id: `user-${Date.now()}`, text, role: 'user' };
    const thinkingMessage: Message = { id: `ai-${Date.now()}`, text: '...', role: 'ai' };
    
    setMessages(prev => [...prev, userMessage, thinkingMessage]);
    setIsLoading(true);
    setError(null);

    try {
      // 1. Kirim pertanyaan dan dapatkan requestId
      const response = await fetch('/api/send_question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
      });

      if (!response.ok) throw new Error('Gagal mengirim pertanyaan.');
      
      const { requestId } = await response.json();

      // 2. Mulai polling untuk jawaban
      pollForAnswer(requestId, thinkingMessage.id);

    } catch (e: any) {
      setError(e.message);
      setIsLoading(false);
      setMessages(prev => prev.filter(msg => msg.id !== thinkingMessage.id));
    }
  };

  const clearChat = () => {
    setMessages([]);
    setError(null);
    setIsLoading(false);
  };

  return { messages, isLoading, error, sendMessage, clearChat };
};