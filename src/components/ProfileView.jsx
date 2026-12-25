import React from 'react';
import { ShoppingBag, MapPin, Pencil } from 'lucide-react';

export default function ProfileView({
  userProfile,
  onEditProfile,
  onEditBasket,
}) {
  return (
    <div className="h-full overflow-y-auto no-scrollbar bg-[#FFFDF9] px-4 pt-4 pb-8 animate-pop-in">
      {/* User Profile Card */}
      <div className="p-4 rounded-3xl bg-white border border-[#EFE3D8] shadow-xs">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <img
              src={userProfile.avatar}
              alt={userProfile.displayName}
              className="w-16 h-16 rounded-2xl object-cover border border-[#EFE3D8] shrink-0"
            />
            <div className="min-w-0">
              <h2 className="font-display text-xl font-extrabold text-[#231B17] truncate">
                {userProfile.displayName}, {userProfile.age}
              </h2>
              <div className="mt-1 flex flex-wrap gap-x-2 gap-y-0.5 text-[11px] text-[#7A6A60]">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {userProfile.city}
                </span>
                {userProfile.matchPreference && (
                  <span>· {userProfile.matchPreference}</span>
                )}
              </div>
            </div>
          </div>

          <button
            onClick={onEditProfile}
            className="w-8 h-8 rounded-full bg-[#FAF4EE] hover:bg-[#FFF1EC] text-[#5C4D44] hover:text-[#FF6B4A] flex items-center justify-center shrink-0 transition cursor-pointer"
            aria-label="Profili düzenle"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
        </div>

        {userProfile.bio && (
          <p className="mt-3 text-xs text-[#5C4D44] leading-relaxed bg-[#FAF4EE] p-3 rounded-2xl">
            {userProfile.bio}
          </p>
        )}
      </div>

      {/* Basket Header */}
      <div className="mt-5 mb-3 flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <ShoppingBag className="w-4 h-4 text-[#FF6B4A]" />
          <h3 className="text-sm font-extrabold text-[#231B17]">
            Sepetimdeki 4 Ürün
          </h3>
        </div>
        <button
          onClick={onEditBasket}
          className="inline-flex items-center gap-1 text-xs font-bold text-[#FF6B4A] hover:underline cursor-pointer"
        >
          <Pencil className="w-3 h-3" />
          <span>Sepeti Düzenle</span>
        </button>
      </div>

      {/* 4 Product Cards Grid */}
      <div className="grid grid-cols-2 gap-3">
        {userProfile.basket.map((item) => (
          <div
            key={item.id}
            className="rounded-3xl bg-white border border-[#EFE3D8] overflow-hidden shadow-xs flex flex-col"
          >
            <div className="relative h-32 w-full bg-[#F6EFE8]">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
              />
              {item.category && (
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-white/90 text-[10px] font-bold text-[#3B2E27]">
                  {item.category}
                </span>
              )}
            </div>
            <div className="p-3">
              <h4 className="text-xs font-extrabold text-[#231B17] leading-snug line-clamp-2">
                {item.name}
              </h4>
              {item.note && (
                <p className="mt-1 text-[11px] text-[#6B5B51] line-clamp-2">
                  “{item.note}”
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
