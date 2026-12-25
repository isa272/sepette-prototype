export const BASKET_SLOTS = [
  {
    id: 'daily',
    badge: 'Günlük Hayatım',
    title: 'Günlük hayatını anlatan ürün',
    subtitle: 'Sıradan bir gününde elinin en çok gittiği o parça ne?',
    placeholder: 'Örn: Chemex filtre kahve demleyici',
    notePlaceholder: 'Sabahları bu olmadan konuşmaya başlamıyorum...',
    accent: '#FF6B4A',
    softBg: '#FFF1EC',
    emoji: '☀️',
  },
  {
    id: 'essential',
    badge: 'Asla Vazgeçemem',
    title: 'Asla vazgeçemediğin ürün',
    subtitle: 'Kaybolsa ertesi gün yenisini alacağın o vazgeçilmez.',
    placeholder: 'Örn: Sony WH-1000XM5 kulaklık',
    notePlaceholder: 'İstanbul gürültüsüne karşı tek kalkanım.',
    accent: '#D97706',
    softBg: '#FEF5E7',
    emoji: '🧡',
  },
  {
    id: 'hobby',
    badge: 'Hobim & Tutkum',
    title: 'Hobini temsil eden ürün',
    subtitle: 'Hafta sonu planını ele veren o eşya hangisi?',
    placeholder: 'Örn: Analog 35mm fotoğraf makinesi',
    notePlaceholder: 'Karaköy sokaklarında film bitirmek en büyük keyfim.',
    accent: '#2E9E72',
    softBg: '#EAF7F1',
    emoji: '🎨',
  },
  {
    id: 'first_date',
    badge: 'İlk Buluşma',
    title: 'İlk buluşmaya yanıma alacağım ürün',
    subtitle: 'Çantanda ya da cebinde ilk buluşmaya eşlik eden detay.',
    placeholder: 'Örn: Mini niş parfüm şişesi veya naneli şeker',
    notePlaceholder: 'İyi koku + yedek naneli şeker her şeyi kurtarır.',
    accent: '#9B5DE5',
    softBg: '#F4EEFC',
    emoji: '✨',
  },
];

export const PRODUCT_CATEGORIES = [
  'Kahve & Gurme',
  'Teknoloji & Ses',
  'Moda & Aksesuar',
  'Spor & Outdoor',
  'Sanat & Kitap',
  'Bakım & Parfüm',
  'Ev & Yaşam',
  'Oyun & Koleksiyon',
];

