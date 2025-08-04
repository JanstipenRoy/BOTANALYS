// File: components/chat/ChatInputForm.tsx

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

const SendIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" /></svg> );

interface ChatInputFormProps {
  onSubmit: (text: string) => Promise<void>;
  isLoading: boolean;
}

export function ChatInputForm({ onSubmit, isLoading }: ChatInputFormProps) {
  const [inputText, setInputText] = useState('');

  // Fungsi ini akan dipanggil saat form disubmit (baik klik tombol atau tekan Enter)
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // Mencegah halaman refresh
    if (!inputText.trim() || isLoading) return; // Guard clause
    onSubmit(inputText);
    setInputText(''); // Reset input
  };

  return (
    <div className="p-4 bg-gray-100/80 dark:bg-slate-950/50 backdrop-blur-sm border-t border-slate-300/10">
      {/* Pastikan onSubmit terhubung ke fungsi handleSubmit */}
      <form onSubmit={handleSubmit} className="flex items-center gap-2 p-1 rounded-full bg-white dark:bg-slate-800 shadow-lg border border-gray-200 dark:border-slate-700">
        <Input 
          type="text" 
          value={inputText} 
          onChange={(e) => setInputText(e.target.value)} 
          placeholder="Ketik pesan Anda di sini..." 
          disabled={isLoading} 
          className="flex-1 bg-transparent border-none focus-visible:ring-0 focus-visible:ring-offset-0 text-base text-gray-900 dark:text-gray-100" 
          autoComplete="off" 
        />
        <Button 
          type="submit" 
          // Pastikan kondisi disabled ini benar
          disabled={isLoading || !inputText.trim()} 
          size="icon" 
          className="rounded-full w-10 h-10 flex-shrink-0 transition-all duration-200 ease-in-out transform hover:scale-110 active:scale-95"
        >
          {isLoading ? ( <div className="h-5 w-5 animate-spin rounded-full border-b-2 border-white"></div> ) : ( <SendIcon /> )}
          <span className="sr-only">Kirim</span>
        </Button>
      </form>
    </div>
  );
}