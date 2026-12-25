export const PRODUCT_CATEGORIES = [
  'Tümü',
  'Kahve & Gurme',
  'Teknoloji & Ses',
  'Sanat & Kitap',
  'Moda & Aksesuar',
  'Spor & Outdoor',
  'Bakım & Parfüm',
  'Ev & Yaşam',
  'Oyun & Koleksiyon',
];

export const SELECTABLE_CATEGORIES = PRODUCT_CATEGORIES.filter(
  (c) => c !== 'Tümü'
);

export const GENDER_OPTIONS = [
  'Kadın',
  'Erkek',
  'Non-binary',
  'Belirtmek istemiyorum',
];

export const MATCH_PREFERENCE_OPTIONS = ['Kadınlar', 'Erkekler', 'Herkes'];

export const CATALOG_PRODUCTS = [
  {
    id: 'cat_v60',
    name: 'V60 Filtre Kahve Dripper',
    category: 'Kahve & Gurme',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'cat_mokapot',
    name: 'Moka Pot Espresso Demleyici',
    category: 'Kahve & Gurme',
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'cat_matcha',
    name: 'Matcha Çırpma Seti',
    category: 'Kahve & Gurme',
    image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'cat_castiron',
    name: 'Döküm Demir Tava',
    category: 'Kahve & Gurme',
    image: 'https://images.unsplash.com/photo-1584990347449-a42b3c253139?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'cat_headphones',
    name: 'Sony WH-1000XM5 Kulaklık',
    category: 'Teknoloji & Ses',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'cat_keyboard',
    name: 'Mekanik Klavye',
    category: 'Teknoloji & Ses',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'cat_analog',
    name: '35mm Analog Kamera',
    category: 'Sanat & Kitap',
    image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'cat_instax',
    name: 'Instax Mini Kamera',
    category: 'Sanat & Kitap',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'cat_sketchbook',
    name: 'Noktalı Eskiz Defteri',
    category: 'Sanat & Kitap',
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'cat_kindle',
    name: 'E-Kitap Okuyucu (Kindle)',
    category: 'Sanat & Kitap',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'cat_sunglasses',
    name: 'Vintage Güneş Gözlüğü',
    category: 'Moda & Aksesuar',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'cat_watch',
    name: 'Minimalist Kol Saati',
    category: 'Moda & Aksesuar',
    image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'cat_running',
    name: 'Maraton Koşu Ayakkabısı',
    category: 'Spor & Outdoor',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'cat_perfume',
    name: 'Niş Odunsu Parfüm',
    category: 'Bakım & Parfüm',
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'cat_thermos',
    name: 'Çelik Vakumlu Termos',
    category: 'Ev & Yaşam',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'cat_flowers',
    name: 'Kuru Çiçek Mini Buket',
    category: 'Ev & Yaşam',
    image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'cat_vinyl',
    name: 'Vintage Plak Koleksiyonu',
    category: 'Oyun & Koleksiyon',
    image: 'https://images.unsplash.com/photo-1603048588665-791ca8aea617?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'cat_cards',
    name: 'Sohbet Kart Oyunu',
    category: 'Oyun & Koleksiyon',
    image: 'https://images.unsplash.com/photo-1611996575749-79a3a250f948?auto=format&fit=crop&w=500&q=80',
  },
];

export const DEFAULT_MANUAL_PRODUCT_IMAGE =
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80';

/**
 * Veri Gizlilik Ayrımı:
 * - privateAccount: Gerçek ad, e-posta, iletişim bilgileri (ASLA başka kullanıcılara dönmez)
 * - sharedProfile: Kullanıcının paylaşmayı seçtiği takma ad/profil (YALNIZCA karşılıklı eşleşmede açılır)
 * - basket: Keşfette görünen 4 ürün
 */
