// === 静室 — モックデータ ===

const HERO_IMG = "uploads/tayawee-supan-I8K-lIkvqYI-unsplash.jpg";

const IMG = {
  a: "uploads/pexels-huum-sauna-heaters-718199222-36420271.jpg",  // dark hex wall
  b: "uploads/pexels-huum-sauna-heaters-718199222-36077596.jpg",  // blue window
  c: "uploads/pexels-huum-sauna-heaters-718199222-36077608.jpg",  // löyly stones
  d: "uploads/pexels-fotografiagmazg-25084818.jpg",               // headrest single room
  e: "uploads/pexels-batuhan-kocabas-123879152-23330922.jpg",     // amber wood lit
  f: "uploads/pexels-hiroom-17227605.jpg",                        // pale wood
  g: HERO_IMG,                                                     // steam
  h: "uploads/pexels-batuhan-kocabas-123879152-23330922-1c1edb22.jpg", // amber two-tier benches
  i: "uploads/pexels-fotografiagmazg-25084818-250a2c19.jpg",      // twin lanterns headrests
  j: "uploads/lukas-kubica-oqDNoKPf4YM-unsplash.jpg",             // NARVI bucket detail
  k: "uploads/pexels-alex-tyson-919593032-19980238.jpg",          // stone wall + Harvia
  l: "uploads/pexels-artbovich-7587477.jpg",                      // pendant + cushions
  m: "uploads/pexels-artbovich-7587816.jpg"                       // modern stainless stove
};

const FEATURE_IMGS = [IMG.a, IMG.l, IMG.c, IMG.h];
const CARD_IMGS    = [IMG.a, IMG.d, IMG.b, IMG.e, IMG.h, IMG.l];
const DETAIL_IMGS  = [IMG.k, IMG.j, IMG.m, IMG.i, IMG.h];

const STORES = [
  { id: "kuro-an", name: "黒庵 — 麻布", nameEn: "Kuro-an Azabu", area: "東京 / 麻布", region: "tokyo-central", minPrice: 8800, rating: 4.92, reviews: 287, tags: ["都心の隠れ家", "深夜営業", "ロウリュ"], rooms: 4, sauna: { temp: "92°C", loyly: true, water: "16°C", outdoor: true, capacity: "1〜2名" }, blurb: "麻布の路地裏、地下一階。檜と備長炭に囲まれた、夜のための完全個室。", description: "都心の喧騒から地下へ降りる、十段の階段。扉を閉めれば、そこは漆黒の檜室。\n備長炭が湿度を整え、定刻に蒸気が満ちる。客室は四室のみ、すべて完全個室。\n深夜二時まで営業。出張帰りの一人時間に、選ばれてきた場所。", hours: "16:00 – 26:00", address: "東京都港区麻布十番 ◯-◯-◯", img: CARD_IMGS[0] },
  { id: "hakuro", name: "白露 — 銀座", nameEn: "Hakuro Ginza", area: "東京 / 銀座", region: "tokyo-central", minPrice: 12000, rating: 4.88, reviews: 412, tags: ["プレミアム", "デート可", "外気浴"], rooms: 6, sauna: { temp: "88°C", loyly: true, water: "14°C", outdoor: true, capacity: "1〜2名" }, blurb: "銀座七丁目、白漆喰の壁に湯気が滲む。空と外気浴のための高層個室。", hours: "12:00 – 24:00", address: "東京都中央区銀座 ◯-◯-◯", img: CARD_IMGS[1] },
  { id: "tsuki-no-ma", name: "月之間 — 京都", nameEn: "Tsuki-no-ma Kyoto", area: "京都 / 祇園", region: "kyoto", minPrice: 14500, rating: 4.95, reviews: 198, tags: ["記念日", "本格ロウリュ", "町家"], rooms: 3, sauna: { temp: "95°C", loyly: true, water: "15°C", outdoor: true, capacity: "1〜2名" }, blurb: "祇園の町家を改装。坪庭を望む完全個室、外気浴は苔のうえで。", hours: "14:00 – 24:00", address: "京都府京都市東山区 ◯-◯", img: CARD_IMGS[2] },
  { id: "yamizuki", name: "闇月 — 中目黒", nameEn: "Yamizuki Nakameguro", area: "東京 / 中目黒", region: "tokyo-west", minPrice: 9800, rating: 4.81, reviews: 356, tags: ["深夜営業", "アロマロウリュ"], rooms: 5, sauna: { temp: "90°C", loyly: true, water: "13°C", outdoor: false, capacity: "1〜3名" }, blurb: "目黒川を見下ろす倉庫改装。香木のアロマロウリュ、月替わり。", hours: "17:00 – 28:00", address: "東京都目黒区青葉台 ◯-◯", img: CARD_IMGS[3] },
  { id: "kohaku", name: "琥珀 — 表参道", nameEn: "Kohaku Omotesando", area: "東京 / 表参道", region: "tokyo-central", minPrice: 11000, rating: 4.86, reviews: 521, tags: ["デート可", "プレミアム"], rooms: 4, sauna: { temp: "85°C", loyly: true, water: "16°C", outdoor: true, capacity: "1〜2名" }, blurb: "ケヤキ並木の地下、琥珀色の灯。二人だけの本格ととのい体験。", hours: "13:00 – 25:00", address: "東京都渋谷区神宮前 ◯-◯", img: CARD_IMGS[4] },
  { id: "shizuka", name: "閑 — 鎌倉", nameEn: "Shizuka Kamakura", area: "神奈川 / 鎌倉", region: "kanagawa", minPrice: 13200, rating: 4.93, reviews: 142, tags: ["週末避難", "外気浴", "海風"], rooms: 2, sauna: { temp: "90°C", loyly: true, water: "14°C", outdoor: true, capacity: "1〜2名" }, blurb: "材木座の海岸、潮の匂いが届く外気浴。一日二組限定。", hours: "11:00 – 22:00", address: "神奈川県鎌倉市材木座 ◯-◯", img: CARD_IMGS[5] }
];

