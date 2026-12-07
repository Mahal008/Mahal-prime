'use client';

export const dynamic = 'force-dynamic';

import * as React from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { MainLayout } from '@/components/layout/main-layout';
import { useAppStore, ConversationItem } from '@/lib/store';
import {
  MessageSquare,
  Send,
  Building,
  User,
  CheckCheck,
  ShieldCheck,
  ArrowLeft,
  ChevronRight,
} from 'lucide-react';

function PesanContent() {
  const searchParams = useSearchParams();
  const activeId = searchParams.get('id');

  const { conversations, sendMessage, currentUser } = useAppStore();
  const [selectedConvId, setSelectedConvId] = React.useState<string>(
    activeId || conversations[0]?.id || ''
  );
  const [inputText, setInputText] = React.useState('');

  const activeConversation =
    conversations.find((c) => c.id === selectedConvId) || conversations[0];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !activeConversation) return;

    sendMessage(activeConversation.id, inputText.trim());
    setInputText('');
  };

  return (
    <MainLayout>
      <div className="bg-slate-50 min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-2xl font-black text-navy-900 tracking-tight">
              Pesan & Komunikasi Pemilik
            </h1>
            <p className="text-xs text-slate-500">
              Diskusikan pertanyaan, survei kamar, atau jadwal check-in langsung dalam platform.
            </p>
          </div>

          {/* Chat Container */}
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[600px]">
            {/* Conversations List (Left) */}
            <div className="md:col-span-4 border-r border-slate-200/80 flex flex-col">
              <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Daftar Percakapan ({conversations.length})
                </span>
              </div>

              <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
                {conversations.map((conv) => {
                  const isSelected = conv.id === activeConversation?.id;
                  return (
                    <button
                      key={conv.id}
                      type="button"
                      onClick={() => setSelectedConvId(conv.id)}
                      className={`w-full p-4 text-left flex items-start gap-3 transition-colors ${
                        isSelected ? 'bg-gold-50/50' : 'hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy-900 text-white font-bold text-sm">
                        {conv.ownerName.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="font-bold text-navy-900 text-xs truncate">
                            {conv.ownerName}
                          </h4>
                          <span className="text-[10px] text-slate-400 shrink-0">
                            {conv.lastMessageAt}
                          </span>
                        </div>
                        <p className="text-[11px] text-gold-700 font-medium truncate mt-0.5">
                          {conv.propertyName.replace(' [DATA DEMO]', '')}
                        </p>
                        <p className="text-xs text-slate-500 truncate mt-1">{conv.lastMessage}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Chat Thread (Right) */}
            {activeConversation ? (
              <div className="md:col-span-8 flex flex-col justify-between h-[600px]">
                {/* Chat Header with Property Context */}
                <div className="p-4 border-b border-slate-200/80 flex items-center justify-between bg-slate-50/50">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-900 text-white font-bold text-sm">
                      {activeConversation.ownerName.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold text-navy-900 text-sm">
                        {activeConversation.ownerName}
                      </h3>
                      <div className="flex items-center gap-1 text-[11px] text-slate-500">
                        <Building className="h-3 w-3 text-gold-500" />
                        <span>{activeConversation.propertyName.replace(' [DATA DEMO]', '')}</span>
                      </div>
                    </div>
                  </div>

                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                    Online
                  </span>
                </div>

                {/* Messages Body */}
                <div className="flex-1 p-5 overflow-y-auto space-y-4 bg-slate-50/20">
                  {activeConversation.messages.map((msg) => {
                    const isMe = msg.senderId === currentUser?.id;
                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                      >
                        <div
                          className={`max-w-md p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                            isMe
                              ? 'bg-navy-900 text-white rounded-br-none shadow-sm'
                              : 'bg-white border border-slate-200 text-slate-800 rounded-bl-none shadow-sm'
                          }`}
                        >
                          {msg.content}
                        </div>
                        <span className="text-[10px] text-slate-400 mt-1 px-1">
                          {msg.timestamp}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Message Input Box */}
                <form
                  onSubmit={handleSend}
                  className="p-3 border-t border-slate-200 flex items-center gap-2 bg-white"
                >
                  <input
                    type="text"
                    required
                    placeholder="Ketik pesan Anda ke pengelola kost di sini..."
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-gold-500"
                  />
                  <button
                    type="submit"
                    className="p-2.5 rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 text-navy-950 font-bold hover:from-gold-600 transition-colors shadow-sm"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              </div>
            ) : (
              <div className="md:col-span-8 flex items-center justify-center p-8 text-center text-xs text-slate-400">
                Pilih percakapan di sebelah kiri untuk membaca pesan.
              </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default function PesanPage() {
  return (
    <React.Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 flex items-center justify-center text-sm font-bold text-navy-900">
          Memuat percakapan...
        </div>
      }
    >
      <PesanContent />
    </React.Suspense>
  );
}
