// File: app/page.tsx

'use client'; 

// 1. Mengimpor hook kustom kita kembali
import { useChat } from '@/hooks/useChat'; 

// Impor komponen lain tetap sama
import { ChatWindow } from '@/components/chat/ChatWindow';
import { ChatInputForm } from '@/components/chat/ChatInputForm';

export default function ChatPage() {
  // 2. Menggunakan hook kustom kita yang lebih sederhana
  const { messages, isLoading, error, sendMessage, clearChat } = useChat();

  return (
    // Latar belakang diatur agar pola dari globals.css terlihat
    <main className="flex flex-col h-screen">
      
      <div className="flex-1 flex flex-col max-w-3xl mx-auto w-full">

        <header className="p-4 flex items-center justify-between border-b border-slate-300/20">
          <div className="flex items-center gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-slate-200" viewBox="http://www.w3.org/2000/svg" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                <path d="M4 12a8 8 0 1 0 16 0a8 8 0 0 0 -16 0" />
                <path d="M12 3v.01" /><path d="M12 21v.01" /><path d="M3 12h.01" /><path d="M21 12h.01" /><path d="M8.5 8.5l.01 .01" /><path d="M15.5 8.5l.01 .01" /><path d="M10 14a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
            </svg>
            <span className="text-xl font-bold text-slate-200">ANALYZE BOT</span>
          </div>
          <div>
            <button 
              onClick={clearChat}
              className="flex items-center gap-2 text-sm px-3 py-2 rounded-md text-slate-300 bg-slate-500/10 hover:bg-slate-500/20 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 5l0 14" /><path d="M5 12l14 0" /></svg>
              Chat Baru
            </button>
          </div>
        </header>

        {/* 3. Prop onPromptClick sekarang menerima `sendMessage` langsung */}
        <ChatWindow 
          messages={messages} 
          isLoading={isLoading} 
          onPromptClick={sendMessage} 
        />
        
        {/* 4. Menampilkan error kembali secara manual */}
        {error && (
          <div className="p-4 text-center">
            <p className="text-sm text-red-500">{error}</p>
          </div>
        )}

        <div className="mt-auto">
          {/* 5. Props untuk ChatInputForm kembali ke versi sederhana */}
          <ChatInputForm 
            onSubmit={sendMessage}
            isLoading={isLoading} 
          />
        </div>
        
      </div>

    </main>
  );
}