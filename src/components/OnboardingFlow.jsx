import React, { useState, useRef, useMemo } from 'react';
import {
  ShoppingBag,
  ArrowRight,
  ArrowLeft,
  Camera,
  Check,
  Upload,
  Lock,
  Search,
} from 'lucide-react';
import {
  BASKET_SLOTS,
  PRODUCT_CATEGORIES,
  GENDER_OPTIONS,
  MATCH_PREFERENCE_OPTIONS,
  AUTOCOMPLETE_PRODUCTS,
  FALLBACK_SLOT_IMAGES,
} from '../data/mockData';

const DEMO_PROFILE = {
  name: 'Deniz',
  age: '26',
  city: 'İstanbul',
  gender: 'Belirtmek istemiyorum',
  matchPreference: 'Herkes',
  email: 'deniz@example.com',
  bio: 'İyi kahve, tasarım detayları ve spontane hafta sonu planları.',
  avatar:
    'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80',
  basket: [
    {
      slotId: 'daily',
      name: 'V60 Filtre Kahve Seti',
      category: 'Kahve & Gurme',
      note: 'Sabahları bu olmadan güne başlayamıyorum.',
      image: FALLBACK_SLOT_IMAGES.daily,
    },
    {
      slotId: 'essential',
      name: 'Kablosuz Kulaklık',
      category: 'Teknoloji & Ses',
      note: 'Şehirde yürürken kendi dünyamı kuruyorum.',
      image: FALLBACK_SLOT_IMAGES.essential,
    },
    {
      slotId: 'hobby',
      name: '35mm Analog Makine',
      category: 'Sanat & Kitap',
      note: 'Hafta sonları yeni sokaklar keşfetmek en büyük hobim.',
      image: FALLBACK_SLOT_IMAGES.hobby,
    },
    {
      slotId: 'current_fav',
      name: 'Niş Odunsu Parfüm',
      category: 'Bakım & Parfüm',
      note: 'Son haftalarda elimden düşmüyor.',
      image: FALLBACK_SLOT_IMAGES.current_fav,
    },
  ],
};

