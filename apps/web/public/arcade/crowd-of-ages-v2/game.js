const ART = "art/";
const LANGS = ["en", "zh-CN", "ja", "ko", "es", "pt-BR"];
const LANG_CHOICE = {
  en: { short: "EN", name: "English" },
  "zh-CN": { short: "中文", name: "简体中文" },
  ja: { short: "日本語", name: "日本語" },
  ko: { short: "한국어", name: "한국어" },
  es: { short: "ES", name: "Español" },
  "pt-BR": { short: "PT", name: "Português (BR)" }
};
const NOW = 2026;
const DAILY = 3;
const KEY = "crowd-atlas-v1";
const BANDS = ["child", "teen", "young", "adult", "senior", "elder"];
const ERA_ORDER = ["forage", "farms", "cities", "roads", "sail", "mill", "memory"];
const NEI = {
  "east-asia": ["southeast-asia", "south-asia"],
  "south-asia": ["east-asia", "southeast-asia", "west-asia"],
  "southeast-asia": ["east-asia", "oceania", "south-asia"],
  "west-asia": ["south-asia", "north-africa", "europe"],
  "north-africa": ["west-asia", "east-africa", "europe"],
  "west-africa": ["east-africa", "north-africa"],
  "east-africa": ["west-africa", "north-africa"],
  europe: ["west-asia", "north-africa"],
  "north-america": ["mesoamerica"],
  mesoamerica: ["north-america", "south-america"],
  "south-america": ["mesoamerica"],
  oceania: ["southeast-asia"]
};
const TIER = {
  common: { color: "#c4b49a", n: 0 },
  uncommon: { color: "#2a9d8f", n: 6 },
  rare: { color: "#3d7eff", n: 12 },
  epic: { color: "#9b5cff", n: 24 },
  mythic: { color: "#e6b325", n: 48 }
};
const UI = {
  en: { kicker: "A FICTIONAL CENSUS", title: "Crowd of Ages", lede: "Open a pack and meet one invented life. Every face, name, and story is made up. Nobody here is real.", draws: "DRAWS", album: "ALBUM", today: "TODAY", open: "Open a life", shop: "Pack shop", daily: (n) => n + " free " + (n === 1 ? "pack" : "packs") + " left today on this device.", sealed: (h, m) => "Today's packs are open. The next three arrive in " + h + "h " + m + "m.", share: "Share card", save: "Save image", story: "Read the life", close: "Close", saved: "Image saved.", copied: "Image copied.", shared: "Shared.", opening: "The pack is waking.", tear: "The foil tears.", once: "Once in all of time", basic: "Atlas pack", basicBlurb: "One life, drawn from the whole crowd.", era: "Era pack", eraBlurb: "Three lives from a single age.", legend: "Legend pack", legendBlurb: "Three lives. The rarest turns over last.", ten: "Ten lives", tenBlurb: "Ten lives from one pack. The rarest turns over last.", found: (n, t) => n + " / " + t + " portraits", locked: "Still unknown", all: "All", empty: "The album is still blank. Open today's pack.", filtered: "Nothing matches these filters.", fictional: "Fictional person. Not a real life.", trophy: "Atlas", trophyBody: (d, a) => d + " lives drawn. " + a + " kept in the album.", gift: "Daily packs are waiting on the counter." },
  "zh-CN": { kicker: "虚构人口", title: "万代人海", lede: "拆开一包，遇见一个编出来的人生。面孔、名字和故事都是假的。没有真人。", draws: "抽取", album: "图鉴", today: "今日", open: "开启一生", shop: "卡包店", daily: (n) => "今天还剩 " + n + " 包，记在这台设备上。", sealed: (h, m) => "今天的包已拆完。下一组将在 " + h + " 小时 " + m + " 分后到来。", share: "分享卡片", save: "保存图片", story: "阅读此生", close: "关闭", saved: "图片已保存。", copied: "图片已复制。", shared: "已分享。", opening: "卡包正在醒来。", tear: "箔纸撕开。", once: "万代仅此一次", basic: "图鉴包", basicBlurb: "从整个人海里抽出一生。", era: "时代包", eraBlurb: "同一个时代的三段人生。", legend: "传说包", legendBlurb: "三段人生，最稀有的最后翻开。", ten: "十连", tenBlurb: "一次十段人生，最稀有的最后翻开。", found: (n, t) => "已遇见 " + n + " / " + t, locked: "尚未遇见", all: "全部", empty: "图鉴还是空白。先拆开今天的包。", filtered: "没有符合这些筛选的卡片。", fictional: "虚构人物。并非真人。", trophy: "图鉴", trophyBody: (d, a) => "已抽 " + d + " 次，图鉴里有 " + a + " 张。", gift: "每日卡包在柜台上等你。" },
  ja: { kicker: "架空の人口調査", title: "万代の人海", lede: "パックを開けると、架空の一生に会えます。顔も名前も話も作り物です。実在の人はいません。", draws: "回数", album: "図鑑", today: "今日", open: "一生を開く", shop: "パック店", daily: (n) => "今日の残りは " + n + " パック。この端末に保存されます。", sealed: (h, m) => "今日のパックは開き終わりました。次は " + h + " 時間 " + m + " 分後。", share: "カードを共有", save: "画像を保存", story: "一生を読む", close: "閉じる", saved: "画像を保存しました。", copied: "画像をコピーしました。", shared: "共有しました。", opening: "パックが目を覚まします。", tear: "箔が裂けます。", once: "すべての時に一度", basic: "図鑑パック", basicBlurb: "人海から一つの一生。", era: "時代パック", eraBlurb: "同じ時代の三つの一生。", legend: "伝説パック", legendBlurb: "三つの一生。最も珍しいものが最後。", ten: "十連", tenBlurb: "十の一生。最も珍しいものが最後。", found: (n, t) => n + " / " + t + " 人", locked: "まだ見ぬ人", all: "すべて", empty: "図鑑はまだ白紙です。今日のパックを開けてください。", filtered: "この条件に合うカードはありません。", fictional: "架空の人物。実在しません。", trophy: "図鑑", trophyBody: (d, a) => d + " 回引き、" + a + " 枚を保管。", gift: "毎日のパックが待っています。" },
  ko: { kicker: "가상의 인구조사", title: "만대의 인파", lede: "팩을 열면 가상의 한 생을 만납니다. 얼굴과 이름과 이야기는 모두 지어낸 것입니다. 실존 인물은 없습니다.", draws: "횟수", album: "도감", today: "오늘", open: "한 생 열기", shop: "팩 상점", daily: (n) => "오늘 남은 팩 " + n + "개. 이 기기에 저장됩니다.", sealed: (h, m) => "오늘의 팩을 모두 열었습니다. 다음은 " + h + "시간 " + m + "분 후.", share: "카드 공유", save: "이미지 저장", story: "생애 읽기", close: "닫기", saved: "이미지를 저장했습니다.", copied: "이미지를 복사했습니다.", shared: "공유했습니다.", opening: "팩이 깨어납니다.", tear: "포일이 찢어집니다.", once: "모든 시간 가운데 한 번", basic: "도감 팩", basicBlurb: "인파 속에서 한 생.", era: "시대 팩", eraBlurb: "같은 시대의 세 생.", legend: "전설 팩", legendBlurb: "세 생. 가장 희귀한 카드가 마지막.", ten: "열 장", tenBlurb: "한 팩에 열 생. 가장 희귀한 카드가 마지막.", found: (n, t) => n + " / " + t + "명", locked: "아직 모름", all: "전체", empty: "도감이 아직 비어 있습니다. 오늘의 팩을 여세요.", filtered: "이 조건에 맞는 카드가 없습니다.", fictional: "가상 인물. 실존하지 않습니다.", trophy: "도감", trophyBody: (d, a) => d + "번 뽑았고 " + a + "장을 간직했습니다.", gift: "오늘의 팩이 기다리고 있습니다." },
  es: { kicker: "UN CENSO FICTICIO", title: "Marea de edades", lede: "Abre un sobre y conoce una vida inventada. Cara, nombre e historia son ficticios. Nadie es real.", draws: "TIRADAS", album: "ÁLBUM", today: "HOY", open: "Abrir una vida", shop: "Tienda", daily: (n) => "Quedan " + n + " sobres hoy en este aparato.", sealed: (h, m) => "Los sobres de hoy ya se abrieron. Los próximos llegan en " + h + " h " + m + " min.", share: "Compartir", save: "Guardar imagen", story: "Leer la vida", close: "Cerrar", saved: "Imagen guardada.", copied: "Imagen copiada.", shared: "Compartida.", opening: "El sobre despierta.", tear: "El papel se rasga.", once: "Una vez en todo el tiempo", basic: "Sobre atlas", basicBlurb: "Una vida, sacada de toda la multitud.", era: "Sobre de era", eraBlurb: "Tres vidas de una sola edad.", legend: "Sobre leyenda", legendBlurb: "Tres vidas. La más rara se voltea al final.", ten: "Diez vidas", tenBlurb: "Diez vidas. La más rara se voltea al final.", found: (n, t) => n + " / " + t + " retratos", locked: "Aún desconocido", all: "Todo", empty: "El álbum sigue en blanco. Abre el sobre de hoy.", filtered: "Ninguna carta coincide.", fictional: "Persona ficticia. No es real.", trophy: "Atlas", trophyBody: (d, a) => d + " vidas sacadas. " + a + " en el álbum.", gift: "Los sobres del día esperan en el mostrador." },
  "pt-BR": { kicker: "UM CENSO FICTÍCIO", title: "Maré das eras", lede: "Abra um pacote e conheça uma vida inventada. Rosto, nome e história são fictícios. Ninguém é real.", draws: "SORTEIOS", album: "ÁLBUM", today: "HOJE", open: "Abrir uma vida", shop: "Loja", daily: (n) => "Restam " + n + " pacotes hoje neste aparelho.", sealed: (h, m) => "Os pacotes de hoje acabaram. Os próximos chegam em " + h + " h " + m + " min.", share: "Compartilhar", save: "Salvar imagem", story: "Ler a vida", close: "Fechar", saved: "Imagem salva.", copied: "Imagem copiada.", shared: "Compartilhada.", opening: "O pacote acorda.", tear: "A folha rasga.", once: "Uma vez em todo o tempo", basic: "Pacote atlas", basicBlurb: "Uma vida, tirada de toda a multidão.", era: "Pacote de era", eraBlurb: "Três vidas de uma só idade.", legend: "Pacote lenda", legendBlurb: "Três vidas. A mais rara vira por último.", ten: "Dez vidas", tenBlurb: "Dez vidas. A mais rara vira por último.", found: (n, t) => n + " / " + t + " retratos", locked: "Ainda desconhecido", all: "Tudo", empty: "O álbum ainda está em branco. Abra o pacote de hoje.", filtered: "Nenhuma carta combina.", fictional: "Pessoa fictícia. Não é real.", trophy: "Atlas", trophyBody: (d, a) => d + " vidas tiradas. " + a + " no álbum.", gift: "Os pacotes do dia esperam no balcão." }
};
const ERA_NAME = {
  en: { forage: "Forager Age", farms: "First Farms", cities: "Walled Cities", roads: "Road Empires", sail: "Sail and Script", mill: "Mill and Rail", memory: "Living Memory" },
  "zh-CN": { forage: "采集时代", farms: "初耕时代", cities: "城墙时代", roads: "驿路帝国", sail: "帆与抄本", mill: "机轮铁路", memory: "仍被记得的年代" },
  ja: { forage: "採集の時代", farms: "最初の畑", cities: "城壁の都市", roads: "街道の帝国", sail: "帆と写本", mill: "工場と鉄道", memory: "記憶にある時代" },
  ko: { forage: "채집 시대", farms: "첫 농경", cities: "성벽 도시", roads: "역로의 제국", sail: "돛과 필사", mill: "공장과 철도", memory: "기억 속의 시대" },
  es: { forage: "Era recolectora", farms: "Primeras granjas", cities: "Ciudades amuralladas", roads: "Imperios del camino", sail: "Vela y copia", mill: "Taller y riel", memory: "Memoria viva" },
  "pt-BR": { forage: "Era coletora", farms: "Primeiras roças", cities: "Cidades muradas", roads: "Impérios da estrada", sail: "Vela e cópia", mill: "Oficina e trilho", memory: "Memória viva" }
};
const REGION_NAME = {
  en: { "east-asia": "East Asia", "south-asia": "South Asia", "southeast-asia": "Southeast Asia", "west-asia": "West Asia", "north-africa": "North Africa", "west-africa": "West Africa", "east-africa": "East Africa", europe: "Europe", "north-america": "North America", mesoamerica: "Mesoamerica", "south-america": "South America", oceania: "Oceania" },
  "zh-CN": { "east-asia": "东亚", "south-asia": "南亚", "southeast-asia": "东南亚", "west-asia": "西亚", "north-africa": "北非", "west-africa": "西非", "east-africa": "东非", europe: "欧洲", "north-america": "北美洲", mesoamerica: "中部美洲", "south-america": "南美洲", oceania: "大洋洲" },
  ja: { "east-asia": "東アジア", "south-asia": "南アジア", "southeast-asia": "東南アジア", "west-asia": "西アジア", "north-africa": "北アフリカ", "west-africa": "西アフリカ", "east-africa": "東アフリカ", europe: "ヨーロッパ", "north-america": "北アメリカ", mesoamerica: "メソアメリカ", "south-america": "南アメリカ", oceania: "オセアニア" },
  ko: { "east-asia": "동아시아", "south-asia": "남아시아", "southeast-asia": "동남아시아", "west-asia": "서아시아", "north-africa": "북아프리카", "west-africa": "서아프리카", "east-africa": "동아프리카", europe: "유럽", "north-america": "북아메리카", mesoamerica: "메소아메리카", "south-america": "남아메리카", oceania: "오세아니아" },
  es: { "east-asia": "Asia oriental", "south-asia": "Asia meridional", "southeast-asia": "Sudeste asiático", "west-asia": "Asia occidental", "north-africa": "Norte de África", "west-africa": "África occidental", "east-africa": "África oriental", europe: "Europa", "north-america": "Norteamérica", mesoamerica: "Mesoamérica", "south-america": "Sudamérica", oceania: "Oceanía" },
  "pt-BR": { "east-asia": "Ásia Oriental", "south-asia": "Ásia Meridional", "southeast-asia": "Sudeste Asiático", "west-asia": "Ásia Ocidental", "north-africa": "Norte da África", "west-africa": "África Ocidental", "east-africa": "África Oriental", europe: "Europa", "north-america": "América do Norte", mesoamerica: "Mesoamérica", "south-america": "América do Sul", oceania: "Oceania" }
};
const RARITY_NAME = {
  en: { common: "Common", uncommon: "Uncommon", rare: "Rare", epic: "Epic", mythic: "Mythic" },
  "zh-CN": { common: "普通", uncommon: "少见", rare: "稀有", epic: "史诗", mythic: "神话" },
  ja: { common: "コモン", uncommon: "アンコモン", rare: "レア", epic: "エピック", mythic: "ミシック" },
  ko: { common: "일반", uncommon: "고급", rare: "희귀", epic: "영웅", mythic: "신화" },
  es: { common: "Común", uncommon: "Poco común", rare: "Rara", epic: "Épica", mythic: "Mítica" },
  "pt-BR": { common: "Comum", uncommon: "Incomum", rare: "Rara", epic: "Épica", mythic: "Mítica" }
};

