import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Send, ShoppingBag, Sparkles } from 'lucide-react';

export default function ChatView({
  matches,
  activeMatchId,
  onSelectMatch,
  onSendMessage,
}) {
  const [draft, setDraft] = useState('');
  const bottomRef = useRef(null);

  const activeMatch = matches.find((m) => m.id === activeMatchId);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeMatch?.messages?.length]);

  const handleSend = () => {
    if (!draft.trim() || !activeMatch) return;
    onSendMessage(activeMatch.id, draft.trim());
    setDraft('');
  };

  // Active Chat Room
  if (activeMatch) {
    return (
      <div className="flex flex-col h-full bg-[#FFFDF9] animate-pop-in">
        {/* Chat Header */}
        <div className="px-4 py-3 border-b border-[#F2E8DF] bg-white flex items-center gap-3">
          <button
            onClick={() => onSelectMatch(null)}
            className="w-9 h-9 rounded-full bg-[#F6EFE8] flex items-center justify-center text-[#5C4D44] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <img
            src={activeMatch.profile.avatar}
            alt={activeMatch.profile.name}
            className="w-10 h-10 rounded-full object-cover border border-[#EFE3D8]"
          />
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-[#231B17]">
              {activeMatch.profile.name}, {activeMatch.profile.age}
            </h3>
            <p className="text-[11px] text-[#2E9E72] font-semibold">
              Çevrimiçi · {activeMatch.profile.city}
            </p>
          </div>
        </div>

        {/* Pinned Product Context */}
        {activeMatch.startedFromProduct && (
          <div className="px-4 py-2.5 bg-[#FFF6F2] border-b border-[#F6E2D8] flex items-center gap-2.5">
            <img
              src={activeMatch.startedFromProduct.image}
              alt={activeMatch.startedFromProduct.name}
              className="w-9 h-9 rounded-lg object-cover shrink-0"
            />
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wide text-[#FF6B4A]">
                Sohbeti Başlatan Ürün
              </p>
              <p className="text-xs font-bold text-[#231B17] truncate">
                {activeMatch.startedFromProduct.name}
              </p>
            </div>
          </div>
        )}

        {/* Messages */}
        <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-4 space-y-3">
          {activeMatch.messages.map((msg) => {
            const isMe = msg.sender === 'me';
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[80%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                    isMe
                      ? 'bg-[#FF6B4A] text-white rounded-br-sm shadow-xs'
                      : 'bg-white border border-[#EFE3D8] text-[#231B17] rounded-bl-sm'
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-[10px] text-[#9A887C] mt-1 px-1">
                  {msg.time}
                </span>
              </div>
            );
          })}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="p-3 border-t border-[#F2E8DF] bg-white flex gap-2">
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Mesaj yaz..."
            className="flex-1 px-4 py-2.5 rounded-2xl bg-[#FAF4EE] text-xs focus:outline-none focus:ring-2 focus:ring-[#FF6B4A]/30"
          />
          <button
            disabled={!draft.trim()}
            onClick={handleSend}
            className={`w-10 h-10 rounded-2xl flex items-center justify-center transition ${
              draft.trim()
                ? 'bg-[#FF6B4A] hover:bg-[#F25A38] text-white cursor-pointer'
                : 'bg-[#EDE3D9] text-[#A8978A] cursor-not-allowed'
            }`}
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  // Matches & Conversations List
  return (
    <div className="flex flex-col h-full bg-[#FFFDF9] px-4 pt-4 pb-6 overflow-y-auto no-scrollbar">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#231B17]">
            Sohbetler
          </h2>
          <p className="text-xs text-[#7A6A60]">
            Sepet üzerinden başlayan eşleşmelerin
          </p>
        </div>
        <div className="px-3 py-1 rounded-full bg-[#FFF1EC] text-[#FF6B4A] text-xs font-bold">
          {matches.length} Eşleşme
        </div>
      </div>

      {matches.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center px-6">
          <div className="w-14 h-14 rounded-3xl bg-[#FFF1EC] text-[#FF6B4A] flex items-center justify-center mb-3">
            <Sparkles className="w-7 h-7" />
          </div>
          <p className="text-sm font-bold text-[#231B17]">Henüz sohbet yok</p>
          <p className="text-xs text-[#7A6A60] mt-1">
            Keşfet sekmesinde birinin sepetindeki ürüne dokunup ilk mesajı at!
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {matches.map((match) => {
            const lastMsg = match.messages[match.messages.length - 1];
            return (
              <button
                key={match.id}
                onClick={() => onSelectMatch(match.id)}
                className="w-full text-left p-3 rounded-2xl bg-white border border-[#EFE3D8] hover:border-[#FF6B4A]/40 transition flex items-center gap-3 shadow-xs cursor-pointer"
              >
                <div className="relative shrink-0">
                  <img
                    src={match.profile.avatar}
                    alt={match.profile.name}
                    className="w-13 h-13 rounded-2xl object-cover"
                  />
                  {match.unread && (
                    <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#FF6B4A] border-2 border-white" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-[#231B17]">
                      {match.profile.name}, {match.profile.age}
                    </h4>
                    <span className="text-[10px] text-[#9A887C]">
                      {lastMsg?.time || 'Şimdi'}
                    </span>
                  </div>

                  {match.startedFromProduct && (
                    <div className="mt-0.5 inline-flex items-center gap-1 text-[10px] font-bold text-[#C94F32] bg-[#FFF1EC] px-2 py-0.5 rounded-full">
                      <ShoppingBag className="w-2.5 h-2.5" />
                      <span className="truncate max-w-[160px]">
                        {match.startedFromProduct.name}
                      </span>
                    </div>
                  )}

                  <p className="mt-1 text-xs text-[#7A6A60] truncate">
                    {lastMsg?.sender === 'me' ? 'Sen: ' : ''}
                    {lastMsg?.text || 'Eşleştiniz! İlk mesajı sen yaz.'}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
