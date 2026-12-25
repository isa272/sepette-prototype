import React from 'react';
import { ShoppingBag, MapPin, Briefcase, RotateCcw } from 'lucide-react';
import { BASKET_SLOTS } from '../data/mockData';

export default function ProfileView({ userProfile, onRestartOnboarding }) {
  const slotMap = Object.fromEntries(BASKET_SLOTS.map((s) => [s.id, s]));

  return (
    <div className="h-full overflow-y-auto no-scrollbar bg-[#FFFDF9] px-4 pt-4 pb-8">
      {/* User Summary Card */}
      <div className="p-4 rounded-3xl bg-white border border-[#EFE3D8] shadow-xs flex items-center gap-3.5">
        <img
          src={userProfile.avatar}
          alt={userProfile.name}
          className="w-16 h-16 rounded-2xl object-cover border border-[#EFE3D8] shrink-0"
        />
        <div className="min-w-0 flex-1">
          <h2 className="font-display text-xl font-bold text-[#231B17]">
            {userProfile.name}, {userProfile.age}
          </h2>
          <div className="mt-1 flex flex-wrap gap-x-2.5 gap-y-0.5 text-[11px] text-[#7A6A60]">
            <span className="inline-flex items-center gap-1">
              <Briefcase className="w-3 h-3" />
              {userProfile.job}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {userProfile.city}
            </span>
          </div>
          <p className="mt-1.5 text-xs text-[#5C4D44] leading-snug">
            {userProfile.bio}
          </p>
        </div>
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
          onClick={onRestartOnboarding}
          className="inline-flex items-center gap-1 text-[11px] font-bold text-[#FF6B4A] hover:underline cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Sepeti Yeniden Kur</span>
        </button>
      </div>

      {/* 4 Product Cards */}
      <div className="space-y-3">
        {userProfile.basket.map((item) => {
          const slot = slotMap[item.slotId] || BASKET_SLOTS[0];
          return (
            <div
              key={item.slotId}
              className="rounded-2xl bg-white border border-[#EFE3D8] p-3 flex gap-3 shadow-xs"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 rounded-xl object-cover bg-[#F6EFE8] shrink-0"
              />
              <div className="min-w-0 flex-1">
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
                  <span className="text-[10px] font-semibold text-[#9A887C]">
                    {item.category}
                  </span>
                </div>
                <h4 className="mt-1 text-sm font-bold text-[#231B17]">
                  {item.name}
                </h4>
                {item.note && (
                  <p className="mt-0.5 text-xs text-[#6B5B51] line-clamp-2">
                    “{item.note}”
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