const REGIONS = [
  { id: "east-asia", familyFirst: true, given: ["Quen", "Zulia", "Nemi", "Hoshu", "Pelun", "Torvai", "Isken", "Belso", "Oquira", "Lirun"], family: ["Senqi", "Luome", "Kestal", "Pevar", "Namil", "Sulen", "Arqo", "Mevit", "Tolar", "Brequ"] },
  { id: "south-asia", given: ["Orunel", "Vashil", "Mevani", "Kiralo", "Suthel", "Pindra", "Yavren", "Nishal", "Belthis", "Qamra"], family: ["Eluvin", "Raskel", "Tovind", "Meluq", "Hodril", "Panvek", "Jural", "Ostel", "Vemari", "Suthra"] },
  { id: "southeast-asia", given: ["Malun", "Sireh", "Kova", "Tindra", "Elari", "Punan", "Wiset", "Charu", "Nolim", "Baysa"], family: ["Rentai", "Sokel", "Vibun", "Lamor", "Henth", "Prawi", "Dusel", "Kiranel", "Omvek", "Talun"] },
  { id: "west-asia", given: ["Amrel", "Suvan", "Kedra", "Harset", "Yelun", "Baroq", "Temsil", "Qalven", "Luset", "Mirath"], family: ["Ordun", "Saphil", "Nerav", "Kelmut", "Daros", "Havren", "Pulam", "Setrik", "Yoram", "Belqan"] },
  { id: "north-africa", given: ["Idril", "Sefnu", "Tamira", "Nerim", "Oulad", "Kesra", "Beluth", "Harif", "Yalun", "Soreq"], family: ["Menel", "Qasur", "Tifrit", "Serak", "Orlun", "Pethra", "Nourel", "Vadrek", "Lumis", "Sahrel"] },
  { id: "west-africa", given: ["Sefaru", "Adwos", "Kweli", "Esira", "Kwekuo", "Amarel", "Bolun", "Tindes", "Nyalu", "Jelari"], family: ["Boatrel", "Mensu", "Dialo", "Trawen", "Owurel", "Keitun", "Bandrel", "Sanku", "Jallin", "Contu"] },
  { id: "east-africa", given: ["Zuriel", "Imanu", "Barako", "Jeluni", "Sanael", "Omaru", "Furah", "Dalune", "Jabun", "Nelema"], family: ["Okelun", "Mwangu", "Tesfal", "Abebrel", "Njoru", "Kamarel", "Bekelu", "Otienu", "Wanjin", "Kibaru"] },
  { id: "europe", given: ["Brennik", "Marven", "Solla", "Peryn", "Halden", "Ivet", "Tamsel", "Roska", "Edrin", "Claer"], family: ["Corwen", "Arund", "Mirel", "Sothen", "Pellam", "Dovric", "Quaren", "Losten", "Vennik", "Belk"] },
  { id: "north-america", given: ["Lenno", "Siala", "Towin", "Merak", "Ojala", "Pemin", "Sorah", "Kellun", "Wiset", "Brionel"], family: ["Calderu", "Pineh", "Holtren", "Vespel", "Quillun", "Ardenu", "Soreln", "Westel", "Marshun", "Redlin"] },
  { id: "mesoamerica", given: ["Itzelu", "Xochil", "Malinu", "Tenel", "Citlan", "Ollinu", "Nayel", "Zumari", "Palli", "Coatlun"], family: ["Xolotu", "Tepinu", "Ahuarel", "Mazalu", "Colhun", "Nahurel", "Quetlun", "Toloci", "Yaretu", "Mixun"] },
  { id: "south-america", given: ["Amarun", "Killan", "Sumaqi", "Intun", "Wayrel", "Ninau", "Pachun", "Urpin", "Tikalu", "Yanal"], family: ["Condrel", "Quillan", "Rumil", "Mayul", "Sisal", "Apunu", "Chasku", "Llakun", "Waril", "Pampun"] },
  { id: "oceania", given: ["Kelaru", "Motaru", "Sialo", "Penaru", "Turelu", "Wahilo", "Ngaru", "Moetu", "Hineko", "Rangil"], family: ["Arohin", "Tanehu", "Maramu", "Kerehi", "Whetul", "Awhin", "Rongu", "Maungu", "Taihu", "Pouna"] }
];
const ERAS = [
  { id: "forage", from: -24000, to: -8000, weight: 8, regions: { "east-africa": 3, "west-africa": 2, europe: 2, "east-asia": 2, oceania: 2, "south-america": 2, "north-america": 2, "southeast-asia": 2, mesoamerica: 1 }, jobs: ["pathfinder", "fire tender", "shell gatherer", "story keeper", "river fisher"], tools: ["bone needle", "digging stick"], places: ["river bend", "cave mouth"] },
  { id: "farms", from: -8000, to: -1000, weight: 12, regions: { "east-asia": 4, "south-asia": 3, "west-asia": 3, "north-africa": 2, europe: 2, mesoamerica: 2, "east-africa": 2, "southeast-asia": 2 }, jobs: ["millet grower", "goat herder", "potter", "basket weaver", "seed saver"], tools: ["seed jar", "wooden hoe"], places: ["terrace", "village well"] },
  { id: "cities", from: -1000, to: 500, weight: 14, regions: { "east-asia": 4, "south-asia": 3, "west-asia": 3, europe: 3, "north-africa": 3, mesoamerica: 2, "southeast-asia": 2 }, jobs: ["lamp maker", "dye mixer", "market crier", "bead stringer", "canal watcher"], tools: ["oil lamp", "bead tray"], places: ["market lane", "city gate"] },
  { id: "roads", from: 500, to: 1400, weight: 22, regions: { "east-asia": 5, "south-asia": 4, europe: 3, "west-asia": 3, "west-africa": 3, "east-africa": 2, "southeast-asia": 3, mesoamerica: 2, "south-america": 2 }, jobs: ["road mender", "orchard keeper", "ferry pilot", "miller", "cloth dyer"], tools: ["ferry pole", "mill sack"], places: ["orchard wall", "ferry landing"] },
  { id: "sail", from: 1400, to: 1800, weight: 16, regions: { "east-asia": 4, "south-asia": 3, europe: 4, "west-africa": 3, "east-africa": 2, "southeast-asia": 3, "south-america": 3, mesoamerica: 2, "north-america": 2, oceania: 1 }, jobs: ["rope maker", "chart copier", "tea drier", "orchard grafter"], tools: ["rope coil", "tea tray"], places: ["harbor step", "tea loft"] },
  { id: "mill", from: 1800, to: 1950, weight: 15, regions: { "east-asia": 4, "south-asia": 4, europe: 4, "north-america": 3, "south-america": 2, "west-africa": 2, "east-africa": 2, "southeast-asia": 3, oceania: 1 }, jobs: ["loom tender", "rail clerk", "bakery hand", "lamplighter"], tools: ["ticket punch", "bread peel"], places: ["rail platform", "bakery door"] },
  { id: "memory", from: 1950, to: 2005, weight: 18, regions: { "east-asia": 5, "south-asia": 4, "southeast-asia": 3, europe: 3, "west-africa": 2, "east-africa": 2, "north-africa": 2, "north-america": 3, "south-america": 3, mesoamerica: 2, oceania: 1, "west-asia": 2 }, jobs: ["radio mender", "library page", "clinic aide", "postcard printer"], tools: ["library stamp", "postcard stack"], places: ["library desk", "bus stop"] }
];
const TRAITS = ["careful hands", "night walker", "joke teller", "shares food", "keeps promises", "wakes early", "soft voice", "collects pebbles", "patient teacher", "notices weather"];