export const SERVER_USERS = [
  {
    id: 'u_selin',
    basketId: 'b_1042',
    basketTitle: 'Kahve & Analog Sepeti',
    vibeTag: 'Sabah Rutini Sever',
    hasLikedCurrentUser: true,
    privateAccount: {
      realName: 'Selin Kaya',
      email: 'selin.kaya@example.com',
    },
    sharedProfile: {
      displayName: 'selin.k',
      age: 26,
      city: 'Kadıköy, İstanbul',
      bio: 'İyi kahve, ikinci el kitapçılar ve pazar sabahı sahil yürüyüşleri. Sepetimdeki her şeyin bir hikayesi var.',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    },
    basket: [
      {
        id: 'p1_1',
        name: 'Seramik V60 Dripper',
        category: 'Kahve & Gurme',
        note: 'Sabah 08:30 ritüelim. Çekirdek tartışmasına her zaman açığım.',
        image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80',
      },
      {
        id: 'p1_2',
        name: 'Gürültü Engelleyici Kulaklık',
        category: 'Teknoloji & Ses',
        note: 'Metrobüste kendi film müziğimi dinlemeden yapamam.',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
      },
      {
        id: 'p1_3',
        name: 'Olympus 35mm Analog Kamera',
        category: 'Sanat & Kitap',
        note: 'Her hafta sonu bir rulo film bitirip banyo sonucunu beklemek terapi gibi.',
        image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=600&q=80',
      },
      {
        id: 'p1_4',
        name: 'Niş Odunsu Parfüm',
        category: 'Bakım & Parfüm',
        note: 'Koku hafızasına çok inanıyorum, bu ara her gün bunu kullanıyorum.',
        image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=80',
      },
    ],
  },
  {
    id: 'u_mert',
    basketId: 'b_2087',
    basketTitle: 'Plak & Termos Sepeti',
    vibeTag: 'Müzik & Outdoor Ruhu',
    hasLikedCurrentUser: false,
    privateAccount: {
      realName: 'Mert Demir',
      email: 'mert.demir@example.com',
    },
    sharedProfile: {
      displayName: 'mert_d',
      age: 28,
      city: 'Beşiktaş, İstanbul',
      bio: 'Hafta içi tasarım, hafta sonu kamp ve plak dinleme. Sepetime bakıp beni 10 saniyede çözebilirsin.',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80',
    },
    basket: [
      {
        id: 'p2_1',
        name: 'Çelik Vakumlu Termos',
        category: 'Ev & Yaşam',
        note: 'İçinde kışın filtre kahve, yazın soğuk demleme mutlaka olur.',
        image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80',
      },
      {
        id: 'p2_2',
        name: 'Mekanik Klavye',
        category: 'Teknoloji & Ses',
        note: 'Yazarken o tok sesi duymadan odaklanamıyorum.',
        image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80',
      },
      {
        id: 'p2_3',
        name: 'Vintage Plak Koleksiyonu',
        category: 'Oyun & Koleksiyon',
        note: 'Cuma akşamları bir plak seçip yemek yapmak favori aktivitem.',
        image: 'https://images.unsplash.com/photo-1603048588665-791ca8aea617?auto=format&fit=crop&w=600&q=80',
      },
      {
        id: 'p2_4',
        name: 'Sohbet Kart Oyunu',
        category: 'Oyun & Koleksiyon',
        note: 'Arkadaş buluşmalarında son zamanlarda en çok güldüren oyun.',
        image: 'https://images.unsplash.com/photo-1611996575749-79a3a250f948?auto=format&fit=crop&w=600&q=80',
      },
    ],
  },
  {
    id: 'u_defne',
    basketId: 'b_3194',
    basketTitle: 'Eskiz & Koşu Sepeti',
    vibeTag: 'Estetik & Aktif Yaşam',
    hasLikedCurrentUser: true,
    privateAccount: {
      realName: 'Defne Arslan',
      email: 'defne.arslan@example.com',
    },
    sharedProfile: {
      displayName: 'defne.a',
      age: 25,
      city: 'Cihangir, İstanbul',
      bio: 'Seramik atölyeleri, gün batımında koşu ve spontane şehir dışı kaçamaklar.',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80',
    },
    basket: [
      {
        id: 'p3_1',
        name: 'Noktalı Eskiz Defteri',
        category: 'Sanat & Kitap',
        note: 'Kafede otururken bile bir şeyler çizmeden duramıyorum.',
        image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=600&q=80',
      },
      {
        id: 'p3_2',
        name: 'Vintage Güneş Gözlüğü',
        category: 'Moda & Aksesuar',
        note: 'Hava hafif kapalı olsa bile çantamda mutlaka vardır.',
        image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80',
      },
      {
        id: 'p3_3',
        name: 'Maraton Koşu Ayakkabısı',
        category: 'Spor & Outdoor',
        note: 'Bebek sahilinde 10K koşup sonra kruvasan yemek dengem.',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80',
      },
      {
        id: 'p3_4',
        name: 'Instax Mini Kamera',
        category: 'Sanat & Kitap',
        note: 'Güzel anlardan tek kare fiziksel fotoğraf bırakmayı çok seviyorum.',
        image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80',
      },
    ],
  },
  {
    id: 'u_kaan',
    basketId: 'b_4510',
    basketTitle: 'Moka Pot & Gurme Sepeti',
    vibeTag: 'Keyifli Mutfak & Kitap',
    hasLikedCurrentUser: false,
    privateAccount: {
      realName: 'Kaan Yılmaz',
      email: 'kaan.yilmaz@example.com',
    },
    sharedProfile: {
      displayName: 'kaan.y',
      age: 29,
      city: 'Moda, İstanbul',
      bio: 'İyi tasarım, acı sos koleksiyonu ve gece sineması. Sepetinde şaşırtıcı bir şey varsa hemen anlaşırız.',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
    },
    basket: [
      {
        id: 'p4_1',
        name: 'Moka Pot Espresso Demleyici',
        category: 'Kahve & Gurme',
        note: 'Ocaktan gelen o ses günün resmi başlangıcı.',
        image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=600&q=80',
      },
      {
        id: 'p4_2',
        name: 'E-Kitap Okuyucu (Kindle)',
        category: 'Sanat & Kitap',
        note: 'Vapurda, sırada, gece yatmadan… 300 kitap tek cepte.',
        image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
      },
      {
        id: 'p4_3',
        name: 'Döküm Demir Tava',
        category: 'Kahve & Gurme',
        note: 'Evde arkadaşlar için yeni tarifler denemek en sevdiğim terapi.',
        image: 'https://images.unsplash.com/photo-1584990347449-a42b3c253139?auto=format&fit=crop&w=600&q=80',
      },
      {
        id: 'p4_4',
        name: 'Kuru Çiçek Mini Buket',
        category: 'Ev & Yaşam',
        note: 'Çalışma masamda duruyor, evin havasını anında değiştiriyor.',
        image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=600&q=80',
      },
    ],
  },
];

