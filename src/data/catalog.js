// TELLME public catalogue and SELLING prices (MAD).
// Production costs are private business data: never put them in this repository.
// To change a price: edit TIERS below, commit, push. The site rebuilds itself.

export const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'];

// Quantity tiers: [minimum quantity, price per piece in MAD]
export const TIERS = {
  tee:  [[1, 150], [2, 125], [5, 105], [10, 90], [25, 85], [50, 80]],
  hood: [[1, 250], [2, 230], [5, 210], [10, 180], [25, 170], [50, 160]],
  tote: [[1, 50], [2, 45], [5, 42], [10, 40], [25, 37], [50, 35]],
  set: null,        // price pending: not published until the owner approves it
  sweat: null,      // price pending
};

export const SHIPPING = { agadir: 10, morocco: 35 }; // MAD, cash on delivery

export const COLORS = {
  white: '#f5f2ec', black: '#171717', yellow: '#efe39f', pink: '#e9a9b8',
  burgundy: '#6b2131', brown: '#4a2f24', green: '#1f4a33', natural: '#e3d8c4',
};

export const TYPES = {
  tee:  { colors: ['white', 'black', 'yellow', 'pink', 'burgundy'], sizes: true, spec: { fr: ['100% coton', '⁦270 GSM⁩', 'Impression DTF devant et dos incluse'], ar: ['قطن ⁦100%⁩', '⁦270 GSM⁩', 'طباعة DTF في الأمام والخلف مدمجة'], en: ['100% cotton', '⁦270 GSM⁩', 'Front and back DTF print included'] } },
  hood: { colors: ['white', 'black', 'pink', 'burgundy', 'brown', 'green'], sizes: true, spec: { fr: ['Tissu turc', 'Molleton invisible', '⁦320 GSM⁩', 'Anti-bouloches'], ar: ['ثوب تركي', 'مولطون أنفيزيبل', '⁦320 GSM⁩', 'ما كيتحببش'], en: ['Turkish fabric', 'Invisible fleece', '⁦320 GSM⁩', 'Anti-pilling'] } },
  set:  { colors: ['pink', 'black', 'white', 'burgundy', 'brown'], sizes: true, spec: { fr: ['Hoodie + pantalon baggy assortis', 'Tissu turc, ⁦320 GSM⁩ (hoodie)'], ar: ['هودي + سروال باجي متناسقين', 'ثوب تركي، ⁦320 GSM⁩ (الهودي)'], en: ['Matching hoodie + baggy pants', 'Turkish fabric, ⁦320 GSM⁩ (hoodie)'] } },
  tote: { colors: ['natural'], sizes: false, spec: { fr: ['Toile de coton naturelle', 'Impression DTF'], ar: ['قماش قطني طبيعي', 'طباعة DTF'], en: ['Natural cotton canvas', 'DTF print'] } },
};

export const TYPE_NAME = {
  fr: { tee: 'T-shirt', hood: 'Hoodie', set: 'Ensemble', tote: 'Tote bag' },
  ar: { tee: 'تيشيرت', hood: 'هودي', set: 'طقم', tote: 'كيس قماش' },
  en: { tee: 'T-shirt', hood: 'Hoodie', set: 'Set', tote: 'Tote bag' },
};
export const COLLECTION = {
  fr: { tee: 'T-shirts', hood: 'Hoodies', set: 'Ensembles', tote: 'Accessoires' },
  ar: { tee: 'تيشيرتات', hood: 'هوديات', set: 'أطقم', tote: 'إكسسوارات' },
  en: { tee: 'T-shirts', hood: 'Hoodies', set: 'Sets', tote: 'Accessories' },
};
export const COLOR_NAME = {
  fr: { white: 'Blanc', black: 'Noir', yellow: 'Jaune', pink: 'Rose', burgundy: 'Bordeaux', brown: 'Marron', green: 'Vert', natural: 'Naturel' },
  ar: { white: 'أبيض', black: 'أسود', yellow: 'أصفر', pink: 'وردي', burgundy: 'عنابي', brown: 'بني', green: 'أخضر', natural: 'طبيعي' },
  en: { white: 'White', black: 'Black', yellow: 'Yellow', pink: 'Pink', burgundy: 'Burgundy', brown: 'Brown', green: 'Green', natural: 'Natural' },
};