const FEATURES = [
  { id: "hidden", title: "都心の隠れ家", titleEn: "Urban Sanctuaries", count: 18, blurb: "路地裏・地下に潜む、知る人ぞ知る個室。", img: FEATURE_IMGS[0] },
  { id: "midnight", title: "深夜営業", titleEn: "After Midnight", count: 12, blurb: "二十六時を越える、夜のための場所。", img: FEATURE_IMGS[1] },
  { id: "loyly", title: "本格ロウリュ", titleEn: "Authentic Löyly", count: 24, blurb: "アロマ水と熱波、北欧式の正統。", img: FEATURE_IMGS[2] },
  { id: "anniversary", title: "記念日のための", titleEn: "For the Quiet Celebration", count: 9, blurb: "二人で過ごす、特別な日のしつらえ。", img: FEATURE_IMGS[3] }
];

const COLUMNS = [
  { id: "saho", title: "ととのいの作法 — 八つの所作", titleEn: "The Eight Rituals", category: "作法", read: "8 min", img: IMG.j },
  { id: "wood", title: "檜・椹・米栂 — 木が変える、熱の質", titleEn: "On Wood and Heat", category: "文化", read: "12 min", img: IMG.f },
  { id: "fast", title: "サウナ前の食事と空腹のあいだ", titleEn: "Before the Heat", category: "健康", read: "6 min", img: IMG.k }
];

const REVIEWS = [
  { name: "T.K.", age: "42", date: "2026.04.22", rating: 5, title: "出張前夜の、儀式のような時間", body: "羽田前夜にどうしても寄ってしまう。香りと音の少なさが、明日へのスイッチになる。" },
  { name: "M.S.", age: "38", date: "2026.04.18", rating: 5, title: "結婚記念日に二人で", body: "個室なので会話も気にせず。ロウリュの所作を二人で楽しめた。スタッフの距離感も完璧。" },
  { name: "R.N.", age: "45", date: "2026.04.10", rating: 4, title: "深夜2時、ひとりの贅沢", body: "終電を意識せず入れる。水風呂の温度がもう一度きてほしい。それでも常連になりそう。" }
];

const RATING_DIST = [
  { stars: 5, count: 218 }, { stars: 4, count: 52 }, { stars: 3, count: 12 }, { stars: 2, count: 4 }, { stars: 1, count: 1 }
];

const TIMESLOTS = ["12:00", "14:00", "16:00", "18:00", "20:00", "22:00"];
function genAvail(seed) {
  const out = [];
  for (let d = 0; d < 14; d++) {
    const row = [];
    for (let t = 0; t < TIMESLOTS.length; t++) {
      const h = ((d + 1) * 7 + t * 13 + seed * 3) % 11;
      let s; if (h < 4) s = "x"; else if (h < 7) s = "tri"; else s = "o";
      row.push(s);
    }
    out.push(row);
  }
  return out;
}

const PLANS = [
  { name: "九十分 — 単身", time: "90分", price: 8800, includes: ["タオルセット", "館内着", "ミネラルウォーター"] },
  { name: "百二十分 — 二名", time: "120分", price: 14800, includes: ["タオルセット ×2", "館内着 ×2", "ロウリュアロマ選択", "ハーブティー"] },
  { name: "深夜貸切", time: "150分", price: 22000, includes: ["完全貸切", "アメニティ一式", "ノンアル ペアリング", "ヘッドスパ 15分"] }
];

const ADDONS = [
  { id: "towel", label: "上質タオルセット", price: 1200 },
  { id: "drink", label: "クラフトドリンク", price: 800 },
  { id: "spa",   label: "ヘッドスパ +15分", price: 3500 },
  { id: "aroma", label: "希少アロマ指定",   price: 1500 }
];

Object.assign(window, {
  STORES, FEATURES, COLUMNS, REVIEWS, RATING_DIST, TIMESLOTS, PLANS, ADDONS, genAvail,
  HERO_IMG, IMG, FEATURE_IMGS, CARD_IMGS, DETAIL_IMGS
});