// Başlangıçta zaten karşılıklı doğrulanmış 1 örnek eşleşme (yalnızca sharedProfile içerir)
export const INITIAL_VERIFIED_MATCHES = [
  {
    id: 'match_verified_1',
    participants: ['current_user', 'u_ece'],
    verifiedMutual: true,
    verifiedAt: '2026-12-25T18:10:00Z',
    otherUserId: 'u_ece',
    profile: {
      id: 'u_ece',
      displayName: 'ece.art',
      age: 27,
      city: 'Karaköy, İstanbul',
      bio: 'Kahveden matchaya geçiş yaptım, suluboya defterimi yanımdan ayırmam.',
      avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80',
      basket: [
        {
          id: 'p_ece_1',
          name: 'Matcha Çırpma Seti',
          category: 'Kahve & Gurme',
          note: 'Kahveden matchaya geçiş yaptım, geri dönemedim.',
          image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=600&q=80',
        },
        {
          id: 'p_ece_2',
          name: 'Küçük Suluboya Defteri',
          category: 'Sanat & Kitap',
          note: 'Kahve molalarında küçük eskizler çizmeyi seviyorum.',
          image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&q=80',
        },
      ],
    },
    startedFromProduct: {
      id: 'p_ece_1',
      name: 'Matcha Çırpma Seti',
      image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=600&q=80',
    },
    unread: true,
    messages: [
      {
        id: 'msg1',
        senderId: 'u_ece',
        sender: 'them',
        text: 'Sepetlerimiz eşleşti! Matcha mı yoksa hâlâ kahve tarafında mısın? 😄',
        time: '21:14',
      },
    ],
  },
];
