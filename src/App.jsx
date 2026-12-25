import React, { useState } from 'react';
import {
  Compass,
  MessageCircle,
  ShoppingBag,
  Sparkles,
  Heart,
} from 'lucide-react';
import OnboardingFlow from './components/OnboardingFlow';
import DiscoverView from './components/DiscoverView';
import ChatView from './components/ChatView';
import ProfileView from './components/ProfileView';
import { MOCK_PROFILES, INITIAL_MATCHES } from './data/mockData';

const AUTO_REPLIES = [
  'Bunu fark etmene çok sevindim! Senin sepetinde en çok ne dikkat çekiyor? 😄',
  'Haha evet, o ürün olmadan günüm gerçekten eksik kalıyor. Bir kahvede konuşalım mı?',
  'İyi yakaladın! İlk buluşmada yanıma getireyim istersen ✨',
];

export default function App() {
  const [userProfile, setUserProfile] = useState(null);
  const [activeTab, setActiveTab] = useState('discover'); // 'discover' | 'chat' | 'profile'
  const [currentIndex, setCurrentIndex] = useState(0);
  const [matches, setMatches] = useState(INITIAL_MATCHES);
  const [activeMatchId, setActiveMatchId] = useState(null);
  const [matchPopup, setMatchPopup] = useState(null);

  const nowTime = () => {
    const d = new Date();
    return d.toLocaleTimeString('tr-TR', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handlePass = () => {
    setCurrentIndex((i) => i + 1);
  };

  const handleLike = (profile) => {
    const exists = matches.some((m) => m.profile.id === profile.id);
    if (!exists) {
      const newMatch = {
        id: `m_${Date.now()}`,
        profile,
        startedFromProduct: profile.basket[0],
        unread: true,
        messages: [
          {
            id: `msg_${Date.now()}`,
            sender: 'them',
            text: `Sepetini çok beğendim! ${profile.basket[0]?.name} ortak noktamız olabilir mi? 😊`,
            time: nowTime(),
          },
        ],
      };
      setMatches((prev) => [newMatch, ...prev]);
      setMatchPopup(newMatch);
    }
    setCurrentIndex((i) => i + 1);
  };

  const handleStartProductChat = (profile, product, text) => {
    const existing = matches.find((m) => m.profile.id === profile.id);
    let targetMatchId;

    if (existing) {
      targetMatchId = existing.id;
      setMatches((prev) =>
        prev.map((m) =>
          m.id === existing.id
            ? {
                ...m,
                startedFromProduct: product,
                messages: [
                  ...m.messages,
                  { id: `msg_${Date.now()}`, sender: 'me', text, time: nowTime() },
                ],
              }
            : m
        )
      );
    } else {
      targetMatchId = `m_${Date.now()}`;
      const newMatch = {
        id: targetMatchId,
        profile,
        startedFromProduct: product,
        unread: false,
        messages: [
          { id: `msg_${Date.now()}`, sender: 'me', text, time: nowTime() },
        ],
      };
      setMatches((prev) => [newMatch, ...prev]);
      setCurrentIndex((i) => i + 1);
    }

    setActiveTab('chat');
    setActiveMatchId(targetMatchId);
    scheduleAutoReply(targetMatchId);
  };

  const scheduleAutoReply = (matchId) => {
    setTimeout(() => {
      const reply =
        AUTO_REPLIES[Math.floor(Math.random() * AUTO_REPLIES.length)];
      setMatches((prev) =>
        prev.map((m) =>
          m.id === matchId
            ? {
                ...m,
                messages: [
                  ...m.messages,
                  {
                    id: `reply_${Date.now()}`,
                    sender: 'them',
                    text: reply,
                    time: nowTime(),
                  },
                ],
              }
            : m
        )
      );
    }, 1100);
  };

  const handleSendMessage = (matchId, text) => {
    setMatches((prev) =>
      prev.map((m) =>
        m.id === matchId
          ? {
              ...m,
              unread: false,
              messages: [
                ...m.messages,
                { id: `msg_${Date.now()}`, sender: 'me', text, time: nowTime() },
              ],
            }
          : m
      )
    );
    scheduleAutoReply(matchId);
  };

  const handleSelectMatch = (matchId) => {
    setActiveMatchId(matchId);
    if (matchId) {
      setMatches((prev) =>
        prev.map((m) => (m.id === matchId ? { ...m, unread: false } : m))
      );
    }
  };

  const unreadCount = matches.filter((m) => m.unread).length;

  return (
    <div className="min-h-screen w-full flex items-center justify-center sm:py-6 sm:px-4">
      {/* Mobile App Shell */}
      <div className="relative w-full h-screen sm:h-[820px] sm:max-h-[92vh] sm:max-w-[400px] bg-[#FFFDF9] sm:rounded-[40px] sm:shadow-[0_24px_70px_-15px_rgba(65,38,24,0.22)] sm:border-[6px] sm:border-[#231B17] overflow-hidden flex flex-col">
        {/* Top App Bar (only after onboarding, hidden inside active chat room) */}
        {userProfile && !(activeTab === 'chat' && activeMatchId) && (
          <header className="px-5 pt-4 pb-2.5 bg-[#FFFDF9] border-b border-[#F2E8DF] flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-[#FF6B4A] text-white flex items-center justify-center shadow-xs">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <span className="font-display text-xl font-bold text-[#231B17] tracking-tight">
                Sepette
              </span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FAF2EA] text-[11px] font-bold text-[#6B5B51]">
              <Sparkles className="w-3 h-3 text-[#FF6B4A]" />
              <span>4 Ürün Modu</span>
            </div>
          </header>
        )}

        {/* Main Viewport */}
        <main className="flex-1 min-h-0 relative overflow-hidden">
          {!userProfile ? (
            <OnboardingFlow
              onComplete={(profileData) => {
                setUserProfile(profileData);
                setActiveTab('discover');
              }}
            />
          ) : activeTab === 'discover' ? (
            <DiscoverView
              profiles={MOCK_PROFILES}
              currentIndex={currentIndex}
              onPass={handlePass}
              onLike={handleLike}
              onStartProductChat={handleStartProductChat}
              onResetDeck={() => setCurrentIndex(0)}
            />
          ) : activeTab === 'chat' ? (
            <ChatView
              matches={matches}
              activeMatchId={activeMatchId}
              onSelectMatch={handleSelectMatch}
              onSendMessage={handleSendMessage}
            />
          ) : (
            <ProfileView
              userProfile={userProfile}
              onRestartOnboarding={() => {
                setUserProfile(null);
                setActiveMatchId(null);
              }}
            />
          )}
        </main>

        {/* Bottom Navigation Bar */}
        {userProfile && !(activeTab === 'chat' && activeMatchId) && (
          <nav className="px-6 py-2.5 bg-white border-t border-[#F2E8DF] flex items-center justify-around shrink-0">
            <button
              onClick={() => setActiveTab('discover')}
              className={`flex flex-col items-center gap-1 px-3 py-1 rounded-xl transition cursor-pointer ${
                activeTab === 'discover'
                  ? 'text-[#FF6B4A]'
                  : 'text-[#9A887C] hover:text-[#5C4D44]'
              }`}
            >
              <Compass className="w-5 h-5" />
              <span className="text-[10px] font-bold">Keşfet</span>
            </button>

            <button
              onClick={() => setActiveTab('chat')}
              className={`relative flex flex-col items-center gap-1 px-3 py-1 rounded-xl transition cursor-pointer ${
                activeTab === 'chat'
                  ? 'text-[#FF6B4A]'
                  : 'text-[#9A887C] hover:text-[#5C4D44]'
              }`}
            >
              <MessageCircle className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-0.5 right-2 w-4 h-4 rounded-full bg-[#FF6B4A] text-white text-[9px] font-extrabold flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
              <span className="text-[10px] font-bold">Sohbetler</span>
            </button>

            <button
              onClick={() => setActiveTab('profile')}
              className={`flex flex-col items-center gap-1 px-3 py-1 rounded-xl transition cursor-pointer ${
                activeTab === 'profile'
                  ? 'text-[#FF6B4A]'
                  : 'text-[#9A887C] hover:text-[#5C4D44]'
              }`}
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="text-[10px] font-bold">Sepetim</span>
            </button>
          </nav>
        )}

        {/* Match Celebration Overlay */}
        {matchPopup && (
          <div className="absolute inset-0 z-40 bg-[#231B17]/70 backdrop-blur-xs flex items-center justify-center p-6">
            <div className="w-full bg-[#FFFDF9] rounded-[32px] p-6 text-center shadow-2xl animate-pop-in">
              <div className="flex items-center justify-center -space-x-3 mb-4">
                <img
                  src={userProfile?.avatar}
                  alt="Sen"
                  className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-md"
                />
                <div className="w-10 h-10 rounded-full bg-[#FF6B4A] text-white flex items-center justify-center z-10 shadow-md">
                  <Heart className="w-5 h-5 fill-white" />
                </div>
                <img
                  src={matchPopup.profile.avatar}
                  alt={matchPopup.profile.name}
                  className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-md"
                />
              </div>

              <span className="inline-block px-3 py-1 rounded-full bg-[#FFF1EC] text-[#FF6B4A] text-[11px] font-extrabold uppercase tracking-wider">
                Sepetler Eşleşti!
              </span>
              <h3 className="font-display text-2xl font-bold text-[#231B17] mt-2">
                {matchPopup.profile.name} ile eşleştin
              </h3>
              <p className="text-xs text-[#7A6A60] mt-1.5 leading-relaxed">
                Sepetinizdeki ürünler birbirini tamamladı. Hemen ilk mesajı
                atabilirsin!
              </p>

              <div className="mt-5 space-y-2">
                <button
                  onClick={() => {
                    const id = matchPopup.id;
                    setMatchPopup(null);
                    setActiveTab('chat');
                    handleSelectMatch(id);
                  }}
                  className="w-full py-3.5 rounded-2xl bg-[#FF6B4A] hover:bg-[#F25A38] text-white font-bold text-xs shadow-md shadow-[#FF6B4A]/20 cursor-pointer transition"
                >
                  Sohbete Başla
                </button>
                <button
                  onClick={() => setMatchPopup(null)}
                  className="w-full py-2.5 rounded-2xl text-xs font-bold text-[#7A6A60] hover:bg-[#F6EFE8] cursor-pointer transition"
                >
                  Keşfetmeye Devam Et
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