export const QUICK_SAMPLE_PHOTOS = {
  daily: [
    { label: 'V60 Kahve', url: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80' },
    { label: 'Termos', url: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80' },
    { label: 'Defter', url: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=600&q=80' },
  ],
  essential: [
    { label: 'Kulaklık', url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80' },
    { label: 'Güneş Gözlüğü', url: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80' },
    { label: 'Kindle / Kitap', url: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80' },
  ],
  hobby: [
    { label: 'Analog Kamera', url: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=600&q=80' },
    { label: 'Plak / Müzik', url: 'https://images.unsplash.com/photo-1603048588665-791ca8aea617?auto=format&fit=crop&w=600&q=80' },
    { label: 'Koşu Ayakkabısı', url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80' },
  ],
  first_date: [
    { label: 'Parfüm', url: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=80' },
    { label: 'Polaroid', url: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=600&q=80' },
    { label: 'Çiçek / Detay', url: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=600&q=80' },
  ],
};

// Sunucu tarafında saklandığı varsayılan tam kayıtlar.
// Keşfet ekranı bunlara doğrudan erişmez; yalnızca matchService üzerinden anonim sepet alır.
export const SERVER_USERS = [
  {
    id: 'u_selin',
    basketId: 'b_1042',
    anonymousCode: 'Sepet #1042',
    compatibilityTag: 'Kahve & Tasarım uyumu',
    // Sunucu tarafında bu kullanıcı seni önceden beğenmiş (karşılıklı eşleşme testi için)
    hasLikedCurrentUser: true,
    privateProfile: {
      name: 'Selin',
      age: 26,
      city: 'Kadıköy, İstanbul',
      job: 'Ürün Tasarımcısı',
      email: 'selin***@example.com',
      bio: 'İyi kahve, ikinci el kitapçılar ve pazar sabahı sahil yürüyüşleri. Sepetimdeki her şeyin bir hikayesi var.',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    },
    basket: [
      {
        slotId: 'daily',
        name: 'Seramik V60 Dripper',
        category: 'Kahve & Gurme',
        note: 'Sabah 08:30 ritüelim. Çekirdek tartışmasına her zaman açığım.',
        image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80',
      },
      {
        slotId: 'essential',
        name: 'Gürültü Engelleyici Kulaklık',
        category: 'Teknoloji & Ses',
        note: 'Metrobüste kendi film müziğimi dinlemeden yapamam.',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
      },
      {
        slotId: 'hobby',
        name: 'Olympus 35mm Analog Kamera',
        category: 'Sanat & Kitap',
        note: 'Her hafta sonu bir rulo film bitirip banyo sonucunu beklemek terapi gibi.',
        image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=600&q=80',
      },
      {
        slotId: 'first_date',
        name: 'Cep Boyu Odunsu Parfüm',
        category: 'Bakım & Parfüm',
        note: 'Koku hafızasına çok inanıyorum, ilk izlenim önemli.',
        image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=80',
      },
    ],
  },
  {
    id: 'u_mert',
    basketId: 'b_2087',
    anonymousCode: 'Sepet #2087',
    compatibilityTag: 'Müzik & Outdoor ruhu',
    // Henüz seni beğenmemiş: sen beğenirsen "Bekleyen İstek" olur, sahte eşleşme oluşmaz!
    hasLikedCurrentUser: false,
    privateProfile: {
      name: 'Mert',
      age: 28,
      city: 'Beşiktaş, İstanbul',
      job: 'Yazılım Geliştirici',
      email: 'mert***@example.com',
      bio: 'Hafta içi kod, hafta sonu kamp ve plak dinleme. Sepetime bakıp beni 10 saniyede çözebilirsin.',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80',
    },
    basket: [
      {
        slotId: 'daily',
        name: 'Çelik Vakumlu Termos',
        category: 'Ev & Yaşam',
        note: 'İçinde kışın filtre kahve, yazın soğuk demleme mutlaka olur.',
        image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80',
      },
      {
        slotId: 'essential',
        name: 'Mekanik Klavye (Brown Switch)',
        category: 'Teknoloji & Ses',
        note: 'Yazarken o tok sesi duymadan odaklanamıyorum.',
        image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80',
      },
      {
        slotId: 'hobby',
        name: 'Vintage Plak Koleksiyonu',
        category: 'Oyun & Koleksiyon',
        note: 'Cuma akşamları bir plak seçip yemek yapmak favori aktivitem.',
        image: 'https://images.unsplash.com/photo-1603048588665-791ca8aea617?auto=format&fit=crop&w=600&q=80',
      },
      {
        slotId: 'first_date',
        name: 'Mini Kart Oyunu (Sohbet Kartları)',
        category: 'Oyun & Koleksiyon',
        note: 'Sohbet tıkanırsa değil, daha da eğlenceli olsun diye cebimde taşırım.',
        image: 'https://images.unsplash.com/photo-1611996575749-79a3a250f948?auto=format&fit=crop&w=600&q=80',
      },
    ],
  },
  {
    id: 'u_defne',
    basketId: 'b_3194',
    anonymousCode: 'Sepet #3194',
    compatibilityTag: 'Estetik & Aktif yaşam',
    hasLikedCurrentUser: true,
    privateProfile: {
      name: 'Defne',
      age: 25,
      city: 'Cihangir, İstanbul',
      job: 'Mimar',
      email: 'defne***@example.com',
      bio: 'Seramik atölyeleri, gün batımında koşu ve spontane şehir dışı kaçamaklar.',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80',
    },
    basket: [
      {
        slotId: 'daily',
        name: 'Noktalı Eskiz Defteri',
        category: 'Sanat & Kitap',
        note: 'Kafede otururken bile bir şeyler çizmeden duramıyorum.',
        image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=600&q=80',
      },
      {
        slotId: 'essential',
        name: 'Vintage Güneş Gözlüğü',
        category: 'Moda & Aksesuar',
        note: 'Hava hafif kapalı olsa bile çantamda mutlaka vardır.',
        image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80',
      },
      {
        slotId: 'hobby',
        name: 'Maraton Koşu Ayakkabısı',
        category: 'Spor & Outdoor',
        note: 'Bebek sahilinde 10K koşup sonra kruvasan yemek dengem.',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80',
      },
      {
        slotId: 'first_date',
        name: 'Instax Mini Kamera',
        category: 'Sanat & Kitap',
        note: 'İlk buluşmadan tek kare anı bırakmayı çok seviyorum.',
        image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80',
      },
    ],
  },
  {
    id: 'u_kaan',
    basketId: 'b_4510',
    anonymousCode: 'Sepet #4510',
    compatibilityTag: 'Gurme & Yaratıcı',
    hasLikedCurrentUser: false,
    privateProfile: {
      name: 'Kaan',
      age: 29,
      city: 'Moda, İstanbul',
      job: 'Art Direktör',
      email: 'kaan***@example.com',
      bio: 'İyi tasarım, acı sos koleksiyonu ve gece sineması. Sepetinde şaşırtıcı bir şey varsa hemen anlaşırız.',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
    },
    basket: [
      {
        slotId: 'daily',
        name: 'Moka Pot Espresso Demleyici',
        category: 'Kahve & Gurme',
        note: 'Ocaktan gelen o ses günün resmi başlangıcı.',
        image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=600&q=80',
      },
      {
        slotId: 'essential',
        name: 'E-Kitap Okuyucu',
        category: 'Sanat & Kitap',
        note: 'Vapurda, sırada, gece yatmadan… 300 kitap tek cepte.',
        image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
      },
      {
        slotId: 'hobby',
        name: 'Döküm Demir Tava',
        category: 'Kahve & Gurme',
        note: 'Evde arkadaşlar için yeni tarifler denemek en sevdiğim terapi.',
        image: 'https://images.unsplash.com/photo-1584990347449-a42b3c253139?auto=format&fit=crop&w=600&q=80',
      },
      {
        slotId: 'first_date',
        name: 'Kuru Çiçek Mini Buket',
        category: 'Ev & Yaşam',
        note: 'Büyük jestlerden çok küçük ama düşünülmüş detaylara inanırım.',
        image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=600&q=80',
      },
    ],
  },
];

// Başlangıçta zaten karşılıklı doğrulanmış 1 örnek eşleşme
export const INITIAL_VERIFIED_MATCHES = [
  {
    id: 'match_verified_1',
    participants: ['current_user', 'u_ece'],
    verifiedMutual: true,
    verifiedAt: '2026-12-25T18:10:00Z',
    otherUserId: 'u_ece',
    // Profil yalnızca karşılıklı eşleşme doğrulandığı için erişilebilir
    profile: {
      id: 'u_ece',
      name: 'Ece',
      age: 27,
      city: 'Karaköy, İstanbul',
      job: 'İllüstratör',
      bio: 'Kahveden matchaya geçiş yaptım, suluboya defterimi yanımdan ayırmam.',
      avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80',
      basket: [
        {
          slotId: 'daily',
          name: 'Matcha Çırpma Seti',
          category: 'Kahve & Gurme',
          note: 'Kahveden matchaya geçiş yaptım, geri dönemedim.',
          image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=600&q=80',
        },
        {
          slotId: 'first_date',
          name: 'Küçük Suluboya Defteri',
          category: 'Sanat & Kitap',
          note: 'Buluşma güzel geçerse kahve fincanımızı çiziyorum.',
          image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&q=80',
        },
      ],
    },
    startedFromProduct: {
      slotId: 'daily',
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