// images: [file, colour shown] — real TELLME photos only
export const PRODUCTS = [
  { id: 'imi-ouaddar-tee', type: 'tee', name: 'Imi Ouaddar — Small Village, Big Waves', images: [['tee-imi-white', 'white'], ['tee-imi-shop', 'white']],
    d: { fr: "Le village d'Imi Ouaddar, ses palmiers et ses vagues, en grand au dos. Petit logo devant.", ar: 'قرية إيمي ودار، النخيل والأمواج، تصميم كبير في الظهر ولوغو صغير في الأمام.', en: 'The village of Imi Ouaddar, its palms and waves, large on the back. Small logo on the front.' } },
  { id: 'taghazout-skate-crew-tee', type: 'tee', name: 'Taghazout Skate Crew', images: [['tee-taghazout-yellow', 'yellow'], ['tee-taghazout-black', 'black']],
    d: { fr: "Un hommage aux skateurs de Taghazout : coucher de soleil, bowl et « Good times on four wheels ».", ar: 'تحية لسكيترز تغازوت: غروب الشمس، السكيت بارك و«Good times on four wheels».', en: 'A tribute to the Taghazout skate crew: sunset, bowl and "Good times on four wheels".' } },
  { id: 'imi-ouaddar-surf-hoodie', type: 'hood', name: 'Imi Ouaddar — Surf Morocco', images: [['hood-imi-surf-brown', 'brown']],
    d: { fr: 'Un surfeur, le soleil et les palmiers en ligne claire sur un hoodie marron profond.', ar: 'سورفر، الشمس والنخيل بخط فاتح على هودي بني غامق.', en: 'A surfer, the sun and palms in a clean line on a deep brown hoodie.' } },
  { id: 'butterflies-and-flowers-hoodie', type: 'hood', name: 'Butterflies and Flowers', images: [['hood-butterfly-burgundy', 'burgundy'], ['hood-butterfly-green', 'green'], ['hood-butterfly-black', 'black'], ['hood-butterfly-brown', 'brown'], ['hood-butterfly-pink', 'pink'], ['hood-butterfly-white', 'white']],
    d: { fr: 'Un papillon mi-fleurs, mi-ailes. Doux et élégant, en six couleurs.', ar: 'فراشة نصها ورود ونصها جناح. ناعمة وأنيقة، بستة ألوان.', en: 'A butterfly, half flowers, half wings. Soft and elegant, in six colours.' } },
  { id: 'cherry-blossom-hoodie', type: 'hood', name: 'Cherry Blossom', images: [['hood-cherry-black', 'black'], ['hood-cherry-white', 'white']],
    d: { fr: 'Branche de cerisier sous la lune au dos, fleurs sur la manche.', ar: 'غصن الكرز تحت القمر في الظهر، والورود على الكم.', en: 'A cherry branch under the moon on the back, blossoms down the sleeve.' } },
  { id: 'good-vibes-set', type: 'set', name: 'Good Vibes', images: [['set-goodvibes-pink-beach', 'pink'], ['set-goodvibes-pink', 'pink']],
    d: { fr: 'Ensemble hoodie et pantalon baggy rose, motif sur la poitrine, la manche et la jambe.', ar: 'طقم هودي وسروال باجي وردي، تصميم في الصدر والكم والرجل.', en: 'Pink hoodie and baggy pants set, print on the chest, sleeve and leg.' } },
  { id: 'queen-set', type: 'set', name: 'Queen', images: [['set-queen-pink', 'pink']],
    d: { fr: 'Ensemble rose avec nœud et inscription « Queen ».', ar: 'طقم وردي بفيونكة وكتابة «Queen».', en: 'Pink set with a bow and "Queen" lettering.' } },
  { id: 'golden-butterfly-set', type: 'set', name: 'Golden Butterfly', images: [['set-butterfly-black', 'black']],
    d: { fr: 'Ensemble noir, papillon et fleurs dorés devant et sur la jambe.', ar: 'طقم أسود، فراشة وورود ذهبية في الأمام وعلى الرجل.', en: 'Black set, golden butterfly and flowers on the front and leg.' } },
  { id: 'imi-ouaddar-palms-tote', type: 'tote', name: 'Imi Ouaddar — Palms', images: [['tote-palms', 'natural'], ['life-palms', 'natural']],
    d: { fr: '« Small Village, Big Waves, Good Vibes. » Le sac de plage du village.', ar: '«Small Village, Big Waves, Good Vibes». كيس البحر ديال القرية.', en: '"Small Village, Big Waves, Good Vibes." The village beach bag.' } },
  { id: 'imi-ouaddar-tajine-tote', type: 'tote', name: 'Imi Ouaddar — Tajine', images: [['tote-tajine', 'natural']],
    d: { fr: 'Un tajine qui s’ouvre sur la mer, les vagues et le coucher de soleil.', ar: 'طاجين كيتحل على البحر والأمواج وغروب الشمس.', en: 'A tajine opening onto the sea, the waves and the sunset.' } },
  { id: 'greetings-from-morocco-tote', type: 'tote', name: 'Greetings from Morocco', images: [['tote-morocco', 'natural']],
    d: { fr: 'Chefchaouen, Marrakech, le désert et le thé, réunis sur un sac.', ar: 'شفشاون، مراكش، الصحرا والأتاي، فكيس واحد.', en: 'Chefchaouen, Marrakech, the desert and tea, on one bag.' } },
  { id: 'your-word-lamp-tote', type: 'tote', name: 'Your Word Is a Lamp', images: [['tote-lamp', 'natural']],
    d: { fr: 'Lanterne et livre ouvert, illustration aquarelle aux tons chauds.', ar: 'فانوس وكتاب محلول، رسم أكواريل بألوان دافئة.', en: 'A lantern and an open book, a warm watercolour illustration.' } },
];