function detectLang() {
  try {
    const saved = localStorage.getItem("crowd-lang");
    if (LANGS.includes(saved)) return saved;
  } catch (err) { /* private mode */ }
  const nav = (navigator.language || "en").toLowerCase();
  if (nav.startsWith("zh")) return "zh-CN";
  if (nav.startsWith("pt")) return "pt-BR";
  if (nav.startsWith("ja")) return "ja";
  if (nav.startsWith("ko")) return "ko";
  if (nav.startsWith("es")) return "es";
  return "en";
}
let lang = detectLang();
const ui = () => UI[lang] || UI.en;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const manifest = await fetch(ART + "manifest.json").then((r) => r.json());
const portraits = manifest.portraits;

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hash32(n) {
  n = Math.imul(n ^ (n >>> 16), 0x7feb352d);
  n = Math.imul(n ^ (n >>> 15), 0x846ca68b);
  return (n ^ (n >>> 16)) >>> 0;
}
const pick = (rng, list) => list[Math.floor(rng() * list.length)];
function yearText(y) { return y < 0 ? Math.abs(y) + " BCE" : y + " CE"; }
function ageBandOf(age) {
  if (age < 13) return "child";
  if (age < 20) return "teen";
  if (age < 30) return "young";
  if (age < 50) return "adult";
  if (age < 65) return "senior";
  return "elder";
}
function weighted(rng, rows) {
  const entries = Array.isArray(rows) ? rows : Object.entries(rows);
  const total = entries.reduce((s, row) => s + (Array.isArray(rows) ? row.weight : row[1]), 0);
  let n = rng() * total;
  for (const row of entries) {
    const w = Array.isArray(rows) ? row.weight : row[1];
    n -= w;
    if (n <= 0) return Array.isArray(rows) ? row : row[0];
  }
  return Array.isArray(rows) ? rows[rows.length - 1] : entries[entries.length - 1][0];
}
function personFromSeed(seed, opts = {}) {
  const rng = mulberry32(seed || 1);
  const roll = rng();
  let rarity = "common";
  if (opts.floor === "epic") rarity = roll > 0.72 ? "mythic" : "epic";
  else if (roll > 0.99) rarity = "mythic";
  else if (roll > 0.95) rarity = "epic";
  else if (roll > 0.86) rarity = "rare";
  else if (roll > 0.62) rarity = "uncommon";
  if (opts.rarity) rarity = opts.rarity;
  const rolledEra = weighted(rng, ERAS);
  const era = opts.era ? (ERAS.find((e) => e.id === opts.era) || rolledEra) : rolledEra;
  const regionId = weighted(rng, era.regions);
  const region = REGIONS.find((r) => r.id === regionId) || REGIONS[0];
  const given = pick(rng, region.given);
  const family = pick(rng, region.family);
  const name = region.familyFirst ? family + " " + given : given + " " + family;
  const bandRoll = rng();
  let age = 34;
  if (bandRoll < 0.08) age = 6 + Math.floor(rng() * 7);
  else if (bandRoll < 0.18) age = 13 + Math.floor(rng() * 7);
  else if (bandRoll < 0.36) age = 20 + Math.floor(rng() * 10);
  else if (bandRoll < 0.7) age = 30 + Math.floor(rng() * 20);
  else if (bandRoll < 0.88) age = 50 + Math.floor(rng() * 15);
  else age = 65 + Math.floor(rng() * 28);
  if (rarity === "mythic") age = Math.min(96, age + 8);
  let birth = era.from + Math.floor(rng() * Math.max(1, era.to - era.from));
  if (birth === 0) birth = 1;
  let death = birth + age;
  let living = false;
  if (death > NOW) {
    if (birth >= 1945) { living = true; death = null; age = Math.max(1, NOW - birth); }
    else { death = Math.min(NOW - 1, birth + age); age = death - birth; }
  }
  const job = age < 18 ? (age < 13 ? "young helper" : "apprentice") : pick(rng, era.jobs);
  const tool = pick(rng, era.tools);
  const place = pick(rng, era.places);
  const traits = [];
  while (traits.length < (rarity === "mythic" || rarity === "epic" ? 3 : 2)) {
    const t = pick(rng, TRAITS);
    if (!traits.includes(t)) traits.push(t);
  }
  const story = name + " kept a " + tool + " near the " + place + ", and neighbors learned to wait for a small nod.";
  const gender = (hash32(seed) & 1) ? "m" : "f";
  return { seed, rarity, era, region, name, birth, death, age, living, job, story, traits, gender, tool, place };
}
function spanText(p) {
  if (p.living) return "Born " + yearText(p.birth) + " · " + p.age;
  return yearText(p.birth) + " – " + yearText(p.death) + " · " + p.age;
}
function neighborsEra(id) {
  const i = ERA_ORDER.indexOf(id);
  return [ERA_ORDER[i - 1], ERA_ORDER[i + 1]].filter(Boolean);
}
function narrowAge(pool, band) {
  const bi = BANDS.indexOf(band);
  for (let d = 0; d < BANDS.length; d++) {
    const near = pool.filter((p) => Math.abs(BANDS.indexOf(p.ageBand) - bi) === d);
    if (near.length) return near;
  }
  return pool;
}
function preferGender(pool, gender) {
  const gendered = pool.filter((p) => p.gender === gender);
  return gendered.length ? gendered : pool;
}
function pickPortrait(person, serial) {
  const era = person.era.id;
  const region = person.region.id;
  const nearR = new Set(NEI[region] || []);
  const nearE = new Set(neighborsEra(era));
  const stages = [
    (p) => p.era === era && p.region === region,
    (p) => p.region === region && nearE.has(p.era),
    (p) => p.region === region,
    (p) => p.era === era && nearR.has(p.region),
    (p) => p.era === era,
    () => true
  ];
  let pool = portraits.slice();
  for (const stage of stages) {
    const rows = portraits.filter(stage);
    if (rows.length) { pool = preferGender(rows, person.gender); break; }
  }
  const best = narrowAge(pool, ageBandOf(person.age));
  return best[hash32(serial) % best.length];
}
function sceneRegion(card) {
  return (card.portrait && card.portrait.region) || card.person.region.id;
}
function sceneEra(card) {
  return (card.portrait && card.portrait.era) || card.person.era.id;
}

