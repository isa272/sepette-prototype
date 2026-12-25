import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowLeft,
  Send,
  ShoppingBag,
  Sparkles,
  Lock,
  ShieldCheck,
  Clock,
  MapPin,
  X,
} from 'lucide-react';
import {
  CURRENT_USER_ID,
  canAccessMatchMessages,
  canAccessProfile,
} from '../services/matchService';

export default function ChatView({
  matches,
  pendingLikes,
  activeMatchId,
  onSelectMatch,
  onSendMessage,
}) {
  const [subTab, setSubTab] = useState('matches'); // 'matches' | 'pending'
  const [draft, setDraft] = useState('');
  const [viewingProfile, setViewingProfile] = useState(null);
  const bottomRef = useRef(null);

  const activeMatch = matches.find((m) => m.id === activeMatchId);
  const canChat = canAccessMatchMessages({
    viewerId: CURRENT_USER_ID,
    match: activeMatch,
  });

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeMatch?.messages?.length]);

  const handleSend = () => {
    if (!draft.trim() || !activeMatch || !canChat) return;
    onSendMessage(activeMatch.id, draft.trim());
    setDraft('');
  };

  const handleOpenMatchedProfile = () => {
    if (!activeMatch) return;
    const allowed = canAccessProfile({
      viewerId: CURRENT_USER_ID,
      targetUserId: activeMatch.otherUserId,
      verifiedMatches: matches,
    });
    if (allowed) {
      setViewingProfile(activeMatch.profile);
    }
  };

  // Active Chat Room (Only for Verified Mutual Matches)
  if (activeMatch && canChat) {
    return (
      <div className="relative flex flex-col h-full bg-[#FFFDF9] animate-pop-in">
        {/* Chat Header */}
        <div className="px-4 py-3 border-b border-[#F2E8DF] bg-white flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => onSelectMatch(null)}
              className="w-9 h-9 rounded-full bg-[#F6EFE8] flex items-center justify-center text-[#5C4D44] shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleOpenMatchedProfile}
              className="flex items-center gap-2.5 min-w-0 text-left cursor-pointer group"
            >
              <img
                src={activeMatch.profile.avatar}
                alt={activeMatch.profile.displayName}
                className="w-10 h-10 rounded-full object-cover border border-[#EFE3D8] shrink-0"
              />
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-[#231B17] group-hover:text-[#FF6B4A] transition truncate">
                  {activeMatch.profile.displayName}, {activeMatch.profile.age}
                </h3>
                <p className="text-[10px] text-[#2E9E72] font-semibold flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" />
                  <span>Profili gör</span>
                </p>
              </div>
            </button>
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

        {/* Matched User Profile Modal (Only shared fields: displayName, age, city, bio, basket) */}
        {viewingProfile && (
          <div className="absolute inset-0 z-30 bg-black/50 backdrop-blur-[2px] flex items-end">
            <div className="w-full max-h-[85%] overflow-y-auto no-scrollbar bg-[#FFFDF9] rounded-t-[30px] p-5 shadow-2xl animate-pop-in">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-extrabold text-[#231B17]">
                  Profil
                </span>
                <button
                  onClick={() => setViewingProfile(null)}
                  className="w-8 h-8 rounded-full bg-[#F6EFE8] flex items-center justify-center text-[#5C4D44] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-3.5">
                <img
                  src={viewingProfile.avatar}
                  alt={viewingProfile.displayName}
                  className="w-18 h-18 rounded-2xl object-cover border border-[#EFE3D8]"
                />
                <div>
                  <h4 className="font-display text-xl font-extrabold text-[#231B17]">
                    {viewingProfile.displayName}, {viewingProfile.age}
                  </h4>
                  <div className="mt-1 flex items-center gap-1 text-xs text-[#7A6A60] font-medium">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{viewingProfile.city}</span>
                  </div>
                </div>
              </div>

              {viewingProfile.bio && (
                <p className="mt-4 text-xs text-[#5C4D44] leading-relaxed bg-[#FAF4EE] p-3.5 rounded-2xl">
                  {viewingProfile.bio}
                </p>
              )}

              {viewingProfile.basket?.length > 0 && (
                <div className="mt-4">
                  <p className="text-[11px] font-bold text-[#8A786D] mb-2">
                    Sepetindeki Ürünler
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {viewingProfile.basket.map((item) => (
                      <div
                        key={item.id}
                        className="p-2 rounded-2xl bg-white border border-[#EFE3D8] flex items-center gap-2"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-10 h-10 rounded-xl object-cover shrink-0"
                        />
                        <span className="text-[11px] font-bold text-[#231B17] line-clamp-2">
                          {item.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Matches & Pending Likes List
  return (
    <div className="flex flex-col h-full bg-[#FFFDF9] px-4 pt-4 pb-6 overflow-y-auto no-scrollbar animate-pop-in">
      <div className="mb-3">
        <h2 className="font-display text-2xl font-extrabold text-[#231B17]">
          Sohbetler
        </h2>
        <p className="text-xs text-[#7A6A60]">
          Karşılıklı eşleşmelerin burada açılır
        </p>
      </div>

      {/* Segmented Switch */}
      <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-[#F3EAE1] mb-4">
        <button
          onClick={() => setSubTab('matches')}
          className={`py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
            subTab === 'matches'
              ? 'bg-white text-[#231B17] shadow-xs'
              : 'text-[#7A6A60]'
          }`}
        >
          Eşleşmeler ({matches.length})
        </button>
        <button
          onClick={() => setSubTab('pending')}
          className={`py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
            subTab === 'pending'
              ? 'bg-white text-[#231B17] shadow-xs'
              : 'text-[#7A6A60]'
          }`}
        >
          Bekleyenler ({pendingLikes.length})
        </button>
      </div>

      {subTab === 'matches' ? (
        matches.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center px-6">
            <div className="w-14 h-14 rounded-3xl bg-[#FFF1EC] text-[#FF6B4A] flex items-center justify-center mb-3">
              <Sparkles className="w-7 h-7" />
            </div>
            <p className="text-sm font-bold text-[#231B17]">
              Henüz karşılıklı eşleşme yok
            </p>
            <p className="text-xs text-[#7A6A60] mt-1">
              Keşfet sekmesinde sepetleri beğen; karşılıklı onay olduğunda
              sohbet açılır.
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
                      alt={match.profile.displayName}
                      className="w-13 h-13 rounded-2xl object-cover"
                    />
                    {match.unread && (
                      <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#FF6B4A] border-2 border-white" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-[#231B17]">
                        {match.profile.displayName}, {match.profile.age}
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
                      {lastMsg?.text || 'Karşılıklı eşleştiniz!'}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        )
      ) : pendingLikes.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center px-6">
          <div className="w-14 h-14 rounded-3xl bg-[#F6EFE8] text-[#8A786D] flex items-center justify-center mb-3">
            <Clock className="w-7 h-7" />
          </div>
          <p className="text-sm font-bold text-[#231B17]">
            Bekleyen beğeni isteğin yok
          </p>
          <p className="text-xs text-[#7A6A60] mt-1">
            Beğendiğin ancak henüz karşılıklı onaylanmamış sepetler burada
            görünür.
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {pendingLikes.map((item) => (
            <div
              key={item.id}
              className="p-3 rounded-2xl bg-white border border-[#EFE3D8] flex items-center gap-3"
            >
              <img
                src={item.product.image}
                alt={item.product.name}
                className="w-13 h-13 rounded-2xl object-cover shrink-0 opacity-90"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-[#231B17] truncate">
                    {item.basketTitle}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#8A786D] bg-[#F6EFE8] px-2 py-0.5 rounded-full shrink-0">
                    <Lock className="w-2.5 h-2.5" />
                    <span>Bekliyor</span>
                  </span>
                </div>
                <p className="text-[11px] font-semibold text-[#C94F32] truncate mt-0.5">
                  {item.product.name}
                </p>
                <p className="text-[11px] text-[#7A6A60] truncate mt-0.5">
                  Notun: “{item.note}”
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
