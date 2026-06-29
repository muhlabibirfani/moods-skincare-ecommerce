'use client';

import { useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const quickReplies = [
  'Bantu pilih produk untuk kulit sensitif',
  'Apakah produk sudah BPOM?',
  'Cek estimasi ongkir',
];

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      from: 'bot',
      text: 'Halo, saya Moods Assistant. Saya bisa bantu pilih routine, cek info BPOM, atau jelaskan checkout.',
    },
  ]);
  const [draft, setDraft] = useState('');

  const sendMessage = (text: string) => {
    const cleanText = text.trim();
    if (!cleanText) return;

    setMessages((current) => [
      ...current,
      { from: 'user', text: cleanText },
      {
        from: 'bot',
        text: 'Terima kasih. Untuk demo ini, tim Moods akan membalas melalui WhatsApp/email. Kamu juga bisa mulai dari Skin Quiz untuk rekomendasi otomatis.',
      },
    ]);
    setDraft('');
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-3 w-[min(calc(100vw-2.5rem),22rem)] overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-xl">
          <div className="flex items-center justify-between bg-primary px-4 py-3 text-white">
            <div>
              <p className="text-sm font-semibold">Moods Assistant</p>
              <p className="text-xs text-white/75">Online untuk bantuan produk</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Tutup live chat"
              className="rounded-full p-1 transition-colors hover:bg-white/10"
            >
              <X size={18} />
            </button>
          </div>

          <div className="max-h-80 space-y-3 overflow-y-auto p-4">
            {messages.map((message, index) => (
              <div
                key={`${message.from}-${index}`}
                className={`rounded-lg px-3 py-2 text-sm ${
                  message.from === 'bot'
                    ? 'mr-8 bg-background text-neutral-700'
                    : 'ml-8 bg-accent text-white'
                }`}
              >
                {message.text}
              </div>
            ))}

            <div className="space-y-2 pt-1">
              {quickReplies.map((reply) => (
                <button
                  key={reply}
                  type="button"
                  onClick={() => sendMessage(reply)}
                  className="block w-full rounded border border-neutral-200 px-3 py-2 text-left text-xs text-primary transition-colors hover:border-accent"
                >
                  {reply}
                </button>
              ))}
            </div>
          </div>

          <form
            className="flex gap-2 border-t border-neutral-200 p-3"
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage(draft);
            }}
          >
            <input
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Tulis pertanyaan..."
              aria-label="Tulis pesan live chat"
              className="min-w-0 flex-1 rounded border border-neutral-200 px-3 py-2 text-sm outline-none focus:border-accent"
            />
            <Button type="submit" size="sm" aria-label="Kirim pesan">
              <Send size={16} />
            </Button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? 'Tutup live chat' : 'Buka live chat'}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-lg transition-transform hover:scale-105"
      >
        <MessageCircle size={24} />
      </button>
    </div>
  );
}
