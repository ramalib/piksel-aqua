export type ServiceStep = {
  num: string;
  title: string;
  desc: string;
};

export type SiteService = {
  slug: string;
  name: string;
  tagline: string;
  shortDesc: string;
  longDesc: string;
  bullets: string[];
  steps: ServiceStep[];
  includes: string[];
  whenNeeded: string[];
  duration?: string;
};

export const siteServices: SiteService[] = [
  {
    slug: "qurashdirma",
    name: "Quraşdırma Xidməti",
    tagline: "Peşəkar quraşdırma, sıfır narahatlıq",
    shortDesc:
      "Sertifikatlı texniklərimiz sistemi quraşdırır, sınaqdan keçirir, başlangıcdan işə salır. Siz sadəcə içirsiniz.",
    longDesc:
      "Sistem alışından sonrakı bütün proses bizim üzərimizədir. Texnik gəlib vəziyyəti qiymətləndirir, ən optimal quraşdırma nöqtəsini müəyyən edir, bütün bağlantıları edir, sızdırmazlıq testini keçirir və sistemi işə salır. Siz evdən çıxmadan hər şey hazır olur.",
    bullets: [
      "Quraşdırma üçün əlavə ödəniş yoxdur",
      "Sertifikatlı texnik, reytinqli komanda",
      "Bakı daxilində eyni gün quraşdırma",
    ],
    steps: [
      { num: "01", title: "Zəng / WhatsApp", desc: "Sistemi seçin, quraşdırma üçün müraciət edin." },
      { num: "02", title: "Texnik gəlir", desc: "Komandamız razılaşdırılmış vaxtda mənzilinizə gəlir." },
      { num: "03", title: "Quraşdırma", desc: "Sistem quraşdırılır, bütün bağlantılar sınanır." },
      { num: "04", title: "Startap və izah", desc: "Sistem işə salınır, istifadə qaydaları izah edilir." },
    ],
    includes: [
      "Texniki qiymətləndirmə",
      "Bütün bağlantı işləri",
      "Sızdırmazlıq testi",
      "Sistem startapı",
      "İstifadəçi instruktajı",
    ],
    whenNeeded: [
      "Yeni sistem aldığınızda",
      "Köhnə sistemi dəyişdirdiyinizdə",
      "Köçdükdə sistemi aparmaq istəyirsiniz",
    ],
    duration: "1 – 2 saat",
  },
  {
    slug: "filtr-deyishimi",
    name: "Filtr Dəyişimi",
    tagline: "Vaxtında dəyişin, keyfiyyəti qoruyun",
    shortDesc:
      "Kartuş müddəti keçdikdə sistem filtrasiyadan çox bakteriya yuvası olur. Biz gəlib dəyişirik. Siz sadəcə xatırladırsınız.",
    longDesc:
      "Filtrasiya sisteminin ürəyi kartuşlardır. Müddəti keçmiş kartuş hemm performansı aşağı salır, həm də mikrobiyal çirklənmə riskini artırır. Texnikimiz gəlib bütün kartuşları dəyişir, yeni dövrün başlandığını qeyd edir və növbəti dəyişim tarixini xatırladır.",
    bullets: [
      "Orijinal kartuşlar, stokda hazırdır",
      "Gəliş + dəyişim, pulsuz növbəti planlaşdırma",
      "Kartriç tarixi yazılı qeyd edilir",
    ],
    steps: [
      { num: "01", title: "Xatırlatma alırsınız", desc: "Biz özümüz WhatsApp ilə xatırladırıq." },
      { num: "02", title: "Texnik gəlir", desc: "Razılaşdırılmış gündə, orijinal kartuşlarla." },
      { num: "03", title: "Dəyişim", desc: "Bütün kartuşlar dəyişilir, sistem yuyulur." },
      { num: "04", title: "Yeni dövrün başlanğıcı", desc: "Növbəti dəyişim tarixi qeyd edilib xatırladılır." },
    ],
    includes: [
      "Bütün kartuşların dəyişimi",
      "Sistem yuyunması",
      "Sızdırmazlıq yoxlaması",
      "Növbəti dəyişim xatırlatması",
    ],
    whenNeeded: [
      "Hər 3–6 ayda bir (PP, Carbon kartuşlar)",
      "Hər 12–24 ayda bir (RO membranı)",
      "Hər il UV lampası",
      "Su dadı, qoxusu dəyişdikdə",
    ],
    duration: "30 – 60 dəqiqə",
  },
  {
    slug: "texniki-baxis",
    name: "Texniki Baxış",
    tagline: "İllik yoxlama, böyük problem yoxdur",
    shortDesc:
      "Hər şey yaxşı görünə bilər, amma bir yoxlama çox şeyi ortaya çıxarır. Profilaktik baxış xərcini ortadan qaldırır.",
    longDesc:
      "Sistemin bütün komponentləri, bağlantılar, membran vəziyyəti, axım sürəti, sistem təzyiqi yoxlanılır. Xəraba aparmadan əvvəl xəbər verilir. Texniki hesabat yazılı verilir.",
    bullets: [
      "Tam sistem diaqnostikası",
      "Yazılı texniki hesabat",
      "Kiçik təmirlər yoxlama daxilindədir",
    ],
    steps: [
      { num: "01", title: "Müraciət", desc: "WhatsApp ilə baxış vaxtı razılaşdırın." },
      { num: "02", title: "Diaqnostika", desc: "Bütün komponentlər, axım, təzyiq yoxlanır." },
      { num: "03", title: "Tapıntılar", desc: "Texnik tapıntıları izah edir, önəm sırasına görə sıralayır." },
      { num: "04", title: "Hesabat", desc: "Yazılı texniki hesabat və növbəti baxış planı verilir." },
    ],
    includes: [
      "Tam diaqnostika yoxlaması",
      "Axım sürəti ölçümü",
      "Təzyiq testi",
      "Sızdırmazlıq yoxlaması",
      "Yazılı texniki hesabat",
      "Tövsiyə planı",
    ],
    whenNeeded: [
      "Hər ildə bir dəfə (profilaktik)",
      "Sistemin davranışı dəyişdikdə",
      "Su dadı qeyri-adi göründükdə",
      "Sistem alışından 2 il sonra",
    ],
    duration: "1 – 1.5 saat",
  },
  {
    slug: "su-analizi",
    name: "Su Keyfiyyəti Analizi",
    tagline: "Görünmədən zərər verməsin",
    shortDesc:
      "Kranınızdan gələn suyun real vəziyyətini öyrənin. Analiz nəticəsinə görə sizə uyğun sistem tövsiyə edilir.",
    longDesc:
      "Mənbə suyundakı mineral səviyyəsi, xlor, nitratlər, ağır metal konsentrasiyası, pH dəyəri ölçülür. Nəticə yazılı hesabat kimi verilir. Bu məlumatlara əsasən sizin evinizdə, ofisinizde hansı sistemin lazım olduğunu dəqiq müəyyən edə bilirik.",
    bullets: [
      "Sertifikatlı test avadanlığı ilə ölçüm",
      "Yazılı analiz hesabatı",
      "Analiz nəticəsinə görə pulsuz sistem tövsiyəsi",
    ],
    steps: [
      { num: "01", title: "Nümunə götürülür", desc: "Texnik sizin evinizdən su nümunəsi götürür." },
      { num: "02", title: "Analiz", desc: "Sertifikatlı cihazlarla çoxlu parametr ölçülür." },
      { num: "03", title: "Hesabat", desc: "Nəticə yazılı hesabat şəklində sizə verilir." },
      { num: "04", title: "Tövsiyə", desc: "Analiz əsasında ən uyğun sistem tövsiyə edilir." },
    ],
    includes: [
      "Evdə su nümunəsi götürülməsi",
      "Çox parametrli analiz",
      "pH, sərtlik, xlor, nitrat ölçümü",
      "Yazılı hesabat",
      "Pulsuz sistem tövsiyəsi",
    ],
    whenNeeded: [
      "Yeni sistemə qərar verməzdən əvvəl",
      "Suyun dadı, rəngi, qoxusu dəyişdikdə",
      "Yeni yaşayış yerinə köçdükdə",
      "Mövcud sistemin effektivliyini sınamaq üçün",
    ],
    duration: "2 – 3 iş günü (nəticə üçün)",
  },
  {
    slug: "sənaye-həlləri",
    name: "Sənaye Filtrasiya Həlləri",
    tagline: "Böyük həcmlər üçün fərdi layihə",
    shortDesc:
      "Restoran, hotel, istehsal sahəsi, klinika: hər müəssisənin su tələbatı fərqlidir. Biz fərdi həll hazırlayırıq.",
    longDesc:
      "Müəssisənin gündəlik su istehlakı, mənbə suyunun parametrləri, istifadə məqsədi analiz edilir. Ona görə bir layihə hazırlanır, avadanlıq seçilir, quraşdırılır, tənzimlənir. Sonrası üçün texniki dəstək müqaviləsi imzalanır.",
    bullets: [
      "Su analizi + fərdi sistem layihəsi",
      "Ticarət, istehsal, tibb: bütün sektorlar",
      "Uzunmüddətli texniki dəstək müqaviləsi",
    ],
    steps: [
      { num: "01", title: "Ziyarət", desc: "Texnik mühəndis müəssisəyə gəlib vəziyyəti qiymətləndirir." },
      { num: "02", title: "Layihə", desc: "Su analizi əsasında sistem layihəsi hazırlanır." },
      { num: "03", title: "Quraşdırma", desc: "Avadanlıq gətirilib peşəkar şəkildə quraşdırılır." },
      { num: "04", title: "Startap + Baxış", desc: "Sistem işə salınır, texniki dəstək müqaviləsi imzalanır." },
    ],
    includes: [
      "Müəssisəyə ilkin ziyarət",
      "Su keyfiyyəti analizi",
      "Sistem layihəsi və xərc smetası",
      "Bütün avadanlığın çatdırılması",
      "Peşəkar quraşdırma",
      "Texniki dəstək müqaviləsi",
    ],
    whenNeeded: [
      "Yeni restoran / hotel açarkən",
      "Su xərclərini azaltmaq istədikdə",
      "Cari sistemin yetərli olmadığı hallarda",
      "Sanitariya standartlarına uyğunluq tələb olunduqda",
    ],
  },
  {
    slug: "zəmanət-xidməti",
    name: "Zəmanət Xidməti",
    tagline: "Hər problem zəmanət çərçivəsindədir",
    shortDesc:
      "Piksel Aqua-dan aldığınız hər sistemin zəmanəti bizimdir. Problem yaranırsa, biz gəlirik. Əlavə ödəniş yoxdur.",
    longDesc:
      "Zəmanət müddəti daxilində sistem nasazlığı, qüsurlu komponent, quraşdırma xətası kimi problemlər tamamilə bizimlə həll olunur. Zəmanət çərçivəsini aşan hallarda müştərini əvvəlcədən məlumatlandırırıq.",
    bullets: [
      "Sistem alışından 2 il tam zəmanət",
      "Nasazlıq gündə həll edilir",
      "Zəmanət müddəti uzadıla bilər",
    ],
    steps: [
      { num: "01", title: "Bildiriş", desc: "WhatsApp ilə problemi bildirin, foto göndərin." },
      { num: "02", title: "Qiymətləndirmə", desc: "Texnik uzaqdan qiymətləndirir, gəliş vaxtı bildirilir." },
      { num: "03", title: "Təmir", desc: "Texnik gəlib problemi həll edir." },
      { num: "04", title: "Zəmanət yeniləmə", desc: "Təmir sonrası zəmanət dövrü yenilənir." },
    ],
    includes: [
      "İşçi qüsurlarının aradan qaldırılması",
      "Qüsurlu komponentlərin dəyişimi",
      "Texniki diaqnostika",
      "Zəmanət bərpası",
    ],
    whenNeeded: [
      "Sistem alışından sonra ilk 2 ildə",
      "Anormal su dadı / qoxusu yarandıqda",
      "Sızmа, basınc itkisi, axım azalması baş verdikdə",
    ],
    duration: "24 saat ərzində reaksiya",
  },
];

export function getService(slug: string): SiteService | undefined {
  return siteServices.find((s) => s.slug === slug);
}
