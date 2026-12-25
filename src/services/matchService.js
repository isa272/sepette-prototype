import { SERVER_USERS } from '../data/mockData';

export const CURRENT_USER_ID = 'current_user';

const nowTime = () =>
  new Date().toLocaleTimeString('tr-TR', {
    hour: '2-digit',
    minute: '2-digit',
  });

/**
 * 1. Keşfet Sepet Projeksiyonu
 * Gerçek ad, e-posta, iletişim bilgileri, avatar veya bio ASLA dönmez.
 * Yalnızca sıcak sepet başlığı ve 4 ürün döner.
 */
export function getPublicBaskets() {
  return SERVER_USERS.map((u) => ({
    basketId: u.basketId,
    basketTitle: u.basketTitle,
    vibeTag: u.vibeTag,
    basket: u.basket,
  }));
}

/**
 * Yalnızca kullanıcının paylaşmayı seçtiği güvenli profil alanlarını projekte eder.
 * privateAccount (realName, email vb.) hiçbir koşulda dışarı verilmez.
 */
function projectSharedProfile(userRecord) {
  return {
    id: userRecord.id,
    displayName: userRecord.sharedProfile.displayName,
    age: userRecord.sharedProfile.age,
    city: userRecord.sharedProfile.city,
    bio: userRecord.sharedProfile.bio,
    avatar: userRecord.sharedProfile.avatar,
    basket: userRecord.basket,
  };
}

/**
 * 2. Güvenli Eşleşme Doğrulaması
 * İstemci tek taraflı sahte eşleşme üretemez; yalnızca iki tarafın da
 * beğenisi varsa karşılıklı doğrulanmış eşleşme kaydı oluşturulur.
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
        text: 'Karşılıklı eşleştik! Sepetindeki ürünleri çok beğendim 😊',
        time: nowTime(),
      });
    }

    return {
      status: 'matched',
      match: {
        id: `match_${Date.now()}`,
        participants: [CURRENT_USER_ID, targetUser.id],
        verifiedMutual: true,
        verifiedAt: new Date().toISOString(),
        otherUserId: targetUser.id,
        profile: projectSharedProfile(targetUser),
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
      vibeTag: targetUser.vibeTag,
      product: product || targetUser.basket[0],
      note: note.trim() || 'Sepetini beğendi',
      sentAt: nowTime(),
    },
  };
}

/**
 * 3. Profil Erişim Kontrolü
 * Yalnızca profil sahibi veya doğrulanmış karşılıklı eşleşmedeki kişi erişebilir.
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
 * 4. Mesaj Erişim Kontrolü
 * Yalnızca doğrulanmış eşleşmedeki iki katılımcı okuyup yazabilir.
 */
export function canAccessMatchMessages({ viewerId, match }) {
  if (!match || !match.verifiedMutual) return false;
  return (
    Array.isArray(match.participants) && match.participants.includes(viewerId)
  );
}
