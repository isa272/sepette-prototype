import { SERVER_USERS } from '../data/mockData';

/**
 * Gizlilik & Eşleşme Erişim Kontrol Katmanı (Prototip Simülasyonu)
 *
 * Gerçek backend'de (ör. Supabase Postgres RLS + RPC fonksiyonu) bu kurallar
 * sunucu tarafında zorunlu tutulur:
 * 1. Sepetler: Yalnızca 4 ürün ve anonim sepet kodu döner; isim, e-posta, fotoğraf, bio gizlidir.
 * 2. Profiller: Yalnızca profil sahibi veya karşılıklı eşleşen kişi okuyabilir.
 * 3. Mesajlar: Yalnızca doğrulanmış eşleşmenin iki tarafı okuyabilir/yazabilir.
 * 4. Eşleşmeler: İstemci doğrudan eşleşme oluşturamaz; yalnızca iki taraf da beğeni gönderdiğinde
 *    sunucu işlemi (verifyAndCreateMutualMatch) karşılıklı eşleşme kaydı açar.
 */

export const CURRENT_USER_ID = 'current_user';

const nowTime = () =>
  new Date().toLocaleTimeString('tr-TR', {
    hour: '2-digit',
    minute: '2-digit',
  });

/**
 * 1. Anonim Sepet Projeksiyonu
 * Kişisel hiçbir veriyi (ad, e-posta, avatar, şehir, meslek, bio) içermez.
 */
export function getPublicAnonymousBaskets() {
  return SERVER_USERS.map((u) => ({
    basketId: u.basketId,
    anonymousCode: u.anonymousCode,
    compatibilityTag: u.compatibilityTag,
    basket: u.basket,
  }));
}

/**
 * 4. Güvenli Eşleşme Doğrulaması (Tek taraflı beğeni → Sunucu kontrolü)
 * Kullanıcı doğrudan "match" üretemez; sadece bir sepete beğeni/not gönderir.
 * Eğer sunucu tarafında karşı taraf da seni önceden beğendiyse karşılıklı eşleşme doğrulanır.
 */
export function submitBasketLike({ basketId, product = null, note = '' }) {
  const targetUser = SERVER_USERS.find((u) => u.basketId === basketId);
  if (!targetUser) {
    return { status: 'error', reason: 'Sepet bulunamadı.' };
  }

  // Sunucu tarafı karşılıklı beğeni doğrulaması
  if (targetUser.hasLikedCurrentUser) {
    const initialMessages = [];
    if (note.trim()) {
      initialMessages.push({
        id: `msg_${Date.now()}_me`,
        senderId: CURRENT_USER_ID,
        sender: 'me',
        text: note.trim(),
        time: nowTime(),
      });
    } else {
      initialMessages.push({
        id: `msg_${Date.now()}_them`,
        senderId: targetUser.id,
        sender: 'them',
        text: `Karşılıklı eşleştik! Sepetindeki ürünleri çok beğendim 😊`,
        time: nowTime(),
      });
    }

    // E-posta gibi tamamen özel alanlar eşleşen kişiye bile açılmaz
    const { email: _hiddenEmail, ...matchSafeProfile } =
      targetUser.privateProfile;

    return {
      status: 'matched',
      match: {
        id: `match_${Date.now()}`,
        participants: [CURRENT_USER_ID, targetUser.id],
        verifiedMutual: true,
        verifiedAt: new Date().toISOString(),
        otherUserId: targetUser.id,
        profile: {
          id: targetUser.id,
          ...matchSafeProfile,
          basket: targetUser.basket,
        },
        startedFromProduct: product || targetUser.basket[0],
        unread: !note.trim(),
        messages: initialMessages,
      },
    };
  }

  // Karşı taraf henüz beğenmediyse: profil ve mesajlaşma KİLİTLİ kalır!
  return {
    status: 'pending',
    pendingLike: {
      id: `like_${Date.now()}`,
      basketId: targetUser.basketId,
      anonymousCode: targetUser.anonymousCode,
      compatibilityTag: targetUser.compatibilityTag,
      product: product || targetUser.basket[0],
      note: note.trim() || 'Sepetini beğendi',
      sentAt: nowTime(),
    },
  };
}

/**
 * 2. Profil Erişim Kontrolü
 * Yalnızca profil sahibi veya doğrulanmış karşılıklı eşleşme varsa erişim verir.
 */
export function canAccessProfile({ viewerId, targetUserId, verifiedMatches }) {
  if (viewerId === targetUserId) return true;
  return verifiedMatches.some(
    (m) =>
      m.verifiedMutual &&
      m.participants.includes(viewerId) &&
      m.participants.includes(targetUserId)
  );
}

/**
 * 3. Mesaj Erişim Kontrolü
 * Yalnızca doğrulanmış eşleşmedeki iki katılımcı okuyabilir ve yazabilir.
 */
export function canAccessMatchMessages({ viewerId, match }) {
  if (!match || !match.verifiedMutual) return false;
  return (
    Array.isArray(match.participants) && match.participants.includes(viewerId)
  );
}
