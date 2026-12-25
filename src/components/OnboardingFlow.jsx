import React, { useState, useRef, useMemo } from 'react';
import {
  ShoppingBag,
  ArrowRight,
  ArrowLeft,
  Camera,
  Check,
  Search,
  Plus,
  X,
  Pencil,
  Upload,
  Sparkles,
  Heart,
  MessageCircle,
} from 'lucide-react';
import {
  PRODUCT_CATEGORIES,
  SELECTABLE_CATEGORIES,
  GENDER_OPTIONS,
  MATCH_PREFERENCE_OPTIONS,
  CATALOG_PRODUCTS,
  DEFAULT_MANUAL_PRODUCT_IMAGE,
} from '../data/mockData';

const DEMO_PROFILE = {
  displayName: 'deniz.k',
  age: '26',
  city: 'İstanbul',
  gender: 'Belirtmek istemiyorum',
  matchPreference: 'Herkes',
  bio: 'İyi kahve, tasarım detayları ve spontane hafta sonu planları.',
  avatar:
    'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80',
  basket: [
    {
      id: 'cat_v60',
      name: 'V60 Filtre Kahve Dripper',
      category: 'Kahve & Gurme',
      note: 'Sabahları bu olmadan güne başlayamıyorum.',
      image: CATALOG_PRODUCTS[0].image,
    },
    {
      id: 'cat_headphones',
      name: 'Sony WH-1000XM5 Kulaklık',
      category: 'Teknoloji & Ses',
      note: 'Şehirde yürürken kendi dünyamı kuruyorum.',
      image: CATALOG_PRODUCTS[4].image,
    },
    {
      id: 'cat_analog',
      name: '35mm Analog Kamera',
      category: 'Sanat & Kitap',
      note: 'Hafta sonları yeni sokaklar keşfetmek en büyük keyfim.',
      image: CATALOG_PRODUCTS[6].image,
    },
    {
      id: 'cat_perfume',
      name: 'Niş Odunsu Parfüm',
      category: 'Bakım & Parfüm',
      note: 'Son haftalarda elimden düşmüyor.',
      image: CATALOG_PRODUCTS[13].image,
    },
  ],
};

