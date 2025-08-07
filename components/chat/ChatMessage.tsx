// File: components/chat/ChatMessage.tsx

import { Message } from '@/lib/types';
import { cn } from '@/lib/utils';
import React from 'react';

// 1. Impor komponen ReactMarkdown dan pluginnya
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

// Ikon untuk User (tidak ada perubahan)
const UserIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

// Ikon untuk AI (Bot) (tidak ada perubahan)
const BotIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 12a8 8 0 1 0 16 0a8 8 0 0 0 -16 0" /><path d="M12 3v.01" /><path d="M12 21v.01" /><path d="M3 12h.01" /><path d="M21 12h.01" /><path d="M8.5 8.5l.01 .01" /><path d="M15.5 8.5l.01 .01" /><path d="M10 14a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
    </svg>
);

interface ChatMessageProps {
  message: Message;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user';

  return (
    <div className={cn('flex items-end gap-3 animate-fade-in', { 'justify-end': isUser })}>
      
      {!isUser && (
        <div className="flex-shrink-0 h-8 w-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
          <BotIcon />
        </div>
      )}

      {/* 2. Tambahkan class 'prose' untuk styling otomatis Markdown */}
      <div
        className={cn(
          'max-w-md lg:max-w-2xl rounded-2xl px-4 py-3 text-base shadow prose prose-sm dark:prose-invert prose-p:my-0 prose-headings:my-2 prose-ul:my-2 prose-li:my-0',
          isUser
            ? 'bg-blue-600 text-white rounded-br-lg prose-invert' // `prose-invert` penting untuk teks putih di latar biru
            : 'bg-white text-gray-800 dark:bg-gray-800 dark:text-gray-200 rounded-bl-lg'
        )}
      >
        {/* 3. Gunakan <ReactMarkdown> untuk pesan AI, dan <p> biasa untuk pesan user */}
        {isUser ? (
          <p className="whitespace-pre-wrap">{message.text}</p>
        ) : (
          // === PERUBAHAN DI SINI ===
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {typeof message.text === 'string' ? message.text : JSON.stringify(message.text, null, 2)}
          </ReactMarkdown>
          // === AKHIR PERUBAHAN ===
        )}
      </div>

      {isUser && (
        <div className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-white">
          <UserIcon />
        </div>
      )}
    </div>
  );
}