let state = { cards: [], draws: 0, day: "", left: DAILY };
try {
  const raw = localStorage.getItem(KEY);
  if (raw) state = Object.assign(state, JSON.parse(raw));
} catch (err) { /* private mode */ }
function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (err) { /* quota */ } }
function todayKey() {
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
function refreshDaily() {
  const day = todayKey();
  if (state.day !== day) { state.day = day; state.left = DAILY; save(); }
}
function randomSeed() {
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return buf[0] || 1;
}
function mix(seed, i) { return hash32((seed ^ Math.imul(i + 1, 0x9e3779b1)) >>> 0) || 1; }

let audioCtx;
function audio() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  if (!audioCtx) audioCtx = new AC();
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}
function tone(freq, delay, dur, type, vol) {
  const a = audio();
  if (!a) return;
  const t = a.currentTime + delay;
  const o = a.createOscillator();
  const g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g); g.connect(a.destination);
  o.start(t); o.stop(t + dur + 0.02);
}
function paper() {
  const a = audio();
  if (!a) return;
  const buffer = a.createBuffer(1, a.sampleRate * 0.28, a.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
  const src = a.createBufferSource();
  src.buffer = buffer;
  const filter = a.createBiquadFilter();
  filter.type = "bandpass"; filter.frequency.value = 1800;
  const g = a.createGain(); g.gain.value = 0.06;
  src.connect(filter); filter.connect(g); g.connect(a.destination);
  src.start();
}
function chime(rarity) {
  const sets = { common: [523, 659], uncommon: [523, 659, 784], rare: [659, 784, 988], epic: [784, 988, 1175], mythic: [880, 1175, 1318, 1568] };
  sets[rarity].forEach((freq, i) => tone(freq, i * 0.07, 0.28, "triangle", 0.05));
}

const filters = { era: "all", region: "all", rarity: "all" };
let current = null;
let packCards = [];
let tilt = { x: 0, y: 0 };
const reduceMotion = reduce;

function paintHome() {
  refreshDaily();
  const u = ui();
  document.getElementById("kicker").textContent = u.kicker;
  document.getElementById("title").textContent = u.title;
  document.getElementById("lede").textContent = u.lede;
  document.getElementById("drawCount").textContent = String(state.draws || 0);
  document.getElementById("albumCount").textContent = String((state.cards || []).length);
  document.getElementById("leftCount").textContent = String(state.left);
  document.getElementById("labDraw").textContent = u.draws;
  document.getElementById("labAlbum").textContent = u.album;
  document.getElementById("labToday").textContent = u.today;
  document.getElementById("openBasic").textContent = u.open;
  document.getElementById("openTen").textContent = u.ten;
  document.getElementById("openShop").textContent = u.shop;
  document.getElementById("shareBtn").textContent = u.share;
  document.getElementById("saveBtn").textContent = u.save;
  document.getElementById("storyBtn").textContent = u.story;
  document.getElementById("closeBtn").textContent = u.close;
  document.getElementById("trophyTitle").textContent = u.trophy;
  document.getElementById("trophyBody").textContent = u.trophyBody(state.draws || 0, (state.cards || []).length);
  const open = state.left > 0;
  document.getElementById("openBasic").disabled = !open;
  document.getElementById("openTen").disabled = !open;
  document.getElementById("heroPack").disabled = !open;
  const note = document.getElementById("dailyNote");
  if (open) note.textContent = u.daily(state.left);
  else {
    const now = new Date();
    const mid = new Date(now); mid.setHours(24, 0, 0, 0);
    const ms = mid - now;
    note.textContent = u.sealed(Math.floor(ms / 3600000), Math.floor((ms % 3600000) / 60000));
  }
  syncLang();
  mountPack(document.getElementById("heroPack"), "basic", true);
  document.documentElement.lang = lang;
}
function applyLang(code) {
  if (!LANGS.includes(code)) return;
  lang = code;
  try { localStorage.setItem("crowd-lang", code); } catch (err) { /* private mode */ }
  paintHome();
  renderShop();
  if (document.getElementById("book").classList.contains("on")) renderAlbum();
}
function syncLang() {
  const choice = LANG_CHOICE[lang] || LANG_CHOICE.en;
  const short = document.getElementById("langShort");
  const btn = document.getElementById("langBtn");
  if (short) short.textContent = choice.short;
  if (btn) btn.setAttribute("aria-label", "Language, " + choice.name);
  document.querySelectorAll("#langChoices button").forEach((item) => {
    item.setAttribute("aria-checked", String(item.dataset.lang === lang));
  });
}
function setupLang() {
  const btn = document.getElementById("langBtn");
  const menu = document.getElementById("langMenu");
  const list = document.getElementById("langList");
  const choices = document.getElementById("langChoices");
  const revealBox = document.getElementById("reveal");
  const header = document.querySelector("header.top");
  const langs = document.getElementById("langs");
  if ("commandForElement" in HTMLButtonElement.prototype) {
    btn.setAttribute("commandfor", "langMenu");
    btn.setAttribute("command", "toggle-popover");
  } else {
    btn.setAttribute("popovertarget", "langMenu");
  }
  LANGS.forEach((code) => {
    const item = document.createElement("button");
    item.type = "button";
    item.dataset.lang = code;
    item.lang = code;
    item.setAttribute("role", "menuitemradio");
    item.setAttribute("aria-checked", "false");
    item.textContent = LANG_CHOICE[code].name;
    item.addEventListener("click", () => {
      applyLang(code);
      if (menu.matches(":popover-open")) menu.hidePopover();
    });
    choices.append(item);
  });
  let fromKeyboard = false;
  btn.addEventListener("pointerdown", () => { fromKeyboard = false; });
  btn.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Enter" || event.key === " ") fromKeyboard = true;
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    if (!menu.matches(":popover-open")) btn.click();
    else focusLangItem(event.key === "ArrowUp");
  });
  function langItems() {
    return [...choices.querySelectorAll("button")];
  }
  function focusLangItem(last) {
    const items = langItems();
    const current = items.find((item) => item.getAttribute("aria-checked") === "true");
    (last ? items[items.length - 1] : (current || items[0])).focus();
  }
  menu.addEventListener("toggle", (event) => {
    const open = event.newState === "open";
    btn.setAttribute("aria-expanded", String(open));
    if (!open) return;
    if (fromKeyboard) focusLangItem(false);
    fromKeyboard = false;
    if (CSS.supports("position-area: block-end")) return;
    const anchor = btn.getBoundingClientRect();
    menu.style.position = "fixed";
    menu.style.margin = "0";
    menu.style.inset = "auto";
    const box = menu.getBoundingClientRect();
    let top = anchor.bottom + 8;
    if (top + box.height > window.innerHeight - 8) top = Math.max(8, anchor.top - box.height - 8);
    let left = anchor.right - box.width;
    left = Math.max(8, Math.min(left, window.innerWidth - box.width - 8));
    menu.style.top = top + "px";
    menu.style.left = left + "px";
  });
  if (!("focusGroup" in HTMLElement.prototype)) {
    list.setAttribute("role", "menu");
    list.addEventListener("keydown", (event) => {
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
      const items = langItems();
      const index = items.indexOf(document.activeElement);
      if (index < 0) return;
      const next = event.key === "Home" ? 0 : event.key === "End" ? items.length - 1
        : (index + (event.key === "ArrowUp" ? -1 : 1) + items.length) % items.length;
      event.preventDefault();
      items[next].focus();
    });
  }
  document.addEventListener("focusin", (event) => {
    if (!menu.matches(":popover-open")) return;
    if (menu.contains(event.target) || btn.contains(event.target)) return;
    menu.hidePopover();
  });
  revealBox.addEventListener("toggle", () => {
    if (revealBox.open) revealBox.insertBefore(langs, revealBox.firstChild);
    else header.append(langs);
  });
}
function mountPack(host, kind, hero) {
  if (hero) host.replaceChildren();
  host.className = "pack-rig";
  host.dataset.kind = kind;
  const booster = document.createElement("div");
  booster.className = "booster";
  const src = ART + "packs/pack_" + (kind === "legend" ? "legend" : kind === "era" ? "era" : "basic") + ".webp";
  ["top", "bot"].forEach((half) => {
    const d = document.createElement("div");
    d.className = "half " + half;
    const img = document.createElement("img");
    img.className = "skin";
    img.alt = "";
    img.src = src;
    d.append(img);
    booster.append(d);
  });
  const sheen = document.createElement("div");
  sheen.className = "sheen";
  booster.append(sheen);
  host.append(booster);
  const aim = (e) => {
    const r = host.getBoundingClientRect();
    const x = (("clientX" in e ? e.clientX : 0) - r.left) / r.width - 0.5;
    const y = (("clientY" in e ? e.clientY : 0) - r.top) / r.height - 0.5;
    host.style.setProperty("--mx", x.toFixed(3));
    host.style.setProperty("--my", y.toFixed(3));
  };
  host.onpointermove = aim;
  host.onpointerleave = () => { host.style.removeProperty("--mx"); host.style.removeProperty("--my"); };
  if (hero) {
    host.onpointerdown = (e) => { e.preventDefault(); audio(); booster.classList.add("shake"); };
    host.onclick = () => openPack(kind);
  }
  return booster;
}
function renderShop() {
  const u = ui();
  const root = document.getElementById("offers");
  root.replaceChildren();
  [["basic", u.basic, u.basicBlurb, ""], ["era", u.era, u.eraBlurb, ""], ["legend", u.legend, u.legendBlurb, " gold"], ["ten", u.ten, u.tenBlurb, " gold"]].forEach(([kind, title, blurb, tone]) => {
    const card = document.createElement("article");
    card.className = "offer";
    const img = document.createElement("img");
    img.src = ART + "packs/pack_" + (kind === "ten" ? "legend" : kind) + ".webp";
    img.alt = "";
    const h = document.createElement("h2");
    h.textContent = title;
    const p = document.createElement("p");
    p.textContent = blurb;
    const b = document.createElement("button");
    b.type = "button";
    b.className = "btn" + tone;
    b.textContent = kind === "ten" ? u.ten : u.open;
    b.disabled = state.left <= 0;
    b.addEventListener("click", () => { audio(); openPack(kind); });
    card.append(img, h, p, b);
    root.append(card);
  });
}
function showScreen(name) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.toggle("on", s.id === name || s.dataset.nav === name));
  if (name === "album" || name === "book") document.getElementById("book").classList.add("on");
  document.querySelectorAll("nav.dock button").forEach((b) => b.setAttribute("aria-current", b.dataset.go === name ? "page" : "false"));
  if (name === "book" || name === "album") renderAlbum();
  if (name === "market") renderShop();
}
document.querySelectorAll("nav.dock button").forEach((b) => b.addEventListener("click", () => {
  audio();
  if (b.dataset.go === "gift") { showScreen("home"); document.getElementById("dailyNote").focus?.(); return; }
  showScreen(b.dataset.go === "album" ? "book" : b.dataset.go === "market" ? "shop" : b.dataset.go);
}));