export default function OnboardingFlow({
  onComplete,
  initialProfile = null,
  initialStep = -1,
  onCancelEdit = null,
}) {
  // step: -1 = welcome, 0 = profile, 1 = 4-product basket builder
  const [step, setStep] = useState(initialStep);
  const [profile, setProfile] = useState(
    initialProfile || {
      displayName: '',
      age: '25',
      city: 'İstanbul',
      gender: '',
      matchPreference: 'Herkes',
      bio: '',
      avatar: '',
    }
  );
  const [selectedBasket, setSelectedBasket] = useState(
    initialProfile?.basket || []
  );

  // Basket builder states
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Tümü');
  const [showAutocomplete, setShowAutocomplete] = useState(false);
  const [limitHint, setLimitHint] = useState(false);

  // Manual add / edit modal state
  const [editingItem, setEditingItem] = useState(null); // { mode: 'add' | 'edit', index?: number, name, category, note, image }

  const avatarInputRef = useRef(null);
  const manualPhotoRef = useRef(null);

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setProfile((prev) => ({ ...prev, avatar: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleManualPhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setEditingItem((prev) => (prev ? { ...prev, image: reader.result } : null));
    };
    reader.readAsDataURL(file);
  };

  const filteredCatalog = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase('tr-TR');
    return CATALOG_PRODUCTS.filter((item) => {
      const matchesCat =
        activeCategory === 'Tümü' || item.category === activeCategory;
      const matchesQuery =
        !q ||
        item.name.toLocaleLowerCase('tr-TR').includes(q) ||
        item.category.toLocaleLowerCase('tr-TR').includes(q);
      return matchesCat && matchesQuery;
    });
  }, [searchQuery, activeCategory]);

  const autocompleteSuggestions = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase('tr-TR');
    if (!q) return [];
    return CATALOG_PRODUCTS.filter(
      (item) =>
        item.name.toLocaleLowerCase('tr-TR').includes(q) ||
        item.category.toLocaleLowerCase('tr-TR').includes(q)
    ).slice(0, 5);
  }, [searchQuery]);

  const isInBasket = (catalogItem) =>
    selectedBasket.some(
      (b) =>
        b.id === catalogItem.id ||
        b.name.toLocaleLowerCase('tr-TR') ===
          catalogItem.name.toLocaleLowerCase('tr-TR')
    );

  const handleToggleCatalogItem = (item) => {
    if (isInBasket(item)) {
      setSelectedBasket((prev) =>
        prev.filter(
          (b) =>
            b.id !== item.id &&
            b.name.toLocaleLowerCase('tr-TR') !==
              item.name.toLocaleLowerCase('tr-TR')
        )
      );
      setLimitHint(false);
      return;
    }

    if (selectedBasket.length >= 4) {
      setLimitHint(true);
      setTimeout(() => setLimitHint(false), 2400);
      return;
    }

    setSelectedBasket((prev) => [
      ...prev,
      {
        id: item.id,
        name: item.name,
        category: item.category,
        note: '',
        image: item.image,
      },
    ]);
    setSearchQuery('');
    setShowAutocomplete(false);
  };

  const handleRemoveBasketIndex = (index) => {
    setSelectedBasket((prev) => prev.filter((_, i) => i !== index));
    setLimitHint(false);
  };

  const openManualAddModal = (prefillName = '') => {
    if (selectedBasket.length >= 4) {
      setLimitHint(true);
      setTimeout(() => setLimitHint(false), 2400);
      return;
    }
    setShowAutocomplete(false);
    setEditingItem({
      mode: 'add',
      name: prefillName.trim(),
      category: activeCategory === 'Tümü' ? '' : activeCategory,
      note: '',
      image: '',
    });
  };

  const openEditModal = (index) => {
    const item = selectedBasket[index];
    if (!item) return;
    setEditingItem({
      mode: 'edit',
      index,
      name: item.name,
      category: item.category || '',
      note: item.note || '',
      image: item.image || '',
    });
  };

  const handleSaveEditingItem = () => {
    if (!editingItem || editingItem.name.trim().length < 2) return;

    const prepared = {
      id:
        editingItem.mode === 'edit'
          ? selectedBasket[editingItem.index].id
          : `custom_${Date.now()}`,
      name: editingItem.name.trim(),
      category: editingItem.category || 'Kişisel Seçim',
      note: editingItem.note.trim(),
      image: editingItem.image || DEFAULT_MANUAL_PRODUCT_IMAGE,
    };

    if (editingItem.mode === 'edit') {
      setSelectedBasket((prev) =>
        prev.map((item, idx) => (idx === editingItem.index ? prepared : item))
      );
    } else {
      if (selectedBasket.length >= 4) return;
      setSelectedBasket((prev) => [...prev, prepared]);
      setSearchQuery('');
    }
    setEditingItem(null);
  };

  const handleFinish = () => {
    if (selectedBasket.length !== 4) return;
    onComplete({
      ...profile,
      displayName: profile.displayName.trim() || 'sen',
      age: profile.age || '25',
      city: profile.city.trim() || 'İstanbul',
      gender: profile.gender || 'Belirtmek istemiyorum',
      matchPreference: profile.matchPreference || 'Herkes',
      bio:
        profile.bio.trim() ||
        'Seçtiğim 4 ürün beni anlatıyor. Eşleşince tanışalım!',
      avatar: profile.avatar || DEMO_PROFILE.avatar,
      basket: selectedBasket,
    });
  };

  // ==========================================
  // STEP -1: WELCOME SCREEN
  // ==========================================
  if (step === -1) {
    return (
      <div className="flex flex-col h-full bg-gradient-to-b from-[#FFF8F2] via-[#FFFDF9] to-[#FDEEE6] px-6 pt-10 pb-7 justify-between animate-pop-in">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#FF6B4A] text-white flex items-center justify-center shadow-lg shadow-[#FF6B4A]/25">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#231B17]">
              Sepette
            </h1>
          </div>

          <p className="mt-6 text-[24px] leading-[1.25] font-extrabold text-[#231B17]">
            Seni anlatan <span className="text-[#FF6B4A]">4 ürünü</span> seç,
            <br />
            sepetinle eşleş.
          </p>

          <p className="mt-3 text-sm leading-relaxed text-[#7A6A60]">
            Uzun profiller yerine seçtiğin dört ürünle tanış. Başkalarının
            sepetlerini keşfet, ortak zevkleri yakala.
          </p>

          {/* 3 Simple Steps */}
          <div className="mt-7 space-y-3">
            <div className="p-3.5 rounded-2xl bg-white/90 border border-[#EFE3D8] flex items-center gap-3.5 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-[#FFF1EC] text-[#FF6B4A] flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-extrabold text-[#231B17]">
                  1. Dört ürününü sepetine ekle
                </p>
                <p className="text-[11px] text-[#7A6A60] mt-0.5">
                  Önerilerden seç veya kendi ürününü ekle.
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/90 border border-[#EFE3D8] flex items-center gap-3.5 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-[#FEF5E7] text-[#D97706] flex items-center justify-center shrink-0">
                <Heart className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-extrabold text-[#231B17]">
                  2. Sepetleri keşfet ve beğen
                </p>
                <p className="text-[11px] text-[#7A6A60] mt-0.5">
                  İlgini çeken ürüne kısa bir not bırakabilirsin.
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/90 border border-[#EFE3D8] flex items-center gap-3.5 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-[#EAF7F1] text-[#2E9E72] flex items-center justify-center shrink-0">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-extrabold text-[#231B17]">
                  3. Karşılıklı eşleşince sohbet başlasın
                </p>
                <p className="text-[11px] text-[#7A6A60] mt-0.5">
                  Profil ve sohbet yalnızca karşılıklı eşleşmede açılır.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-2.5 pt-4">
          <button
            onClick={() => setStep(0)}
            className="w-full py-4 rounded-2xl bg-[#FF6B4A] hover:bg-[#F25A38] active:scale-[0.98] transition text-white font-bold text-sm shadow-lg shadow-[#FF6B4A]/25 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Başla</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => onComplete(DEMO_PROFILE)}
            className="w-full py-3 rounded-2xl bg-white/80 hover:bg-white border border-[#E8D9CC] text-[#6B5B51] font-semibold text-xs transition cursor-pointer"
          >
            Demo Sepetiyle Hemen Keşfet
          </button>
        </div>
      </div>
    );
  }

  // ==========================================
  // STEP 0: PROFILE SCREEN
  // ==========================================
  if (step === 0) {
    const canContinue = profile.displayName.trim().length >= 2;
    return (
      <div className="flex flex-col h-full bg-[#FFFDF9] animate-pop-in">
        {/* Top Bar */}
        <div className="px-5 pt-5 pb-3 flex items-center justify-between border-b border-[#F2E8DF]">
          <button
            onClick={() => (onCancelEdit ? onCancelEdit() : setStep(-1))}
            className="w-9 h-9 rounded-full bg-[#F6EFE8] flex items-center justify-center text-[#5C4D44] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <span className="text-sm font-extrabold text-[#231B17]">Profil</span>
          <span className="text-[11px] font-bold text-[#9A887C]">1 / 2</span>
        </div>

        {/* Form Body */}
        <div className="flex-1 overflow-y-auto no-scrollbar px-5 py-5 space-y-5">
          {/* Avatar */}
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
                    Ekle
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
            <div>
              <p className="text-sm font-bold text-[#231B17]">
                Profil fotoğrafı
              </p>
              <p className="text-[11px] text-[#8A786D] mt-0.5">
                İsteğe bağlı olarak galerinden seçebilirsin.
              </p>
            </div>
          </div>

          {/* Display Name (Nickname / Username) */}
          <div>
            <label className="text-xs font-bold text-[#5C4D44] block mb-1.5">
              Takma adın veya kullanıcı adın *
            </label>
            <input
              type="text"
              value={profile.displayName}
              onChange={(e) =>
                setProfile((p) => ({ ...p, displayName: e.target.value }))
              }
              placeholder="Örn: deniz.k"
              className="w-full px-3.5 py-3 rounded-xl bg-white border border-[#E7DACD] text-sm focus:outline-none focus:border-[#FF6B4A]"
            />
            <p className="text-[11px] text-[#8A786D] mt-1">
              Gerçek adını paylaşmak zorunda değilsin.
            </p>
          </div>

          {/* Age & City */}
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-xs font-bold text-[#5C4D44] block mb-1.5">
                Yaşın
              </label>
              <input
                type="number"
                value={profile.age}
                onChange={(e) =>
                  setProfile((p) => ({ ...p, age: e.target.value }))
                }
                className="w-full px-3.5 py-3 rounded-xl bg-white border border-[#E7DACD] text-sm focus:outline-none focus:border-[#FF6B4A]"
              />
            </div>
            <div className="col-span-2">
              <label className="text-xs font-bold text-[#5C4D44] block mb-1.5">
                Şehir
              </label>
              <input
                type="text"
                value={profile.city}
                onChange={(e) =>
                  setProfile((p) => ({ ...p, city: e.target.value }))
                }
                placeholder="İstanbul"
                className="w-full px-3.5 py-3 rounded-xl bg-white border border-[#E7DACD] text-sm focus:outline-none focus:border-[#FF6B4A]"
              />
            </div>
          </div>

          {/* Gender */}
          <div>
            <label className="text-xs font-bold text-[#5C4D44] block mb-2">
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
            <label className="text-xs font-bold text-[#5C4D44] block mb-2">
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

          {/* Short Bio */}
          <div>
            <label className="text-xs font-bold text-[#5C4D44] block mb-1.5">
              Kısa notun (isteğe bağlı)
            </label>
            <textarea
              rows={2}
              value={profile.bio}
              onChange={(e) =>
                setProfile((p) => ({ ...p, bio: e.target.value }))
              }
              placeholder="Kendinle ilgili paylaşmak istediğin kısa bir not..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E7DACD] text-sm resize-none focus:outline-none focus:border-[#FF6B4A]"
            />
          </div>
        </div>

        {/* Footer CTA */}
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
            <span>Sepetini oluştur</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  // ==========================================
  // STEP 1: UNIFIED 4-PRODUCT BASKET BUILDER
  // ==========================================
  const remainingCount = 4 - selectedBasket.length;

  return (
    <div className="relative flex flex-col h-full bg-[#FFFDF9] animate-pop-in">
      {/* Header */}
      <div className="px-5 pt-5 pb-3 border-b border-[#F2E8DF] flex items-center justify-between shrink-0">
        <button
          onClick={() => (onCancelEdit ? onCancelEdit() : setStep(0))}
          className="w-9 h-9 rounded-full bg-[#F6EFE8] flex items-center justify-center text-[#5C4D44] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="text-center">
          <h2 className="text-sm font-extrabold text-[#231B17]">
            Sepetini oluştur
          </h2>
          <p className="text-[11px] font-semibold text-[#8A786D]">
            {selectedBasket.length} / 4 ürün seçildi
          </p>
        </div>
        <span className="text-[11px] font-bold text-[#9A887C]">2 / 2</span>
      </div>

      {/* Selected 4-Slot Visual Tray */}
      <div className="px-4 pt-3 pb-3 bg-[#FAF4EE] border-b border-[#EFE3D8] shrink-0">
        <div className="grid grid-cols-4 gap-2">
          {[0, 1, 2, 3].map((slotIdx) => {
            const item = selectedBasket[slotIdx];
            if (item) {
              return (
                <div
                  key={item.id + slotIdx}
                  className="relative rounded-2xl bg-white border border-[#E7DACD] p-1.5 shadow-xs group"
                >
                  <button
                    type="button"
                    onClick={() => handleRemoveBasketIndex(slotIdx)}
                    aria-label="Ürünü kaldır"
                    className="absolute -top-1.5 -right-1.5 z-10 w-5 h-5 rounded-full bg-[#231B17] text-white flex items-center justify-center shadow-xs hover:bg-[#D64545] transition cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>

                  <button
                    type="button"
                    onClick={() => openEditModal(slotIdx)}
                    className="w-full text-left cursor-pointer"
                  >
                    <div className="relative h-14 w-full rounded-xl overflow-hidden bg-[#F6EFE8]">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-white/90 text-[#231B17] flex items-center justify-center shadow-xs">
                        <Pencil className="w-2.5 h-2.5" />
                      </span>
                    </div>
                    <p className="mt-1 text-[10px] font-bold text-[#231B17] truncate">
                      {item.name}
                    </p>
                  </button>
                </div>
              );
            }

            return (
              <button
                key={`empty_${slotIdx}`}
                type="button"
                onClick={() => openManualAddModal('')}
                className="h-[82px] rounded-2xl border-2 border-dashed border-[#DFCBB9] bg-white/60 hover:border-[#FF6B4A] flex flex-col items-center justify-center gap-1 text-[#9A887C] hover:text-[#FF6B4A] transition cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span className="text-[10px] font-bold">{slotIdx + 1}. Ürün</span>
              </button>
            );
          })}
        </div>

        {limitHint && (
          <p className="mt-2 text-[11px] font-bold text-[#C94F32] text-center animate-pop-in">
            Sepetin 4 ürünle dolu! Değiştirmek için yukarıdan bir ürünü silebilirsin.
          </p>
        )}
      </div>

      {/* Search + Category Filters + Catalog Grid */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-3.5 space-y-3">
        {/* Search Input with Autocomplete */}
        <div className="relative">
          <Search className="w-4 h-4 text-[#9A887C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onFocus={() => setShowAutocomplete(true)}
            onBlur={() => setTimeout(() => setShowAutocomplete(false), 160)}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowAutocomplete(true);
            }}
            placeholder="Ürün ara veya adını yaz..."
            className="w-full pl-10 pr-9 py-3 rounded-2xl bg-white border border-[#E7DACD] text-sm focus:outline-none focus:border-[#FF6B4A]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-[#F3EAE1] text-[#6B5B51] flex items-center justify-center cursor-pointer"
            >
              <X className="w-3 h-3" />
            </button>
          )}

          {/* Autocomplete Dropdown */}
          {showAutocomplete && searchQuery.trim().length > 0 && (
            <div className="absolute left-0 right-0 mt-1.5 z-20 rounded-2xl bg-white border border-[#E7DACD] shadow-xl overflow-hidden">
              {autocompleteSuggestions.map((item) => {
                const selected = isInBasket(item);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      handleToggleCatalogItem(item);
                    }}
                    className="w-full px-3.5 py-2.5 text-left hover:bg-[#FFF6F2] transition flex items-center justify-between gap-2 border-b border-[#F6EFE8] cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-8 h-8 rounded-lg object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#231B17] truncate">
                          {item.name}
                        </p>
                        <p className="text-[10px] text-[#8A786D]">
                          {item.category}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                        selected
                          ? 'bg-[#EAF7F1] text-[#216E50]'
                          : 'bg-[#FFF1EC] text-[#FF6B4A]'
                      }`}
                    >
                      {selected ? 'Sepette' : '+ Ekle'}
                    </span>
                  </button>
                );
              })}

              {/* Manual Add Option directly inside autocomplete */}
              <button
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  openManualAddModal(searchQuery);
                }}
                className="w-full px-3.5 py-3 text-left bg-[#FFF8F4] hover:bg-[#FFF1EC] transition flex items-center gap-2 text-xs font-bold text-[#FF6B4A] cursor-pointer"
              >
                <Plus className="w-4 h-4 shrink-0" />
                <span className="truncate">
                  “{searchQuery.trim()}” ürününü manuel ekle
                </span>
              </button>
            </div>
          )}
        </div>

        {/* Category Filter Pills (Optional, not forced) */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {PRODUCT_CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold shrink-0 transition cursor-pointer ${
                  active
                    ? 'bg-[#231B17] text-white shadow-xs'
                    : 'bg-[#F3EAE1] text-[#6B5B51] hover:bg-[#E9DDD1]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Product Suggestions Grid */}
        {filteredCatalog.length > 0 ? (
          <div className="grid grid-cols-2 gap-2.5 pb-2">
            {filteredCatalog.map((item) => {
              const selected = isInBasket(item);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleToggleCatalogItem(item)}
                  className={`text-left rounded-2xl p-2 border transition cursor-pointer flex flex-col justify-between ${
                    selected
                      ? 'bg-[#FFF6F2] border-[#FF6B4A] shadow-xs'
                      : 'bg-white border-[#EFE3D8] hover:border-[#DFCBB9]'
                  }`}
                >
                  <div>
                    <div className="relative h-28 w-full rounded-xl overflow-hidden bg-[#F6EFE8]">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                      <span
                        className={`absolute top-2 right-2 w-6 h-6 rounded-full flex items-center justify-center shadow-xs transition ${
                          selected
                            ? 'bg-[#FF6B4A] text-white'
                            : 'bg-white/90 text-[#231B17]'
                        }`}
                      >
                        {selected ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          <Plus className="w-3.5 h-3.5" />
                        )}
                      </span>
                    </div>
                    <p className="mt-2 text-xs font-bold text-[#231B17] leading-snug line-clamp-2">
                      {item.name}
                    </p>
                  </div>
                  <p className="mt-1 text-[10px] font-semibold text-[#8A786D]">
                    {item.category}
                  </p>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="py-8 px-4 text-center rounded-2xl bg-white border border-[#EFE3D8]">
            <p className="text-sm font-bold text-[#231B17]">
              Aradığın ürün listede yok
            </p>
            <p className="text-xs text-[#7A6A60] mt-1">
              İstersen kendi ürününü saniyeler içinde manuel ekleyebilirsin.
            </p>
            <button
              type="button"
              onClick={() => openManualAddModal(searchQuery)}
              className="mt-3.5 px-4 py-2.5 rounded-xl bg-[#FF6B4A] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer hover:bg-[#F25A38] transition"
            >
              <Plus className="w-4 h-4" />
              <span>“{searchQuery.trim()}” ürününü manuel ekle</span>
            </button>
          </div>
        )}

        {/* Always-available manual add shortcut */}
        {filteredCatalog.length > 0 && (
          <button
            type="button"
            onClick={() => openManualAddModal(searchQuery)}
            className="w-full py-3 rounded-2xl border border-dashed border-[#D9C4B0] bg-white/70 hover:border-[#FF6B4A] hover:text-[#FF6B4A] text-xs font-bold text-[#6B5B51] flex items-center justify-center gap-1.5 transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Listede yok mu? Kendi ürününü manuel ekle</span>
          </button>
        )}
      </div>

      {/* Sticky Footer CTA */}
      <div className="p-4 border-t border-[#F2E8DF] bg-[#FFFDF9] shrink-0">
        <button
          disabled={selectedBasket.length !== 4}
          onClick={handleFinish}
          className={`w-full py-3.5 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition ${
            selectedBasket.length === 4
              ? 'bg-[#FF6B4A] hover:bg-[#F25A38] text-white shadow-md shadow-[#FF6B4A]/25 cursor-pointer'
              : 'bg-[#EDE3D9] text-[#A8978A] cursor-not-allowed'
          }`}
        >
          {selectedBasket.length === 4 ? (
            <>
              <span>Sepetimi Tamamla & Keşfet</span>
              <Check className="w-4 h-4" />
            </>
          ) : (
            <span>Devam etmek için {remainingCount} ürün daha seç</span>
          )}
        </button>
      </div>

      {/* Manual Add / Edit Product Bottom Sheet */}
      {editingItem && (
        <div className="absolute inset-0 z-30 bg-black/45 backdrop-blur-[2px] flex items-end">
          <div className="w-full max-h-[88%] overflow-y-auto no-scrollbar bg-[#FFFDF9] rounded-t-[30px] p-5 shadow-2xl animate-pop-in space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-[#231B17]">
                {editingItem.mode === 'edit'
                  ? 'Ürünü Düzenle'
                  : 'Manuel Ürün Ekle'}
              </h3>
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="w-8 h-8 rounded-full bg-[#F6EFE8] flex items-center justify-center text-[#5C4D44] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Photo Upload */}
            <div
              onClick={() => manualPhotoRef.current?.click()}
              className="relative h-32 w-full rounded-2xl border-2 border-dashed border-[#DFCBB9] bg-[#FAF4EE] overflow-hidden flex flex-col items-center justify-center cursor-pointer hover:border-[#FF6B4A] transition"
            >
              {editingItem.image ? (
                <>
                  <img
                    src={editingItem.image}
                    alt={editingItem.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-2 right-2 px-2.5 py-1 rounded-full bg-black/65 text-white text-[10px] font-semibold flex items-center gap-1">
                    <Camera className="w-3 h-3" />
                    <span>Değiştir</span>
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center text-center px-4">
                  <Upload className="w-5 h-5 text-[#FF6B4A] mb-1.5" />
                  <p className="text-xs font-bold text-[#3B2E27]">
                    Ürün fotoğrafı ekle (isteğe bağlı)
                  </p>
                </div>
              )}
            </div>
            <input
              ref={manualPhotoRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleManualPhotoUpload}
            />

            {/* Name */}
            <div>
              <label className="text-xs font-bold text-[#5C4D44] block mb-1">
                Ürün Adı *
              </label>
              <input
                type="text"
                value={editingItem.name}
                onChange={(e) =>
                  setEditingItem((prev) => ({ ...prev, name: e.target.value }))
                }
                placeholder="Örn: El yapımı seramik kupa"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E7DACD] text-sm focus:outline-none focus:border-[#FF6B4A]"
              />
            </div>

            {/* Optional Category */}
            <div>
              <label className="text-xs font-bold text-[#5C4D44] block mb-1.5">
                Kategori (isteğe bağlı)
              </label>
              <div className="flex flex-wrap gap-1.5">
                {SELECTABLE_CATEGORIES.map((cat) => {
                  const selected = editingItem.category === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() =>
                        setEditingItem((prev) => ({
                          ...prev,
                          category: selected ? '' : cat,
                        }))
                      }
                      className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition cursor-pointer ${
                        selected
                          ? 'bg-[#231B17] text-white'
                          : 'bg-[#F3EAE1] text-[#6B5B51]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Note */}
            <div>
              <label className="text-xs font-bold text-[#5C4D44] block mb-1">
                Kısa notun (isteğe bağlı)
              </label>
              <textarea
                rows={2}
                value={editingItem.note}
                onChange={(e) =>
                  setEditingItem((prev) => ({ ...prev, note: e.target.value }))
                }
                placeholder="Bu ürün senin için neden özel?"
                className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E7DACD] text-sm resize-none focus:outline-none focus:border-[#FF6B4A]"
              />
            </div>

            <button
              type="button"
              disabled={editingItem.name.trim().length < 2}
              onClick={handleSaveEditingItem}
              className={`w-full py-3.5 rounded-2xl font-bold text-sm transition ${
                editingItem.name.trim().length >= 2
                  ? 'bg-[#FF6B4A] hover:bg-[#F25A38] text-white cursor-pointer'
                  : 'bg-[#EDE3D9] text-[#A8978A] cursor-not-allowed'
              }`}
            >
              {editingItem.mode === 'edit'
                ? 'Değişiklikleri Kaydet'
                : 'Sepete Ekle'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
