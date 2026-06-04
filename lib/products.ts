export type ProductSpec = { label: string; value: string };

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  badge?: string;
  description: string;
  longDesc: string;
  specs: ProductSpec[];
  includes: string[];
  suitable: string[];
};

export const PRODUCT_CATEGORIES = [
  "Hamısı",
  "Ev üçün",
  "Ofis / Biznes",
  "Sənaye",
  "Aksesuarlar",
] as const;

export const products: Product[] = [
  {
    slug: "5-merheleli-osmoz-sistemi",
    name: "5 Mərhələli Osmoz Sistemi",
    tagline: "Evdə şüşəli su keyfiyyəti",
    category: "Ev üçün",
    badge: "Ən çox seçilən",
    description:
      "Membran texnologiyası ilə 98% çirkin, ağır metal və bakteriyanı süzür. Kompakt dizayn, kran altına asan quraşdırma.",
    longDesc:
      "Reverse osmosis texnologiyası əsasında hazırlanmış bu sistem beş ardıcıl mərhələdə suyu tam təmizləyir: mekaniki süzgəc, aktiv kömür, incə PP filtr, RO membran, post-kömür minerallaşdırma. Nəticə: miqrasiya, xlor, ağır metal, nitratlara qarşı maksimal qorunma.",
    specs: [
      { label: "Filtrasiya mərhələsi", value: "5 mərhələ" },
      { label: "RO membran məhsuldarlığı", value: "400 GPD" },
      { label: "Süzgəc effektivliyi", value: "98%" },
      { label: "Su toplama çəni", value: "10 litr" },
      { label: "Zəmanət müddəti", value: "2 il" },
      { label: "Quraşdırma", value: "Pulsuz" },
    ],
    includes: [
      "5 mərhələli filtr korpusu",
      "RO membranı (1 ədəd)",
      "3 filtr kartuşu (birinci il üçün)",
      "Kran (xrom, su keçirməyən)",
      "10 litrlik su toplama çəni",
      "Bağlantı fittinqləri və şlanqlar",
      "Peşəkar quraşdırma xidməti",
    ],
    suitable: ["Mənzil", "Villa", "Kirayə ev", "Kiçik ofis"],
  },
  {
    slug: "stolüstu-filtr",
    name: "Stolüstü Filtr Sistemi",
    tagline: "Quraşdırma tələb etmir, anında başlayır",
    category: "Ev üçün",
    description:
      "Kran başlığına qoşulur, dəqiqə içindədir. Kirayə yaşayış, tezliklə köçənlər və əlavə quraşdırma istəməyənlər üçün ideal.",
    longDesc:
      "Yerə bağlı olmayan, yığıb-aparılan filtr sistemi. Kranın su çıxışına birbaşa qoşulur. Heç bir çuxur açılmır, heç bir dəyişiklik edilmir. 3 mərhələli filtrasiya ilə xlor, tor və orta çaplı çirkləri süzür.",
    specs: [
      { label: "Filtrasiya mərhələsi", value: "3 mərhələ" },
      { label: "Axım sürəti", value: "2 L/dəqiqə" },
      { label: "Zəmanət müddəti", value: "1 il" },
      { label: "Quraşdırma", value: "Tələb olunmur" },
      { label: "Ölçü", value: "Kompakt, aparılır" },
    ],
    includes: [
      "3 mərhələli filtr bloku",
      "Universal kran adaptor dəsti",
      "2 ehtiyat kartuş (ilk il)",
      "İstifadə qaydaları (AZ / RU)",
    ],
    suitable: ["Kirayə mənzil", "Yataqxana", "Kiçik ofis", "Bağ evi"],
  },
  {
    slug: "uv-sterilizator",
    name: "UV Sterilizasiya Sistemi",
    tagline: "Kimyəvisiz bakteriya məhvetmə",
    category: "Ev üçün",
    description:
      "253.7 nm UV dalğaboyunda 99.9% bakteriya, virus və mikroorqanizmi məhv edir. Tat, rəng, qoxuya heç bir təsiri yoxdur.",
    longDesc:
      "Ultraviolet şüalanma suya kimyəvi maddə əlavə etmədən bütün canlı mikroorqanizmləri məhv edir. Xlorlamaya alternativ: doğal, kimyəvisiz su təmizlənməsi. Ev osmoz sistemlərinin son mərhələsi kimi əlavə edilə bilər.",
    specs: [
      { label: "UV dalğaboyu", value: "253.7 nm" },
      { label: "Effektivlik", value: "99.9%" },
      { label: "Axım sürəti", value: "1.5 L/dəqiqə" },
      { label: "Güc", value: "11W" },
      { label: "Zəmanət", value: "1 il" },
    ],
    includes: [
      "UV sterilizator qurğusu",
      "UV lampası (1 ədəd)",
      "220V güc adapteri",
      "Bağlantı fittinqləri",
      "Quraşdırma xidməti",
    ],
    suitable: ["Mənzil", "Villa", "Uşaq otağı", "Tibb müəssisəsi"],
  },
  {
    slug: "ofis-dispenseri",
    name: "Ofis Su Dispenseri",
    tagline: "Böyük kollektiv, daimi təmiz su",
    category: "Ofis / Biznes",
    badge: "Ofis üçün ideal",
    description:
      "Gündə onlarla işçinin su ehtiyacını qarşılayan güclü dispenser. İsti, soyuq və normal su rejimləri. 18.9L qab sistemi.",
    longDesc:
      "Ofis mühitində su istehlakını asanlaşdıran dispenser sistemi. Həm divan üstü, həm döşəmə modelləri mövcuddur. Enerji qənaəti rejimi, uşaq kilidli isti su düyməsi, asan texniki baxış.",
    specs: [
      { label: "Su rejimləri", value: "İsti / Soyuq / Normal" },
      { label: "Qab tutumu", value: "18.9 litr" },
      { label: "İsti su gücü", value: "500W" },
      { label: "Soyuducu gücü", value: "75W" },
      { label: "Zəmanət", value: "2 il" },
    ],
    includes: [
      "Dispenser qurğusu (seçilmiş model)",
      "İlk su qabı",
      "Güc kabeli",
      "Çirkab torbası",
    ],
    suitable: ["Ofis", "Müəssisə", "Mağaza", "Tibb müəssisəsi"],
  },
  {
    slug: "sənaye-filtrasiya",
    name: "Sənaye Filtrasiya Sistemi",
    tagline: "Böyük həcm, yüksək standart",
    category: "Sənaye",
    description:
      "Restoran, hotel, klinika, istehsal sahəsi kimi yüksək su tələbatlı müəssisələr üçün fərdi konfiqurə edilən sistem.",
    longDesc:
      "Müəssisənin su tələbatına, mənbə suyunun keyfiyyətinə və istifadə məqsədinə görə ayrıca layihələndirilir. Su analizi, sistem seçimi, quraşdırma, tənzimləmə və texniki baxış hamısı daxildir.",
    specs: [
      { label: "Gündəlik məhsuldarlıq", value: "1 000 – 50 000 L" },
      { label: "Sistem konfiqurasiyası", value: "Fərdi layihə" },
      { label: "İşçi təzyiq", value: "3 – 8 bar" },
      { label: "Zəmanət", value: "3 il" },
      { label: "Texniki dəstək", value: "Ömür boyu" },
    ],
    includes: [
      "Su keyfiyyəti analizi",
      "Sistem layihəsi və hesabat",
      "Bütün filtrasiya avadanlığı",
      "Nasoslar, armaturlar, idarəetmə paneli",
      "Peşəkar quraşdırma və startap",
      "Texniki sənədlər dəsti",
    ],
    suitable: ["Restoran", "Hotel", "İstehsalat", "Tibb", "Məktəb / Uşaq bağçası"],
  },
  {
    slug: "filtr-kartuslar",
    name: "Ehtiyat Filtr Kartuşları",
    tagline: "Vaxtında dəyişdirin, performansı qoruyun",
    category: "Aksesuarlar",
    description:
      "Piksel Aqua sistemlərinin bütün modellərinə uyğun orijinal ehtiyat kartuşlar. PP, Aktiv Kömür, RO Membran, UV Lampa.",
    longDesc:
      "Filtrasiya sisteminin keyfiyyəti birbaşa kartuş vəziyyətindən asılıdır. Müddəti keçmiş kartuş həm performansı azaldır, həm də bakteri inkişafına şərait yaradır. Biz hər model üçün orijinal kartuşları stokda saxlayırıq.",
    specs: [
      { label: "Mövcud növlər", value: "PP, Carbon, RO, UV" },
      { label: "Dəyişim tezliyi", value: "3 – 12 ay" },
      { label: "Uyğunluq", value: "Bütün PA modelləri" },
    ],
    includes: [
      "Seçilmiş kartuş / lampa",
      "Dəyişim qaydaları (AZ/RU)",
      "Sızdırmazlıq rezinləri",
    ],
    suitable: ["Bütün Piksel Aqua sistemləri"],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  if (category === "Hamısı") return products;
  return products.filter((p) => p.category === category);
}