function makeCard(seed, opts) {
  const person = personFromSeed(seed, opts);
  const portrait = pickPortrait(person, seed);
  return { seed, rarity: person.rarity, eraId: person.era.id, portraitId: portrait.id, person, portrait };
}
function openPack(kind) {
  refreshDaily();
  if (state.left <= 0) { paintHome(); return; }
  const base = randomSeed();
  let cards;
  if (kind === "era") {
    const era = personFromSeed(base).era.id;
    cards = [0, 1, 2].map((i) => makeCard(mix(base, i), { era }));
  } else if (kind === "legend") {
    cards = [0, 1, 2].map((i) => makeCard(mix(base, i + 3), i === 0 ? { floor: "epic" } : {}));
  } else if (kind === "ten") {
    cards = Array.from({ length: 10 }, (_, i) => makeCard(mix(base, i + 11)));
  } else cards = [makeCard(base)];
  state.cards = state.cards || [];
  cards.forEach((c) => state.cards.unshift({ seed: c.seed, rarity: c.rarity, eraId: c.eraId, portraitId: c.portraitId }));
  state.cards = state.cards.slice(0, 240);
  state.draws += cards.length;
  state.left -= 1;
  save();
  paintHome();
  revealPack(kind, cards);
  const top = cards.reduce((a, c) => (TIER[c.rarity].n > TIER[a.rarity].n ? c : a), cards[0]);
  const score = { common: 10, uncommon: 40, rare: 120, epic: 400, mythic: 1000 }[top.rarity] + state.draws;
  try { parent.postMessage({ source: "synthplay-sdk", type: "SCORE", score }, "*"); } catch (err) { /* standalone */ }
}

