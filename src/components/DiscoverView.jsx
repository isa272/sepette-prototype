import React, { useState } from 'react';
import {
  X,
  Heart,
  MessageCircle,
  Sparkles,
  ShoppingBag,
  Send,
  RotateCcw,
} from 'lucide-react';

export default function DiscoverView({
  baskets,
  currentIndex,
  onPass,
  onLikeBasket,
  onSendProductLike,
  onResetDeck,
}) {
  const [swipeDir, setSwipeDir] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [noteText, setNoteText] = useState('');

  const currentBasket = baskets[currentIndex];

  const triggerSwipe = (dir) => {
    setSwipeDir(dir);
    setTimeout(() => {
      setSwipeDir(null);
      if (dir === 'left') onPass(currentBasket);
      if (dir === 'right') onLikeBasket(currentBasket);
    }, 280);
  };

  const openProductModal = (product) => {
    setSelectedProduct(product);
    setNoteText('');
  };

  const handleSendNote = () => {
    if (!noteText.trim() || !selectedProduct) return;
    onSendProductLike(currentBasket, selectedProduct, noteText.trim());
    setSelectedProduct(null);
    setNoteText('');
  };

  if (!currentBasket) {
    return (
      <div className="flex flex-col items-center justify-center h-full px-8 text-center bg-[#FFFDF9] animate-pop-in">
        <div className="w-16 h-16 rounded-3xl bg-[#FFF1EC] text-[#FF6B4A] flex items-center justify-center mb-4">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h3 className="font-display text-2xl font-extrabold text-[#231B17]">
          Tüm sepetleri inceledin!
        </h3>
        <p className="text-xs text-[#7A6A60] mt-2 leading-relaxed">
          Gönderdiğin beğenileri Sohbetler → Bekleyenler sekmesinden takip
          edebilir veya sepetleri yeniden gezebilirsin.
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

  const quickSuggestions = selectedProduct
    ? [
        `"${selectedProduct.name}" seçimin harika! Hikayesi ne?`,
        `Bunu sepetinde görünce direkt beğenmek istedim 😄`,
        `Eşleşirsek bunun üzerine konuşalım!`,
      ]
    : [];

  return (
    <div className="relative h-full flex flex-col bg-[#FFFDF9]">
      {/* Scrollable Basket Showcase */}
      <div
        key={currentBasket.basketId}
        className={`flex-1 overflow-y-auto no-scrollbar px-4 pt-3 pb-24 transition-transform ${
          swipeDir === 'right'
            ? 'animate-swipe-right'
            : swipeDir === 'left'
            ? 'animate-swipe-left'
            : 'animate-pop-in'
        }`}
      >
        {/* Warm Social Basket Header */}
        <div className="rounded-[24px] p-4 bg-gradient-to-br from-[#2B211C] to-[#43332B] text-white shadow-md">
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-[11px] font-bold">
              <Sparkles className="w-3.5 h-3.5 text-[#F4B860]" />
              <span>{currentBasket.vibeTag}</span>
            </div>
            <span className="text-[11px] font-semibold text-white/70">
              {currentIndex + 1} / {baskets.length}
            </span>
          </div>

          <h2 className="mt-3 font-display text-xl font-extrabold tracking-tight leading-snug">
            {currentBasket.basketTitle}
          </h2>
          <p className="text-xs text-white/80 mt-0.5">
            Eşleşince sahibini de tanırsın.
          </p>
        </div>

        {/* 4 Products Visual Showcase (2x2 Image-First Grid) */}
        <div className="mt-4 mb-2 flex items-center justify-between px-0.5">
          <p className="text-xs font-extrabold text-[#231B17]">
            Sepetteki 4 Ürün
          </p>
          <span className="text-[11px] font-medium text-[#8A786D]">
            Not bırakmak için ürüne dokun
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {currentBasket.basket.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => openProductModal(item)}
              className="group text-left rounded-3xl bg-white border border-[#EFE3D8] overflow-hidden shadow-xs hover:border-[#FF6B4A]/60 hover:shadow-md transition flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="relative h-36 w-full bg-[#F6EFE8] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-white/90 backdrop-blur-xs text-[10px] font-bold text-[#3B2E27] shadow-xs">
                    {item.category}
                  </span>
                </div>

                <div className="p-3">
                  <h4 className="text-xs font-extrabold text-[#231B17] leading-snug line-clamp-2">
                    {item.name}
                  </h4>
                  {item.note && (
                    <p className="mt-1 text-[11px] text-[#6B5B51] leading-snug line-clamp-2">
                      “{item.note}”
                    </p>
                  )}
                </div>
              </div>

              <div className="px-3 pb-3">
                <div className="w-full py-1.5 rounded-xl bg-[#FAF4EE] group-hover:bg-[#FFF1EC] text-[#C94F32] font-bold text-[11px] flex items-center justify-center gap-1 transition">
                  <MessageCircle className="w-3 h-3" />
                  <span>Not bırak</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Floating Pass / Like Bar */}
      <div className="absolute bottom-3 left-0 right-0 flex items-center justify-center gap-4 pointer-events-none">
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

      {/* Product Note Bottom Sheet Modal */}
      {selectedProduct && (
        <div className="absolute inset-0 z-30 bg-black/45 backdrop-blur-[2px] flex items-end">
          <div className="w-full bg-[#FFFDF9] rounded-t-[30px] p-5 shadow-2xl animate-pop-in">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#FF6B4A]">
                Ürünle Beğeni Gönder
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
                  {currentBasket.basketTitle}
                </p>
                <p className="text-sm font-bold text-[#231B17] truncate">
                  {selectedProduct.name}
                </p>
              </div>
            </div>

            {/* Quick Suggestions */}
            <div className="mt-3 space-y-1.5">
              <p className="text-[11px] font-bold text-[#8A786D]">
                Hızlı not seç:
              </p>
              <div className="flex flex-col gap-1.5">
                {quickSuggestions.map((text, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setNoteText(text)}
                    className="text-left px-3 py-2 rounded-xl bg-white border border-[#EAE0D5] hover:border-[#FF6B4A] text-xs text-[#3B2E27] transition cursor-pointer"
                  >
                    {text}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Note Input */}
            <div className="mt-3 flex gap-2">
              <input
                type="text"
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendNote()}
                placeholder="Kısa bir not yaz..."
                className="flex-1 px-3.5 py-3 rounded-xl bg-white border border-[#E7DACD] text-sm focus:outline-none focus:border-[#FF6B4A]"
              />
              <button
                disabled={!noteText.trim()}
                onClick={handleSendNote}
                className={`px-4 rounded-xl flex items-center justify-center transition ${
                  noteText.trim()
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