export default function OnboardingFlow({ onComplete }) {
  const [step, setStep] = useState(-1);
  const [profile, setProfile] = useState({
    name: '',
    age: '25',
    city: 'İstanbul',
    gender: '',
    matchPreference: 'Herkes',
    email: '',
    bio: '',
    avatar: '',
  });
  const [basket, setBasket] = useState(
    BASKET_SLOTS.map((slot) => ({
      slotId: slot.id,
      name: '',
      category: PRODUCT_CATEGORIES[0],
      note: '',
      image: '',
    }))
  );
  const [showSuggestions, setShowSuggestions] = useState(false);

  const fileInputRef = useRef(null);
  const avatarInputRef = useRef(null);

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setProfile((prev) => ({ ...prev, avatar: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleProductImageUpload = (slotIndex, e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      updateBasketItem(slotIndex, 'image', reader.result);
    };
    reader.readAsDataURL(file);
  };

  const updateBasketItem = (index, field, value) => {
    setBasket((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    );
  };

  const currentSlotIndex = step >= 1 ? step - 1 : 0;
  const currentQuery = basket[currentSlotIndex]?.name || '';

  const filteredSuggestions = useMemo(() => {
    const q = currentQuery.trim().toLocaleLowerCase('tr-TR');
    if (!q) return AUTOCOMPLETE_PRODUCTS.slice(0, 6);
    return AUTOCOMPLETE_PRODUCTS.filter(
      (p) =>
        p.name.toLocaleLowerCase('tr-TR').includes(q) ||
        p.category.toLocaleLowerCase('tr-TR').includes(q)
    ).slice(0, 6);
  }, [currentQuery]);

  // Welcome Screen
  if (step === -1) {
    return (
      <div className="flex flex-col h-full bg-gradient-to-b from-[#FFF8F2] via-[#FFFDF9] to-[#FDEEE6] px-6 pt-9 pb-7 justify-between animate-pop-in">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-[#F0DFD3] shadow-xs text-xs font-semibold text-[#C94F32]">
            <Lock className="w-3.5 h-3.5" />
            <span>Önce 4 Ürünün · Eşleşince Profilin</span>
          </div>

          <div className="mt-7 flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#FF6B4A] text-white flex items-center justify-center shadow-lg shadow-[#FF6B4A]/25">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#231B17]">
              Sepette
            </h1>
          </div>

          <p className="mt-4 text-[21px] leading-[1.3] font-extrabold text-[#231B17]">
            Önce <span className="text-[#FF6B4A]">4 ürününü</span> görsünler,
            <br />
            eşleşince seni tanısınlar.
          </p>

          <p className="mt-2.5 text-xs leading-relaxed text-[#7A6A60]">
            Keşfet ekranında yalnızca sepetindeki 4 ürün görünür. Adın,
            fotoğrafın ve profilin sadece karşılıklı eşleştiğin kişiye açılır.
          </p>

          {/* Mini 4-slot preview */}
          <div className="mt-6 grid grid-cols-2 gap-2.5">
            {BASKET_SLOTS.map((slot) => (
              <div
                key={slot.id}
                className="p-3 rounded-2xl bg-white/85 border border-[#EFE3D8] shadow-xs"
              >
                <div className="flex items-center gap-1.5">
                  <span className="text-sm">{slot.emoji}</span>
                  <span
                    className="text-[10px] font-bold uppercase tracking-wide whitespace-nowrap"
                    style={{ color: slot.accent }}
                  >
                    {slot.badge}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#6B5B51] leading-snug">
                  {slot.title}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-2.5 pt-4">
          <button
            onClick={() => setStep(0)}
            className="w-full py-4 rounded-2xl bg-[#FF6B4A] hover:bg-[#F25A38] active:scale-[0.98] transition text-white font-bold text-sm shadow-lg shadow-[#FF6B4A]/25 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Sepetimi Oluştur</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => onComplete(DEMO_PROFILE)}
            className="w-full py-3 rounded-2xl bg-white/80 hover:bg-white border border-[#E8D9CC] text-[#6B5B51] font-semibold text-xs transition cursor-pointer"
          >
            Hızlı Test: Hazır Demo Sepetiyle Keşfet
          </button>
        </div>
      </div>
    );
  }

  // Step 0: Profile Info
  if (step === 0) {
    const canContinue = profile.name.trim().length >= 2;
    return (
      <div className="flex flex-col h-full bg-[#FFFDF9] animate-pop-in">
        <div className="px-5 pt-5 pb-3 flex items-center justify-between border-b border-[#F2E8DF]">
          <button
            onClick={() => setStep(-1)}
            className="w-9 h-9 rounded-full bg-[#F6EFE8] flex items-center justify-center text-[#5C4D44] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <span className="text-sm font-extrabold text-[#231B17]">Profil</span>
          <div className="w-9" />
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar px-5 py-4 space-y-4">
          {/* Avatar Picker */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => avatarInputRef.current?.click()}
              className="relative w-18 h-18 rounded-3xl bg-[#F8EFE7] border-2 border-dashed border-[#DFCBB9] flex flex-col items-center justify-center overflow-hidden shrink-0 cursor-pointer hover:border-[#FF6B4A] transition"
            >
              {profile.avatar ? (
                <img
                  src={profile.avatar}
                  alt="Profil"
                  className="w-full h-full object-cover"
                />
              ) : (
                <>
                  <Camera className="w-5 h-5 text-[#A68F80]" />
                  <span className="text-[10px] font-semibold text-[#8E796B] mt-1">
                    Fotoğraf
                  </span>
                </>
              )}
            </button>
            <input
              ref={avatarInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleAvatarUpload}
            />
            <div className="space-y-1">
              <p className="text-xs font-bold text-[#3B2E27]">
                Profil fotoğrafı
              </p>
              <button
                type="button"
                onClick={() =>
                  setProfile((p) => ({ ...p, avatar: DEMO_PROFILE.avatar }))
                }
                className="text-[11px] font-bold text-[#FF6B4A] hover:underline cursor-pointer"
              >
                + Örnek fotoğraf kullan
              </button>
            </div>
          </div>

          {/* Name & Age */}
          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-2">
              <label className="text-xs font-bold text-[#5C4D44] block mb-1">
                Adın *
              </label>
              <input
                type="text"
                value={profile.name}
                onChange={(e) =>
                  setProfile((p) => ({ ...p, name: e.target.value }))
                }
                placeholder="Örn: Deniz"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E7DACD] text-sm focus:outline-none focus:border-[#FF6B4A]"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-[#5C4D44] block mb-1">
                Yaşın
              </label>
              <input
                type="number"
                value={profile.age}
                onChange={(e) =>
                  setProfile((p) => ({ ...p, age: e.target.value }))
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E7DACD] text-sm focus:outline-none focus:border-[#FF6B4A]"
              />
            </div>
          </div>

          {/* City */}
          <div>
            <label className="text-xs font-bold text-[#5C4D44] block mb-1">
              Şehir
            </label>
            <input
              type="text"
              value={profile.city}
              onChange={(e) =>
                setProfile((p) => ({ ...p, city: e.target.value }))
              }
              placeholder="İstanbul"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E7DACD] text-sm focus:outline-none focus:border-[#FF6B4A]"
            />
          </div>

          {/* Gender */}
          <div>
            <label className="text-xs font-bold text-[#5C4D44] block mb-1.5">
              Cinsiyetini seç
            </label>
            <div className="grid grid-cols-2 gap-2">
              {GENDER_OPTIONS.map((option) => {
                const selected = profile.gender === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() =>
                      setProfile((p) => ({ ...p, gender: option }))
                    }
                    className={`px-3 py-2.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                      selected
                        ? 'bg-[#231B17] text-white border-[#231B17] shadow-xs'
                        : 'bg-white text-[#5C4D44] border-[#E7DACD] hover:border-[#FF6B4A]'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Match Preference */}
          <div>
            <label className="text-xs font-bold text-[#5C4D44] block mb-1.5">
              Kimlerle eşleşmek istersin?
            </label>
            <div className="grid grid-cols-3 gap-2">
              {MATCH_PREFERENCE_OPTIONS.map((option) => {
                const selected = profile.matchPreference === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() =>
                      setProfile((p) => ({ ...p, matchPreference: option }))
                    }
                    className={`px-3 py-2.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                      selected
                        ? 'bg-[#FF6B4A] text-white border-[#FF6B4A] shadow-xs'
                        : 'bg-white text-[#5C4D44] border-[#E7DACD] hover:border-[#FF6B4A]'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="text-xs font-bold text-[#5C4D44] flex items-center justify-between mb-1">
              <span>E-posta</span>
              <span className="text-[10px] text-[#8A786D]">Yalnızca sana özel</span>
            </label>
            <input
              type="email"
              value={profile.email}
              onChange={(e) =>
                setProfile((p) => ({ ...p, email: e.target.value }))
              }
              placeholder="ornek@mail.com"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E7DACD] text-sm focus:outline-none focus:border-[#FF6B4A]"
            />
          </div>

          {/* Short Bio */}
          <div>
            <label className="text-xs font-bold text-[#5C4D44] block mb-1">
              Kısa notun
            </label>
            <textarea
              rows={2}
              value={profile.bio}
              onChange={(e) =>
                setProfile((p) => ({ ...p, bio: e.target.value }))
              }
              placeholder="Sepetime bakınca beni hemen tanırsın..."
              className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E7DACD] text-sm resize-none focus:outline-none focus:border-[#FF6B4A]"
            />
          </div>
        </div>

        <div className="p-5 border-t border-[#F2E8DF] bg-[#FFFDF9]">
          <button
            disabled={!canContinue}
            onClick={() => setStep(1)}
            className={`w-full py-3.5 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition ${
              canContinue
                ? 'bg-[#FF6B4A] hover:bg-[#F25A38] text-white shadow-md shadow-[#FF6B4A]/20 cursor-pointer'
                : 'bg-[#EDE3D9] text-[#A8978A] cursor-not-allowed'
            }`}
          >
            <span>Sepetini Oluştur</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  // Steps 1..4: 4 Basket Product Slots
  const slotIndex = step - 1;
  const slot = BASKET_SLOTS[slotIndex];
  const currentItem = basket[slotIndex];
  const canProceed = currentItem.name.trim().length >= 2;

  const handleNext = () => {
    setShowSuggestions(false);
    if (step < 4) {
      setStep(step + 1);
    } else {
      const finalBasket = basket.map((item, idx) => ({
        ...item,
        image:
          item.image || FALLBACK_SLOT_IMAGES[BASKET_SLOTS[idx].id] || '',
      }));
      onComplete({
        ...profile,
        name: profile.name.trim() || 'Sen',
        age: profile.age || '25',
        gender: profile.gender || 'Belirtmek istemiyorum',
        matchPreference: profile.matchPreference || 'Herkes',
        email: profile.email.trim() || 'gizli@sepette.app',
        bio:
          profile.bio.trim() ||
          'Sepetimdeki 4 ürün beni anlatıyor. Eşleşince tanışalım!',
        avatar: profile.avatar || DEMO_PROFILE.avatar,
        basket: finalBasket,
      });
    }
  };

  return (
    <div
      className="flex flex-col h-full bg-[#FFFDF9] animate-pop-in"
      key={slot.id}
    >
      {/* Top Bar + Progress (No Percentage) */}
      <div className="px-5 pt-5 pb-3 border-b border-[#F2E8DF]">
        <div className="flex items-center justify-between mb-3">
          <button
            onClick={() => {
              setShowSuggestions(false);
              setStep(step - 1);
            }}
            className="w-9 h-9 rounded-full bg-[#F6EFE8] flex items-center justify-center text-[#5C4D44] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-1.5">
            <ShoppingBag className="w-4 h-4 text-[#FF6B4A]" />
            <span className="text-xs font-bold text-[#231B17]">
              Sepet Ürünü {step} / 4
            </span>
          </div>
          <div className="w-9" />
        </div>

        <div className="flex gap-1.5">
          {BASKET_SLOTS.map((s, idx) => (
            <div
              key={s.id}
              className="h-1.5 flex-1 rounded-full transition-all duration-300"
              style={{
                backgroundColor: idx <= slotIndex ? slot.accent : '#EDE3D9',
              }}
            />
          ))}
        </div>
      </div>

      {/* Form Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-5 py-4 space-y-4">
        <div
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold"
          style={{ backgroundColor: slot.softBg, color: slot.accent }}
        >
          <span>{slot.emoji}</span>
          <span>{slot.badge}</span>
        </div>

        <div>
          <h2 className="font-display text-2xl font-extrabold text-[#231B17] leading-tight">
            {slot.title}
          </h2>
          <p className="text-xs text-[#7A6A60] mt-1">{slot.subtitle}</p>
        </div>

        {/* Photo Upload (No Quick Sample Chips) */}
        <div>
          <label className="text-xs font-bold text-[#5C4D44] block mb-1.5">
            Ürün Fotoğrafı
          </label>
          <div
            onClick={() => fileInputRef.current?.click()}
            className="relative h-38 w-full rounded-2xl border-2 border-dashed border-[#DFCBB9] bg-[#FAF4EE] overflow-hidden flex flex-col items-center justify-center cursor-pointer hover:border-[#FF6B4A] transition"
          >
            {currentItem.image ? (
              <>
                <img
                  src={currentItem.image}
                  alt={currentItem.name || slot.badge}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-2.5 right-2.5 px-3 py-1.5 rounded-full bg-black/65 text-white text-[11px] font-semibold flex items-center gap-1.5 backdrop-blur-xs">
                  <Camera className="w-3.5 h-3.5" />
                  <span>Değiştir</span>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center text-center px-4">
                <div className="w-11 h-11 rounded-2xl bg-white shadow-xs flex items-center justify-center text-[#FF6B4A] mb-2">
                  <Upload className="w-5 h-5" />
                </div>
                <p className="text-xs font-bold text-[#3B2E27]">
                  Fotoğraf yüklemek için dokun
                </p>
                <p className="text-[11px] text-[#8A786D] mt-0.5">
                  Galerinden ürününü seçebilirsin
                </p>
              </div>
            )}
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleProductImageUpload(slotIndex, e)}
          />
        </div>

        {/* Product Name Autocomplete Search Input */}
        <div className="relative">
          <label className="text-xs font-bold text-[#5C4D44] block mb-1.5">
            Ürün Adı *
          </label>
          <div className="relative">
            <Search className="w-4 h-4 text-[#9A887C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={currentItem.name}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 160)}
              onChange={(e) => {
                updateBasketItem(slotIndex, 'name', e.target.value);
                setShowSuggestions(true);
              }}
              placeholder="Ürün ara veya adını yaz..."
              className="w-full pl-10 pr-3.5 py-3 rounded-xl bg-white border border-[#E7DACD] text-sm focus:outline-none focus:border-[#FF6B4A]"
            />
          </div>

          {showSuggestions && filteredSuggestions.length > 0 && (
            <div className="absolute left-0 right-0 mt-1.5 z-20 rounded-2xl bg-white border border-[#E7DACD] shadow-xl overflow-hidden max-h-48 overflow-y-auto no-scrollbar">
              {filteredSuggestions.map((suggestion) => (
                <button
                  key={suggestion.name}
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    updateBasketItem(slotIndex, 'name', suggestion.name);
                    updateBasketItem(slotIndex, 'category', suggestion.category);
                    setShowSuggestions(false);
                  }}
                  className="w-full px-3.5 py-2.5 text-left hover:bg-[#FFF6F2] transition flex items-center justify-between gap-2 border-b border-[#F6EFE8] last:border-b-0 cursor-pointer"
                >
                  <span className="text-xs font-bold text-[#231B17] truncate">
                    {suggestion.name}
                  </span>
                  <span className="text-[10px] font-semibold text-[#8A786D] shrink-0">
                    {suggestion.category}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Category Pills */}
        <div>
          <label className="text-xs font-bold text-[#5C4D44] block mb-1.5">
            Kategori
          </label>
          <div className="flex flex-wrap gap-1.5">
            {PRODUCT_CATEGORIES.map((cat) => {
              const selected = currentItem.category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => updateBasketItem(slotIndex, 'category', cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                    selected
                      ? 'bg-[#231B17] text-white shadow-xs'
                      : 'bg-[#F6EFE8] text-[#6B5B51] hover:bg-[#EDE2D7]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Personal Note */}
        <div>
          <label className="text-xs font-bold text-[#5C4D44] block mb-1.5">
            Bu ürün hakkında küçük bir not
          </label>
          <textarea
            rows={2}
            value={currentItem.note}
            onChange={(e) => updateBasketItem(slotIndex, 'note', e.target.value)}
            placeholder={slot.notePlaceholder}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E7DACD] text-sm resize-none focus:outline-none focus:border-[#FF6B4A]"
          />
        </div>
      </div>

      <div className="p-5 border-t border-[#F2E8DF] bg-[#FFFDF9]">
        <button
          disabled={!canProceed}
          onClick={handleNext}
          className={`w-full py-3.5 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition ${
            canProceed
              ? 'bg-[#FF6B4A] hover:bg-[#F25A38] text-white shadow-md shadow-[#FF6B4A]/20 cursor-pointer'
              : 'bg-[#EDE3D9] text-[#A8978A] cursor-not-allowed'
          }`}
        >
          <span>
            {step < 4 ? 'Sepete Ekle & Devam Et' : 'Sepetimi Tamamla & Keşfet'}
          </span>
          {step < 4 ? (
            <ArrowRight className="w-4 h-4" />
          ) : (
            <Check className="w-4 h-4" />
          )}
        </button>
      </div>
    </div>
  );
}