const reveal = document.getElementById("reveal");
const fan = document.getElementById("fan");
const statusEl = document.getElementById("status");
const fx = document.getElementById("fx");
const fctx = fx.getContext("2d");
let bits = [];
function burst(rarity, x, y) {
  const n = reduceMotion ? 0 : TIER[rarity].n;
  const color = TIER[rarity].color;
  for (let i = 0; i < n; i++) {
    bits.push({ x, y, vx: (Math.random() - 0.5) * 9, vy: -4 - Math.random() * 6, life: 1, s: 3 + Math.random() * 4, c: color, g: false });
  }
  if (rarity === "mythic" && !reduceMotion) {
    for (let i = 0; i < 28; i++) bits.push({ x: Math.random() * innerWidth, y: innerHeight * (0.2 + Math.random() * 0.6), vx: (Math.random() - 0.5) * 0.6, vy: -0.25 - Math.random() * 0.4, life: 2.4, s: 2, c: "#f0d48a", g: true });
  }
  requestAnimationFrame(tickBits);
}
function tickBits() {
  fx.width = innerWidth; fx.height = innerHeight;
  fctx.clearRect(0, 0, fx.width, fx.height);
  bits.forEach((b) => {
    b.x += b.vx; b.y += b.vy; b.vy += b.g ? 0.01 : 0.12; b.life -= b.g ? 0.008 : 0.016;
    fctx.globalAlpha = Math.max(0, Math.min(1, b.life));
    fctx.fillStyle = b.c;
    fctx.fillRect(b.x, b.y, b.s, b.s * (b.g ? 1 : 1.6));
  });
  fctx.globalAlpha = 1;
  bits = bits.filter((b) => b.life > 0);
  if (bits.length) requestAnimationFrame(tickBits);
}
function paperBits(x, y) {
  if (reduceMotion) return;
  for (let i = 0; i < 42; i++) bits.push({ x, y, vx: (Math.random() - 0.5) * 7, vy: -3 - Math.random() * 4, life: 1.1, s: 2 + Math.random() * 3, c: ["#f4ede2", "#e7d3a1", "#fff6df", "#d7c4a1", "#f0d48a"][i % 5], g: false });
  requestAnimationFrame(tickBits);
}
function byRarity(cards) {
  return cards.slice().sort((a, b) => TIER[a.rarity].n - TIER[b.rarity].n);
}
function revealPack(kind, cards) {
  const ordered = byRarity(cards);
  packCards = ordered;
  current = ordered[ordered.length - 1];
  reveal.classList.remove("ready", "flash", "shock");
  reveal.dataset.show = "common";
  fan.replaceChildren();
  fan.className = "fan";
  const stage = document.getElementById("tearStage");
  stage.replaceChildren();
  const rig = document.createElement("div");
  rig.className = "pack-rig";
  const emerge = document.createElement("div");
  emerge.className = "emerge";
  const back = document.createElement("img");
  back.alt = "";
  back.src = ART + manifest.ui.card_back.file;
  emerge.append(back);
  rig.append(emerge);
  stage.append(rig);
  const booster = mountPack(rig, kind, false);
  statusEl.textContent = ui().opening;
  if (!reveal.open) reveal.showModal();
  playTear(booster, rig, ordered);
}
function playTear(booster, rig, cards) {
  booster.classList.add("shake");
  setTimeout(() => {
    booster.classList.add("tear");
    rig.classList.add("opening");
    statusEl.textContent = ui().tear;
    paper();
    const rect = booster.getBoundingClientRect();
    paperBits(rect.left + rect.width / 2, rect.top + 18);
    setTimeout(() => {
      rig.classList.add("spent");
      showCards(cards);
    }, reduceMotion ? 0 : 820);
  }, reduceMotion ? 0 : 280);
}
function cardView(card, face) {
  const frame = manifest.frames[card.rarity];
  const [x0, y0, x1, y1] = frame.window;
  const root = document.createElement("div");
  root.className = "card";
  root.dataset.rarity = card.rarity;
  const win = document.createElement("div");
  win.className = "window";
  win.style.left = (x0 / 600 * 100) + "%";
  win.style.top = (y0 / 800 * 100) + "%";
  win.style.width = ((x1 - x0) / 600 * 100) + "%";
  win.style.height = ((y1 - y0) / 800 * 100) + "%";
  const img = document.createElement("img");
  img.className = "portrait";
  img.alt = "";
  img.decoding = "async";
  img.src = face === "full" ? ART + card.portrait.file : ART + card.portrait.thumb;
  if (face === "full") img.src = ART + card.portrait.file;
  const holo = document.createElement("div");
  holo.className = "holo";
  win.append(img, holo);
  if (card.rarity === "mythic") {
    const g = document.createElement("canvas");
    g.className = "glitter";
    g.width = 120; g.height = 160;
    const gc = g.getContext("2d");
    for (let i = 0; i < 40; i++) {
      gc.fillStyle = "rgba(255,236,180," + (0.3 + Math.random() * 0.7) + ")";
      gc.fillRect(Math.random() * 120, Math.random() * 160, 1.5, 1.5);
    }
    win.append(g);
  }
  const fr = document.createElement("img");
  fr.className = "frame";
  fr.alt = "";
  fr.src = ART + frame.file;
  const sheen = document.createElement("div");
  sheen.className = "frame-sheen";
  sheen.style.maskImage = "url(\"" + ART + frame.file + "\")";
  sheen.style.webkitMaskImage = sheen.style.maskImage;
  sheen.style.maskSize = "100% 100%";
  sheen.style.webkitMaskSize = "100% 100%";
  const plate = document.createElement("div");
  plate.className = "plate";
  plate.style.top = ((y1 / 800) * 100 + 1.1) + "%";
  plate.style.height = "7.4%";
  const name = document.createElement("span");
  name.className = "name";
  name.textContent = card.person.name;
  const sub = document.createElement("span");
  sub.className = "sub";
  sub.textContent = spanText(card.person) + " · " + (REGION_NAME[lang][sceneRegion(card)] || sceneRegion(card));
  plate.append(name, sub);
  const badge = document.createElement("img");
  badge.className = "badge";
  badge.alt = "";
  badge.src = ART + manifest.badges[card.rarity].file;
  badge.style.top = ((y0 / 800) * 100 + 1) + "%";
  badge.style.width = "15%";
  root.append(win, fr, sheen, plate, badge);
  root.addEventListener("pointermove", (e) => {
    const r = root.getBoundingClientRect();
    const mx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const my = ((e.clientY - r.top) / r.height - 0.5) * 2;
    root.style.setProperty("--mx", mx.toFixed(3));
    root.style.setProperty("--my", my.toFixed(3));
  });
  root.addEventListener("pointerleave", () => {
    root.style.removeProperty("--mx");
    root.style.removeProperty("--my");
  });
  return root;
}
function settleFlip(flip) {
  if (!flip || flip.dataset.settled === "1") return false;
  flip.dataset.settled = "1";
  flip.classList.remove("go", "turn");
  flip.style.animation = "none";
  flip.style.transform = "none";
  const down = flip.querySelector(".face.down");
  const front = flip.querySelector(".face.front");
  if (down) down.style.display = "none";
  if (front) {
    front.style.transform = "none";
    front.style.backfaceVisibility = "visible";
  }
  return true;
}
function showCards(cards) {
  document.getElementById("tearStage").replaceChildren();
  fan.replaceChildren();
  reveal.classList.remove("ready");
  const ordered = byRarity(cards);
  const top = ordered[ordered.length - 1];
  fan.className = "fan" + (ordered.length > 4 ? " crowd" : ordered.length > 1 ? " trio" : "");
  let pending = ordered.length;
  const markDone = () => {
    pending -= 1;
    if (pending <= 0) reveal.classList.add("ready");
  };
  ordered.forEach((card, i) => {
    const flip = document.createElement("div");
    flip.className = "flip";
    const down = document.createElement("div");
    down.className = "face down";
    const back = document.createElement("img");
    back.alt = "";
    back.src = ART + manifest.ui.card_back.file;
    down.append(back);
    const front = document.createElement("div");
    front.className = "face front";
    front.append(cardView(card, "full"));
    flip.append(down, front);
    flip.addEventListener("click", () => { current = card; });
    fan.append(flip);
    const last = i === ordered.length - 1;
    const extra = !reduceMotion && last && ordered.length > 1 ? 460 : 0;
    const delay = reduceMotion ? 0 : i * 120 + extra;
    const armRays = () => {
      if (card.rarity === "epic" || card.rarity === "mythic") {
        reveal.dataset.show = card.rarity;
        document.getElementById("pillar").style.setProperty("--pillar", TIER[card.rarity].color);
      }
    };
    const revealFace = () => {
      armRays();
      chime(card.rarity);
      const rect = flip.getBoundingClientRect();
      burst(card.rarity, rect.left + rect.width / 2, rect.top + rect.height * 0.35);
      if (card.rarity === "mythic" && !reduceMotion) {
        reveal.classList.add("flash", "shock");
        setTimeout(() => reveal.classList.remove("flash", "shock"), 360);
      }
    };
    const finish = () => { if (settleFlip(flip)) markDone(); };
    if (reduceMotion) {
      finish();
      revealFace();
      return;
    }
    if (last && ordered.length > 1) setTimeout(armRays, Math.max(0, delay - 220));
    setTimeout(() => flip.classList.add("go"), delay);
    setTimeout(() => {
      flip.classList.add("turn");
      flip.addEventListener("animationend", (ev) => {
        if (ev.target !== flip || ev.animationName !== "turn") return;
        finish();
      });
      revealFace();
    }, delay + 420);
    setTimeout(finish, delay + 1200);
  });
  const line = ordered.map((c) => c.person.name + " · " + (RARITY_NAME[lang][c.rarity]) + (c.rarity === "mythic" ? " · " + ui().once : "")).join("  ");
  statusEl.textContent = line;
  document.getElementById("summary").textContent = line + ". " + ui().fictional;
  current = top;
}
document.getElementById("openBasic").addEventListener("click", () => { audio(); openPack("basic"); });
document.getElementById("openTen").addEventListener("click", () => { audio(); openPack("ten"); });
document.getElementById("openShop").addEventListener("click", () => showScreen("shop"));
document.getElementById("closeBtn").addEventListener("click", () => { bits = []; reveal.close(); reveal.classList.remove("flash", "shock"); });
document.getElementById("storyBtn").addEventListener("click", () => {
  if (!current) return;
  const front = fan.querySelector(".face.front");
  if (!front) return;
  if (front.dataset.story === "1") {
    front.replaceChildren(cardView(current, "full"));
    front.dataset.story = "0";
    return;
  }
  const box = document.createElement("div");
  box.className = "story-face";
  box.innerHTML = "<h2></h2><p class='meta'></p><p class='story'></p><p class='traits'></p><p class='fine'></p>";
  box.querySelector("h2").textContent = current.person.name;
  box.querySelector(".meta").textContent = spanText(current.person) + " · " + (RARITY_NAME[lang][current.rarity]) + (current.rarity === "mythic" ? " · " + ui().once : "");
  box.querySelector(".story").textContent = current.person.story;
  box.querySelector(".traits").textContent = (ERA_NAME[lang][sceneEra(current)]) + " · " + (REGION_NAME[lang][sceneRegion(current)]) + " · " + current.person.job + " · " + current.person.traits.join(" · ");
  box.querySelector(".fine").textContent = ui().fictional;
  front.replaceChildren(box);
  front.dataset.story = "1";
});

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}
async function renderPng(card) {
  const canvas = document.createElement("canvas");
  canvas.width = 600; canvas.height = 800;
  const ctx = canvas.getContext("2d");
  const frame = manifest.frames[card.rarity];
  const [x0, y0, x1, y1] = frame.window;
  const portrait = await loadImage(ART + card.portrait.file);
  const frameImg = await loadImage(ART + frame.file);
  const badge = await loadImage(ART + manifest.badges[card.rarity].file);
  ctx.save();
  roundPath(ctx, x0 - 8, y0 - 8, x1 - x0 + 16, y1 - y0 + 16, 16);
  ctx.clip();
  const dw = x1 - x0 + 16, dh = y1 - y0 + 16;
  const scale = Math.max(dw / portrait.width, dh / portrait.height);
  const sw = portrait.width * scale, sh = portrait.height * scale;
  ctx.drawImage(portrait, x0 - 8 + (dw - sw) / 2, y0 - 8 + (dh - sh) * 0.15, sw, sh);
  ctx.restore();
  ctx.drawImage(frameImg, 0, 0, 600, 800);
  const badgeW = 86;
  const badgeH = Math.round(badgeW * (badge.height / badge.width));
  ctx.drawImage(badge, x1 - badgeW * 0.72, y0 + 4, badgeW, badgeH);
  ctx.fillStyle = "#2b2233";
  ctx.textAlign = "center";
  const plateMid = y1 + Math.max(28, (800 - y1) * 0.42);
  ctx.font = "700 26px Palatino, Georgia, serif";
  ctx.fillText(card.person.name, 300, plateMid);
  ctx.font = "600 15px Trebuchet MS, sans-serif";
  ctx.fillText(spanText(card.person), 300, plateMid + 22);
  ctx.fillText(REGION_NAME[lang][sceneRegion(card)] || "", 300, plateMid + 42);
  return new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
}
function roundPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
function downloadBlob(blob) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "crowd-of-ages-" + (current ? current.seed : "card") + ".png";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1500);
}
document.getElementById("saveBtn").addEventListener("click", async () => {
  if (!current) return;
  downloadBlob(await renderPng(current));
  statusEl.textContent = ui().saved;
});
document.getElementById("shareBtn").addEventListener("click", async () => {
  if (!current) return;
  const blob = await renderPng(current);
  const file = new File([blob], "crowd-of-ages-" + current.seed + ".png", { type: "image/png" });
  try {
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title: "Crowd of Ages", text: current.person.name + " — " + ui().fictional });
      statusEl.textContent = ui().shared;
      return;
    }
  } catch (err) { if (err && err.name === "AbortError") return; }
  if (navigator.clipboard && window.ClipboardItem) {
    try {
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      statusEl.textContent = ui().copied;
      return;
    } catch (err) { /* download */ }
  }
  downloadBlob(blob);
  statusEl.textContent = ui().saved;
});

