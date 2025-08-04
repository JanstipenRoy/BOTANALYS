// File: components/chat/ChatWindow.tsx

'use client'; 

import { Message } from '@/lib/types';
import React, { useEffect, useRef } from 'react';
import { ChatMessage } from './ChatMessage';

const BotIconLarge = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 12a8 8 0 1 0 16 0a8 8 0 0 0 -16 0" /><path d="M12 3v.01" /><path d="M12 21v.01" /><path d="M3 12h.01" /><path d="M21 12h.01" /><path d="M8.5 8.5l.01 .01" /><path d="M15.5 8.5l.01 .01" /><path d="M10 14a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /></svg> );
const BotIconSmall = () => ( <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 12a8 8 0 1 0 16 0a8 8 0 0 0 -16 0" /><path d="M12 3v.01" /><path d="M12 21v.01" /><path d="M3 12h.01" /><path d="M21 12h.01" /><path d="M8.5 8.5l.01 .01" /><path d="M15.5 8.5l.01 .01" /><path d="M10 14a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /></svg> );

interface ChatWindowProps {
  messages: Message[];
  isLoading: boolean;
  onPromptClick: (prompt: string) => Promise<void>;
}

interface ExamplePromptCardProps {
  text: string;
  onClick: (text: string) => void;
}

const ExamplePromptCard = ({ text, onClick }: ExamplePromptCardProps) => (
  <div onClick={() => onClick(text)} className="bg-white/50 dark:bg-slate-800/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
    <p className="text-sm text-slate-600 dark:text-slate-300">{text}</p>
  </div>
);

export function ChatWindow({ messages, isLoading, onPromptClick }: ChatWindowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  if (messages.length === 0 && !isLoading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 animate-fade-in">
        <div className="text-slate-300 dark:text-slate-600">
          <BotIconLarge />
        </div>
        <h2 className="mt-6 text-3xl font-bold text-slate-700 dark:text-slate-200">
          Mulai Percakapan
        </h2>
        <p className="mt-2 text-slate-500 dark:text-slate-400">
          Tanyakan apa saja kepada ANALYZE BOT. Berikut beberapa ide:
        </p>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          <ExamplePromptCard text="Buatkan saya resep nasi goreng spesial" onClick={onPromptClick} />
          <ExamplePromptCard text="Jelaskan konsep relativitas dengan sederhana" onClick={onPromptClick} />
          <ExamplePromptCard text="Tulis sebuah puisi tentang hujan" onClick={onPromptClick} />
          <ExamplePromptCard text="Apa saja tips untuk belajar coding lebih cepat?" onClick={onPromptClick} />
        </div>
      </div>
    );
  }

  return (
    <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6">
      {messages.map((msg) => ( <ChatMessage key={msg.id} message={msg} /> ))}
      {isLoading && (
        <div className="flex items-end gap-3 animate-fade-in">
          <div className="flex-shrink-0 h-8 w-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center"><BotIconSmall /></div>
          <div className="max-w-md rounded-2xl px-4 py-3 bg-white text-gray-800 dark:bg-gray-800 rounded-bl-lg shadow">
            <div className="flex items-center justify-center gap-2">
              <span className="h-2 w-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
              <span className="h-2 w-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
              <span className="h-2 w-2 bg-gray-400 rounded-full animate-bounce"></span>
            </div>
          </div>
        </div>
      )}
       <div className="h-4" />
    </div>
  );
}