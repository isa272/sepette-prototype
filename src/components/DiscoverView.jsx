import React, { useState } from 'react';
import {
  X,
  Heart,
  MessageCircle,
  MapPin,
  Briefcase,
  Sparkles,
  ShoppingBag,
  Send,
  RotateCcw,
} from 'lucide-react';
import { BASKET_SLOTS } from '../data/mockData';

export default function DiscoverView({
  profiles,
  currentIndex,
  onPass,
  onLike,
  onStartProductChat,
  onResetDeck,
}) {
  const [swipeDir, setSwipeDir] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [icebreakerText, setIcebreakerText] = useState('');

  const profile = profiles[currentIndex];

  const triggerSwipe = (dir) => {
    setSwipeDir(dir);
    setTimeout(() => {
      setSwipeDir(null);
      if (dir === 'left') onPass(profile);
      if (dir === 'right') onLike(profile);
    }, 280);
  };

  const openProductModal = (product) => {
    setSelectedProduct(product);
    setIcebreakerText('');
  };

  const handleSendProductMessage = () => {
    if (!icebreakerText.trim() || !selectedProduct) return;
    onStartProductChat(profile, selectedProduct, icebreakerText.trim());
    setSelectedProduct(null);
    setIcebreakerText('');
  };

  if (!profile) {
    return (
      <div className="flex flex-col items-center justify-center h-full px-8 text-center bg-[#FFFDF9]">
        <div className="w-16 h-16 rounded-3xl bg-[#FFF1EC] text-[#FF6B4A] flex items-center justify-center mb-4">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h3 className="font-display text-2xl font-bold text-[#231B17]">
          Tüm sepetleri inceledin!
        </h3>
        <p className="text-xs text-[#7A6A60] mt-2 leading-relaxed">
          Prototipteki tüm örnek profilleri gördün. Sohbetlerine göz atabilir
          veya keşfet listesini baştan başlatabilirsin.
        </p>
        <button
          onClick={onResetDeck}
          className="mt-6 px-5 py-3 rounded-2xl bg-[#FF6B4A] hover:bg-[#F25A38] text-white font-bold text-xs flex items-center gap-2 shadow-md shadow-[#FF6B4A]/20 cursor-pointer transition"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Sepetleri Yeniden Göster</span>
        </button>
      </div>
    );
  }

  const slotMap = Object.fromEntries(BASKET_SLOTS.map((s) => [s.id, s]));

  const quickSuggestions = selectedProduct
    ? [
        `"${selectedProduct.name}" seçimin harika! Hikayesi ne?`,
        `Bunu sepetinde görünce direkt yazmak istedim 😄`,
        `İlk buluşmada bunun üzerine uzun uzun konuşabiliriz!`,
      ]
    : [];

  return (
    <div className="relative h-full flex flex-col bg-[#FFFDF9]">
      {/* Scrollable Profile + Basket Card */}
      <div
        className={`flex-1 overflow-y-auto no-scrollbar px-4 pt-3 pb-24 transition-transform ${
          swipeDir === 'right'
            ? 'animate-swipe-right'
            : swipeDir === 'left'
            ? 'animate-swipe-left'
            : ''
        }`}
      >
        {/* Hero Profile Card */}
        <div className="relative rounded-[28px] overflow-hidden shadow-md border border-[#EFE3D8] bg-white">
          <div className="relative h-[340px] w-full">
            <img
              src={profile.avatar}
              alt={profile.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1E1511]/90 via-[#1E1511]/20 to-transparent" />

            {/* Top Compatibility Badge */}
            <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-xs text-[11px] font-bold text-[#231B17] shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#FF6B4A]" />
              <span>{profile.compatibilityTag}</span>
            </div>

            {/* Bottom Info */}
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <div className="flex items-baseline gap-2">
                <h2 className="font-display text-3xl font-bold tracking-tight">
                  {profile.name}
                </h2>
                <span className="text-2xl font-light opacity-90">
                  {profile.age}
                </span>
              </div>

              <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-white/85 font-medium">
                <span className="inline-flex items-center gap-1">
                  <Briefcase className="w-3.5 h-3.5" />
                  {profile.job}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {profile.city} · {profile.distance}
                </span>
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-white/90 line-clamp-2">
                {profile.bio}
              </p>
            </div>
          </div>
        </div>

        {/* Basket Section Header */}
        <div className="mt-5 mb-3 flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-xl bg-[#FFF1EC] text-[#FF6B4A] flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-[#231B17]">
                {profile.name}’in 4 Ürünlük Sepeti
              </h3>
              <p className="text-[11px] text-[#8A786D]">
                Bir ürüne dokunup doğrudan sohbet başlatabilirsin
              </p>
            </div>
          </div>
        </div>

        {/* 4 Basket Product Cards */}
        <div className="space-y-3">
          {profile.basket.map((item) => {
            const slot = slotMap[item.slotId] || BASKET_SLOTS[0];
            return (
              <div
                key={item.slotId}
                className="rounded-3xl bg-white border border-[#EFE3D8] p-3 shadow-xs hover:border-[#FF6B4A]/40 transition"
              >
                <div className="flex gap-3">
                  <div className="w-24 h-24 rounded-2xl overflow-hidden bg-[#F6EFE8] shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold"
                          style={{
                            backgroundColor: slot.softBg,
                            color: slot.accent,
                          }}
                        >
                          <span>{slot.emoji}</span>
                          <span>{slot.badge}</span>
                        </span>
                        <span className="text-[10px] font-semibold text-[#9A887C] truncate">
                          {item.category}
                        </span>
                      </div>

                      <h4 className="mt-1.5 text-sm font-bold text-[#231B17] leading-snug">
                        {item.name}
                      </h4>
                      <p className="mt-1 text-xs text-[#6B5B51] leading-relaxed line-clamp-2">
                        “{item.note}”
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => openProductModal(item)}
                  className="mt-3 w-full py-2.5 rounded-xl bg-[#FAF4EE] hover:bg-[#FFF1EC] text-[#C94F32] font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Bu ürün üzerinden sohbet başlat</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating Pass / Like Bar */}
      <div className="absolute bottom-3 left-0 right-0 flex items-center justify-center gap-5 pointer-events-none">
        <button
          onClick={() => triggerSwipe('left')}
          aria-label="Geç"
          className="pointer-events-auto w-14 h-14 rounded-full bg-white border border-[#EADCD0] shadow-lg flex items-center justify-center text-[#8A786D] hover:text-[#D64545] hover:scale-105 active:scale-95 transition cursor-pointer"
        >
          <X className="w-6 h-6" strokeWidth={2.5} />
        </button>

        <button
          onClick={() => triggerSwipe('right')}
          aria-label="Sepeti Beğen"
          className="pointer-events-auto h-14 px-6 rounded-full bg-[#FF6B4A] hover:bg-[#F25A38] shadow-lg shadow-[#FF6B4A]/30 flex items-center justify-center gap-2 text-white font-bold text-sm hover:scale-105 active:scale-95 transition cursor-pointer"
        >
          <Heart className="w-5 h-5 fill-white" />
          <span>Sepeti Beğen</span>
        </button>
      </div>

      {/* Product Icebreaker Bottom Sheet Modal */}
      {selectedProduct && (
        <div className="absolute inset-0 z-30 bg-black/45 backdrop-blur-[2px] flex items-end">
          <div className="w-full bg-[#FFFDF9] rounded-t-[30px] p-5 shadow-2xl animate-pop-in">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#FF6B4A]">
                Ürünle Sohbet Başlat
              </span>
              <button
                onClick={() => setSelectedProduct(null)}
                className="w-8 h-8 rounded-full bg-[#F6EFE8] flex items-center justify-center text-[#5C4D44] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-[#FAF4EE] border border-[#EFE3D8]">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="w-14 h-14 rounded-xl object-cover shrink-0"
              />
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-[#8A786D]">
                  {profile.name}’in sepetinden
                </p>
                <p className="text-sm font-bold text-[#231B17] truncate">
                  {selectedProduct.name}
                </p>
              </div>
            </div>

            {/* Quick Icebreaker Chips */}
            <div className="mt-3 space-y-1.5">
              <p className="text-[11px] font-bold text-[#8A786D]">
                Hızlı buz kırıcı seç:
              </p>
              <div className="flex flex-col gap-1.5">
                {quickSuggestions.map((text, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setIcebreakerText(text)}
                    className="text-left px-3 py-2 rounded-xl bg-white border border-[#EAE0D5] hover:border-[#FF6B4A] text-xs text-[#3B2E27] transition cursor-pointer"
                  >
                    {text}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Message Input */}
            <div className="mt-3 flex gap-2">
              <input
                type="text"
                value={icebreakerText}
                onChange={(e) => setIcebreakerText(e.target.value)}
                onKeyDown={(e) =>
                  e.key === 'Enter' && handleSendProductMessage()
                }
                placeholder={`${profile.name}'e ilk mesajını yaz...`}
                className="flex-1 px-3.5 py-3 rounded-xl bg-white border border-[#E7DACD] text-sm focus:outline-none focus:border-[#FF6B4A]"
              />
              <button
                disabled={!icebreakerText.trim()}
                onClick={handleSendProductMessage}
                className={`px-4 rounded-xl flex items-center justify-center transition ${
                  icebreakerText.trim()
                    ? 'bg-[#FF6B4A] hover:bg-[#F25A38] text-white cursor-pointer'
                    : 'bg-[#EDE3D9] text-[#A8978A] cursor-not-allowed'
                }`}
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