function chipRow(row, items, key) {
  row.replaceChildren();
  items.forEach((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "chip";
    button.textContent = item.name;
    button.setAttribute("aria-pressed", String(filters[key] === item.id));
    button.addEventListener("click", () => { filters[key] = item.id; renderAlbum(); });
    row.append(button);
  });
}
function hydrate(rec) {
  const person = personFromSeed(rec.seed, { era: rec.eraId, rarity: rec.rarity });
  const portrait = portraits.find((p) => p.id === rec.portraitId) || pickPortrait(person, rec.seed);
  return { seed: rec.seed, rarity: rec.rarity || person.rarity, eraId: person.era.id, portraitId: portrait.id, person, portrait };
}
function bestOwned() {
  const map = new Map();
  (state.cards || []).forEach((rec) => {
    const prev = map.get(rec.portraitId);
    if (!prev || TIER[rec.rarity].n > TIER[prev.rarity].n) map.set(rec.portraitId, rec);
  });
  return map;
}
function renderAlbum() {
  const u = ui();
  const edge = { common: "#c4b49a", uncommon: "#2a9d8f", rare: "#3d7eff", epic: "#9b5cff", mythic: "#e6b325" };
  const owned = bestOwned();
  chipRow(document.getElementById("eraRow"), [{ id: "all", name: u.all }, ...ERA_ORDER.map((id) => ({ id, name: ERA_NAME[lang][id] }))], "era");
  chipRow(document.getElementById("regionRow"), [{ id: "all", name: u.all }, ...Object.keys(REGION_NAME.en).map((id) => ({ id, name: REGION_NAME[lang][id] }))], "region");
  chipRow(document.getElementById("rarityRow"), [{ id: "all", name: u.all }, ...Object.keys(TIER).map((id) => ({ id, name: RARITY_NAME[lang][id] }))], "rarity");
  document.getElementById("foundLine").textContent = u.found(owned.size, portraits.length);
  const bars = document.getElementById("eraBars");
  bars.replaceChildren();
  ERA_ORDER.forEach((era) => {
    const all = portraits.filter((p) => p.era === era);
    const got = all.filter((p) => owned.has(p.id)).length;
    const row = document.createElement("div");
    row.className = "era-bar";
    const name = document.createElement("span");
    name.textContent = ERA_NAME[lang][era];
    const count = document.createElement("span");
    count.textContent = got + "/" + all.length;
    const track = document.createElement("div");
    track.className = "track";
    const fill = document.createElement("div");
    fill.className = "fill";
    fill.style.width = (all.length ? (got / all.length) * 100 : 0) + "%";
    track.append(fill);
    row.append(name, count, track);
    bars.append(row);
  });
  let slots = portraits.filter((p) =>
    (filters.era === "all" || p.era === filters.era) &&
    (filters.region === "all" || p.region === filters.region)
  );
  if (filters.rarity !== "all") slots = slots.filter((p) => owned.get(p.id) && owned.get(p.id).rarity === filters.rarity);
  slots.sort((a, b) => (owned.has(a.id) ? 0 : 1) - (owned.has(b.id) ? 0 : 1));
  document.getElementById("empty").hidden = slots.length > 0;
  document.getElementById("empty").textContent = u.filtered;
  const grid = document.getElementById("grid");
  grid.replaceChildren();
  slots.forEach((portrait) => {
    const rec = owned.get(portrait.id);
    const li = document.createElement("li");
    if (!rec) {
      const box = document.createElement("div");
      box.className = "mini locked";
      const frame = document.createElement("span");
      frame.className = "mini-frame";
      const sil = document.createElement("span");
      sil.className = "sil";
      frame.append(sil);
      const who = document.createElement("span");
      who.className = "who";
      who.textContent = u.locked;
      const meta = document.createElement("span");
      meta.className = "meta";
      meta.textContent = ERA_NAME[lang][portrait.era] + " · " + (REGION_NAME[lang][portrait.region] || "");
      box.append(frame, who, meta);
      li.append(box);
      grid.append(li);
      return;
    }
    const card = hydrate(rec);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "mini";
    const frame = document.createElement("span");
    frame.className = "mini-frame";
    frame.style.setProperty("--edge", edge[card.rarity]);
    const thumb = document.createElement("img");
    thumb.className = "shot";
    thumb.alt = "";
    thumb.loading = "lazy";
    thumb.decoding = "async";
    thumb.src = ART + card.portrait.thumb;
    const badge = document.createElement("img");
    badge.className = "mini-badge";
    badge.alt = "";
    badge.src = ART + manifest.badges[card.rarity].file;
    frame.append(thumb, badge);
    const who = document.createElement("span");
    who.className = "who";
    who.textContent = card.person.name;
    const meta = document.createElement("span");
    meta.className = "meta";
    meta.textContent = ERA_NAME[lang][sceneEra(card)] + " · " + (REGION_NAME[lang][sceneRegion(card)] || "") + " · " + RARITY_NAME[lang][card.rarity];
    button.append(frame, who, meta);
    button.addEventListener("click", () => {
      current = card;
      packCards = [card];
      reveal.classList.remove("ready", "flash", "shock");
      reveal.dataset.show = "common";
      fan.replaceChildren();
      document.getElementById("tearStage").replaceChildren();
      if (!reveal.open) reveal.showModal();
      showCards([card]);
    });
    li.append(button);
    grid.append(li);
  });
}