export function unitPrice(type, qty) {
  const t = TIERS[type]; if (!t) return null;
  let p = t[0][1]; for (const [min, price] of t) if (qty >= min) p = price; return p;
}
export function tierLabel(tiers, i) {
  const min = tiers[i][0], next = tiers[i + 1]?.[0];
  return next ? (next - 1 === min ? `${min}` : `${min}–${next - 1}`) : `${min}+`;
}
export const fmt = (n) => '\u2066' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' DH\u2069';
export const minPrice = (type) => TIERS[type] ? TIERS[type][TIERS[type].length - 1][1] : null;
export const img = (f) => `/img/${f}.webp`;


// Hanger rack. For each colour: rail = side view on the rail, front / back = views in the product stage.
// Cut-outs (transparent WebP) live in /img/cut/. Missing views fall back to the ones available.
export const RACK = [
  { id: 'butterflies-and-flowers-hoodie', views: { burgundy: { front: 'hood-butterfly-burgundy' }, green: { front: 'hood-butterfly-green' }, black: { front: 'hood-butterfly-black' }, brown: { front: 'hood-butterfly-brown' }, pink: { front: 'hood-butterfly-pink' }, white: { front: 'hood-butterfly-white' } } },
  { id: 'cherry-blossom-hoodie', views: { black: { back: 'hood-cherry-black' }, white: { back: 'hood-cherry-white' } } },
  { id: 'imi-ouaddar-surf-hoodie', views: { brown: { front: 'hood-imi-surf-brown' } } },
  { id: 'imi-ouaddar-tee', views: { white: { back: 'tee-imi-white' } } },
  { id: 'taghazout-skate-crew-tee', views: { yellow: { back: 'tee-taghazout-yellow' } } },
];
