import { SERVER_USERS } from '../data/mockData';

export const CURRENT_USER_ID = 'current_user';

const nowTime = () =>
  new Date().toLocaleTimeString('tr-TR', {
    hour: '2-digit',
    minute: '2-digit',
  });

/**
 * 1. Anonim Sepet Projeksiyonu
 * Kişisel hiçbir veriyi (ad, e-posta, avatar, şehir, bio) içermez;
 * yalnızca ürünleri özetleyen sıcak sepet başlığı ve 4 ürünü döner.
 */
export function getPublicAnonymousBaskets() {
  return SERVER_USERS.map((u) => ({
    basketId: u.basketId,
    basketTitle: u.basketTitle,
    compatibilityTag: u.compatibilityTag,
    basket: u.basket,
  }));
}

/**
 * 4. Güvenli Eşleşme Doğrulaması
 */
export function submitBasketLike({ basketId, product = null, note = '' }) {
  const targetUser = SERVER_USERS.find((u) => u.basketId === basketId);
  if (!targetUser) {
    return { status: 'error', reason: 'Sepet bulunamadı.' };
  }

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

  return {
    status: 'pending',
    pendingLike: {
      id: `like_${Date.now()}`,
      basketId: targetUser.basketId,
      basketTitle: targetUser.basketTitle,
      compatibilityTag: targetUser.compatibilityTag,
      product: product || targetUser.basket[0],
      note: note.trim() || 'Sepetini beğendi',
      sentAt: nowTime(),
    },
  };
}

export function canAccessProfile({ viewerId, targetUserId, verifiedMatches }) {
  if (viewerId === targetUserId) return true;
  return verifiedMatches.some(
    (m) =>
      m.verifiedMutual &&
      m.participants.includes(viewerId) &&
      m.participants.includes(targetUserId)
  );
}

export function canAccessMatchMessages({ viewerId, match }) {
  if (!match || !match.verifiedMutual) return false;
  return (
    Array.isArray(match.participants) && match.participants.includes(viewerId)
  );
}