addEventListener("deviceorientation", (e) => {
  const x = Math.max(-1, Math.min(1, (e.gamma || 0) / 28));
  const y = Math.max(-1, Math.min(1, ((e.beta || 0) - 40) / 28));
  document.documentElement.style.setProperty("--mx", x.toFixed(3));
  document.documentElement.style.setProperty("--my", y.toFixed(3));
});

setupLang();
paintHome();
renderShop();
showScreen("home");
const params = new URLSearchParams(location.search);
function openFeatured(want) {
  state.left = Math.max(state.left, 1);
  let seed = 1;
  for (let s = 1; s < 8000; s++) {
    if (personFromSeed(s, { floor: "epic" }).rarity === want) { seed = s; break; }
  }
  const card = makeCard(seed, { floor: "epic" });
  state.cards.unshift({ seed: card.seed, rarity: card.rarity, eraId: card.eraId, portraitId: card.portraitId });
  state.draws += 1;
  state.left -= 1;
  save();
  paintHome();
  revealPack("legend", [card]);
}
const openParam = params.get("open");
if (openParam === "legend" || openParam === "ten" || openParam === "mythic" || openParam === "epic") {
  state.left = Math.max(state.left, 1);
  if (openParam === "mythic" || openParam === "epic") openFeatured(openParam);
  else openPack(openParam);
}
globalThis.__ages = { personFromSeed, pickPortrait, ageBandOf, manifest, openPack, openFeatured };
