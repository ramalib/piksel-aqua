export type Language = "az" | "ru" | "tr" | "en" | "de";

export interface NavTranslations {
  home: string;
  residential: string;
  industrial: string;
  service: string;
  certifications: string;
  about: string;
  contact: string;
  cta: string;
}

export interface TrustItem {
  label: string;
}

export interface WhyItem {
  title: string;
  desc: string;
}

export interface SolutionItem {
  title: string;
  desc: string;
}

export interface ProcessStep {
  num: string;
  title: string;
  desc: string;
}

export interface SupportItem {
  label: string;
}

export interface Translations {
  nav: NavTranslations;
  phone: string;
  hero: {
    badge: string;
    headline: string;
    subheadline: string;
    cta_primary: string;
    cta_secondary: string;
    trust: TrustItem[];
  };
  why: {
    headline: string;
    subheadline: string;
    items: WhyItem[];
  };
  solutions: {
    headline: string;
    subheadline: string;
    items: SolutionItem[];
    learn_more: string;
  };
  process: {
    headline: string;
    subheadline: string;
    steps: ProcessStep[];
  };
  certifications: {
    headline: string;
    subheadline: string;
    items: string[];
    note: string;
  };
  support: {
    headline: string;
    subheadline: string;
    items: SupportItem[];
    cta: string;
  };
  gallery: {
    headline: string;
    subheadline: string;
    note: string;
  };
  cta: {
    headline: string;
    subheadline: string;
    cta_primary: string;
    cta_whatsapp: string;
    cta_call: string;
  };
  footer: {
    description: string;
    nav_title: string;
    contact_title: string;
    follow_title: string;
    rights: string;
    whatsapp_label: string;
    service_label: string;
  };
}

export const translations: Record<Language, Translations> = {
  az: {
    nav: {
      home: "Ana Səhifə",
      residential: "Məhsullar",
      industrial: "Xidmətlər",
      service: "Sənaye Həlləri",
      certifications: "Sertifikatlar",
      about: "Haqqımızda",
      contact: "Əlaqə",
      cta: "WhatsApp ilə Əlaqə",
    },
    phone: "+994 99 937 02 02",
    hero: {
      badge: "14 İllik Təcrübə",
      headline: "Təmiz və Keyfiyyətli Su üçün Etibarlı Həllər",
      subheadline:
        "Evlər və müəssisələr üçün su təmizləmə sistemləri, peşəkar quraşdırma, texniki servis və filtr yenilənməsi xidmətləri təqdim edirik.",
      cta_primary: "WhatsApp ilə Əlaqə",
      cta_secondary: "Məhsullara Baxın",
      trust: [
        { label: "Ömür boyu servis dəstəyi" },
        { label: "Pulsuz çatdırılma və quraşdırma" },
        { label: "Sertifikatlı məhsullar" },
        { label: "24 saat servis dəstəyi" },
      ],
    },
    why: {
      headline: "Niyə Piksel Aqua?",
      subheadline:
        "Müştərilərimiz üçün keyfiyyət, etibarlılıq və davamlı dəstək.",
      items: [
        {
          title: "14 İllik Təcrübə",
          desc: "İllərin təcrübəsinə əsaslanan etibarlı həllər.",
        },
        {
          title: "Sertifikatlı Məhsullar",
          desc: "Keyfiyyəti beynəlxalq standartlarla təsdiqlənmiş sistemlər.",
        },
        {
          title: "Tam Texniki Dəstək",
          desc: "Quraşdırma, servis və filtr dəyişimi bir yerdə.",
        },
        {
          title: "Ömürboyu Servis Dəstəyi",
          desc: "Müştərilərimiz üçün uzunmüddətli texniki dəstək.",
        },
      ],
    },
    solutions: {
      headline: "Ehtiyacınıza Uyğun Həllər",
      subheadline:
        "Evdən sənayeyə qədər hər ehtiyac üçün həll.",
      learn_more: "Ətraflı →",
      items: [
        {
          title: "Ev üçün Su Təmizləmə",
          desc: "Ailəniz üçün daha təmiz və keyfiyyətli içməli su.",
        },
        {
          title: "Sənaye Sistemləri",
          desc: "Müəssisələr və istehsal sahələri üçün peşəkar həllər.",
        },
        {
          title: "Su Yumşaltma Sistemləri",
          desc: "Sərt su problemlərinin effektiv həlli.",
        },
        {
          title: "Filtrlər və Kartriclər",
          desc: "Davamlı istifadə üçün yenilənmə və ehtiyat hissələri.",
        },
      ],
    },
    process: {
      headline: "Necə İşləyirik?",
      subheadline:
        "Əlaqə saxladığınız andan texniki dəstəyə qədər, hər addım bizim tərəfimizdən idarə olunur.",
      steps: [
        {
          num: "01",
          title: "Əlaqə saxlayın",
          desc: "Bizə zəng edin və ya WhatsApp ilə yazın.",
        },
        {
          num: "02",
          title: "Ehtiyacı müəyyənləşdirək",
          desc: "Sizin üçün ən uyğun sistemi birlikdə tapaq.",
        },
        {
          num: "03",
          title: "Sistemi seçək",
          desc: "Sertifikatlı, keyfiyyətli sistemlər arasından seçim.",
        },
        {
          num: "04",
          title: "Quraşdırmanı həyata keçirək",
          desc: "Peşəkar komandamız quraşdırmanı yerinə yetirir.",
        },
        {
          num: "05",
          title: "Texniki dəstək göstərək",
          desc: "Uzunmüddətli servis dəstəyi ilə yanınızdayıq.",
        },
      ],
    },
    certifications: {
      headline: "Sertifikatlarla Təsdiqlənmiş Keyfiyyət",
      subheadline:
        "Bütün məhsullarımız beynəlxalq keyfiyyət standartlarına uyğundur.",
      items: [
        "ISO 9001:2015",
        "Uyğunluq Sertifikatları",
        "Satış Sonrası Xidmət",
        "Texniki Yoxlama Sənədləri",
      ],
      note: "Sertifikatlarla ətraflı tanış olmaq üçün bizimlə əlaqə saxlayın.",
    },
    support: {
      headline: "Satışdan Sonra da Yanınızdayıq",
      subheadline:
        "Piksel Aqua yalnız sistem satışı ilə kifayətlənmir. Komandamız quraşdırma, texniki servis, filtr dəyişimi və ehtiyat hissələri ilə müştərilərimizə uzunmüddətli dəstək göstərir.",
      items: [
        { label: "Quraşdırma" },
        { label: "Texniki Baxış" },
        { label: "Filtr Dəyişimi" },
        { label: "Təmir" },
        { label: "Ehtiyat Hissələri" },
        { label: "Yerində Servis" },
      ],
      cta: "Servis Tələbi Göndərin",
    },
    gallery: {
      headline: "Real Layihələr və Quraşdırmalar",
      subheadline:
        "Komandamızın həyata keçirdiyi quraşdırma işlərindən nümunələr.",
      note: "Daha çox iş nümunəsi üçün Instagram səhifəmizə baxın.",
    },
    cta: {
      headline: "Su Təmizləmə Sistemi Seçməkdə Köməyə Ehtiyacınız Var?",
      subheadline:
        "Komandamız sizə uyğun həlli seçməkdə kömək etməyə hazırdır.",
      cta_primary: "WhatsApp ilə Yazın",
      cta_whatsapp: "WhatsApp ilə Yazın",
      cta_call: "Zəng Edin",
    },
    footer: {
      description:
        "Ev və sənaye üçün etibarlı su filtrasiya həlləri. 14 illik təcrübə ilə texniki dəstək.",
      nav_title: "Keçidlər",
      contact_title: "Əlaqə",
      follow_title: "Bizi izləyin",
      rights: "Bütün hüquqlar qorunur.",
      whatsapp_label: "WhatsApp",
      service_label: "Servis xətti",
    },
  },

  ru: {
    nav: {
      home: "Главная",
      residential: "Домашние системы",
      industrial: "Промышленные решения",
      service: "Сервис",
      certifications: "Сертификаты",
      about: "О нас",
      contact: "Контакты",
      cta: "Позвонить",
    },
    phone: "+994 99 937 02 02",
    hero: {
      badge: "14 лет опыта",
      headline: "Чистая и надёжная вода для дома и бизнеса",
      subheadline:
        "Системы фильтрации воды, умягчители, установка и техническое обслуживание для дома и производства.",
      cta_primary: "Написать в WhatsApp",
      cta_secondary: "Смотреть системы",
      trust: [
        { label: "Бесплатная доставка и монтаж" },
        { label: "Сервис 24 часа в сутки" },
        { label: "Сертифицированные системы" },
        { label: "Рассрочка платежа" },
      ],
    },
    why: {
      headline: "Почему Piksel Aqua?",
      subheadline:
        "Мы не просто продаём фильтры. Мы обеспечиваем надёжное долгосрочное обслуживание.",
      items: [
        {
          title: "14 лет опыта",
          desc: "Практический опыт и надёжность долгосрочного сервиса.",
        },
        {
          title: "Прямые цены",
          desc: "Продажа без посредников по честным ценам.",
        },
        {
          title: "Пожизненная поддержка",
          desc: "Долгосрочная техническая помощь и обслуживание.",
        },
        {
          title: "Сертифицированные продукты",
          desc: "Системы фильтрации, соответствующие международным стандартам.",
        },
        {
          title: "Выездной сервис",
          desc: "Быстрая поддержка без транспортировки системы.",
        },
        {
          title: "Доставка по регионам",
          desc: "Доставка по Баку и по всей стране.",
        },
      ],
    },
    solutions: {
      headline: "Водные решения для дома и бизнеса",
      subheadline:
        "Системы фильтрации и очистки для бытовых и промышленных нужд.",
      learn_more: "Подробнее",
      items: [
        {
          title: "Домашняя фильтрация",
          desc: "Системы фильтрации для кухни и дома. Чистая питьевая вода для всей семьи.",
        },
        {
          title: "Промышленные системы",
          desc: "Очистка воды промышленного масштаба для заводов, ресторанов и офисов.",
        },
        {
          title: "Умягчители воды",
          desc: "Решения для жёсткой воды. Защищает технику и трубопроводы.",
        },
        {
          title: "Фильтры и картриджи",
          desc: "Оригинальные сменные картриджи. Всегда в наличии, быстрая доставка.",
        },
        {
          title: "Сервис и ремонт",
          desc: "Замена картриджей, техосмотр, ремонт и профилактическое обслуживание.",
        },
      ],
    },
    process: {
      headline: "Простой и удобный процесс",
      subheadline:
        "От обращения до установки — все этапы выполняет наша команда.",
      steps: [
        {
          num: "01",
          title: "Оставьте заявку",
          desc: "Позвоните или напишите в WhatsApp. Мы быстро ответим.",
        },
        {
          num: "02",
          title: "Подбор системы",
          desc: "Рекомендуем оптимальное решение под ваши нужды.",
        },
        {
          num: "03",
          title: "Установка",
          desc: "Профессиональный монтаж и полное тестирование системы.",
        },
        {
          num: "04",
          title: "Постоянная поддержка",
          desc: "Замена картриджей, техосмотр и любое обслуживание.",
        },
        {
          num: "05",
          title: "Техническое обслуживание",
          desc: "Долгосрочная техническая поддержка — всегда рядом.",
        },
      ],
    },
    certifications: {
      headline: "Сертифицированные продукты и техническая надёжность",
      subheadline:
        "Используемые нами системы подтверждены международными сертификатами.",
      items: [
        "ISO 9001:2015",
        "Сертификаты соответствия",
        "Техническая квалификация",
        "Партнёрство с производителями",
      ],
      note: "Свяжитесь с нами для ознакомления с сертификатами.",
    },
    support: {
      headline: "Поддержка после установки",
      subheadline:
        "Наша команда всегда готова помочь с заменой картриджей, техосмотром и запчастями.",
      items: [
        { label: "Поддержка 24 часа" },
        { label: "Замена картриджей" },
        { label: "Выездной сервис" },
        { label: "Оригинальные запчасти" },
        { label: "Постоянный техконтроль" },
        { label: "Выезд по регионам" },
      ],
      cta: "Запросить сервис",
    },
    gallery: {
      headline: "Реальные проекты и установки",
      subheadline: "Примеры работ, выполненных нашей командой.",
      note: "Больше примеров смотрите в нашем Instagram.",
    },
    cta: {
      headline: "Выберите правильную систему для чистой воды",
      subheadline: "Свяжитесь с нами, и мы подберём подходящее решение.",
      cta_primary: "Получить консультацию",
      cta_whatsapp: "Написать в WhatsApp",
      cta_call: "Позвонить",
    },
    footer: {
      description:
        "Надёжные решения для фильтрации воды для дома и производства. 14 лет опыта и технической поддержки.",
      nav_title: "Навигация",
      contact_title: "Контакты",
      follow_title: "Мы в соцсетях",
      rights: "Все права защищены.",
      whatsapp_label: "WhatsApp",
      service_label: "Сервисная линия",
    },
  },

  tr: {
    nav: {
      home: "Ana Sayfa",
      residential: "Ev Sistemleri",
      industrial: "Endüstriyel Çözümler",
      service: "Servis",
      certifications: "Sertifikalar",
      about: "Hakkımızda",
      contact: "İletişim",
      cta: "Ara",
    },
    phone: "+994 99 937 02 02",
    hero: {
      badge: "14 Yıllık Deneyim",
      headline: "Temiz ve Güvenilir Su Çözümleri",
      subheadline:
        "Ev ve endüstri için su filtrasyonu, yumuşatma sistemleri, kurulum ve teknik servis hizmetleri.",
      cta_primary: "WhatsApp ile İletişim",
      cta_secondary: "Sistemlere Bak",
      trust: [
        { label: "Ücretsiz teslimat ve kurulum" },
        { label: "7/24 servis desteği" },
        { label: "Sertifikalı sistemler" },
        { label: "Taksit ödeme imkânı" },
      ],
    },
    why: {
      headline: "Neden Piksel Aqua?",
      subheadline:
        "Sadece filtre satmıyoruz. Uzun vadeli kullanım, teknik destek ve güvenilir servis sunuyoruz.",
      items: [
        {
          title: "14 Yıllık Deneyim",
          desc: "Pratik deneyim ve uzun vadeli servis güvenilirliği.",
        },
        {
          title: "Doğrudan Fiyatlar",
          desc: "Aracısız, doğrudan satış fiyatları.",
        },
        {
          title: "Ömür Boyu Servis",
          desc: "Uzun vadeli teknik yardım ve bakım hizmeti.",
        },
        {
          title: "Sertifikalı Ürünler",
          desc: "Uluslararası standartlara uygun sertifikalı sistemler.",
        },
        {
          title: "Yerinde Teknik Servis",
          desc: "Sistemi taşımadan hızlı destek.",
        },
        {
          title: "Bölgesel Teslimat",
          desc: "Bakü içi ve yurt içi teslimat hizmeti.",
        },
      ],
    },
    solutions: {
      headline: "Eviniz ve İşletmeniz için Su Çözümleri",
      subheadline:
        "Konut ve endüstriyel ihtiyaçlara yönelik filtrasyon ve arıtma sistemleri.",
      learn_more: "Daha fazla",
      items: [
        {
          title: "Ev Su Filtrasyonu",
          desc: "Mutfak ve ev su filtrasyon sistemleri. Aileniz için temiz içme suyu.",
        },
        {
          title: "Endüstriyel Sistemler",
          desc: "Fabrika, restoran, ofis ve üretim tesisleri için büyük ölçekli su arıtma.",
        },
        {
          title: "Su Yumuşatıcılar",
          desc: "Sert su sorunlarını çözen yumuşatma sistemleri. Cihazları ve boruları korur.",
        },
        {
          title: "Filtre ve Kartuşlar",
          desc: "Orijinal yedek filtre kartuşları. Hızlı teslimat ile sürekli stok.",
        },
        {
          title: "Servis ve Onarım",
          desc: "Kartuş değişimi, teknik bakım, onarım ve önleyici servis hizmetleri.",
        },
      ],
    },
    process: {
      headline: "Basit ve Rahat Hizmet Süreci",
      subheadline:
        "Başvurudan kuruluma kadar tüm aşamalar ekibimiz tarafından gerçekleştirilir.",
      steps: [
        {
          num: "01",
          title: "Başvurun",
          desc: "Arayın ya da WhatsApp'tan yazın. Ekibimiz hızla iletişime geçer.",
        },
        {
          num: "02",
          title: "Sistem Seçimi",
          desc: "İhtiyacınıza en uygun sistem önerilir.",
        },
        {
          num: "03",
          title: "Kurulum",
          desc: "Teknik ekibimiz profesyonel kurulum ve tam test yapar.",
        },
        {
          num: "04",
          title: "Sürekli Destek",
          desc: "Kartuş değişimi, bakım ve her türlü servis için yanınızdayız.",
        },
        {
          num: "05",
          title: "Teknik Destek",
          desc: "Uzun vadeli servis desteği — her zaman yanınızdayız.",
        },
      ],
    },
    certifications: {
      headline: "Sertifikalı Ürünler ve Teknik Güvenilirlik",
      subheadline:
        "Kullandığımız sistemler uluslararası sertifikalarla onaylanmış teknik standartlara uygundur.",
      items: [
        "ISO 9001:2015",
        "Uygunluk Sertifikaları",
        "Teknik Yeterlilik",
        "Üretici Ortaklığı",
      ],
      note: "Sertifikalar hakkında bilgi almak için bizimle iletişime geçin.",
    },
    support: {
      headline: "Kurulumdan Sonra da Yanınızdayız",
      subheadline:
        "Kartuş değişimi, teknik bakım, servis ve yedek parçalar için ekibimiz her zaman destek verir.",
      items: [
        { label: "7/24 servis desteği" },
        { label: "Kartuş değişim hizmeti" },
        { label: "Yerinde teknik servis" },
        { label: "Orijinal yedek parçalar" },
        { label: "Sürekli teknik denetim" },
        { label: "Bölgelere servis çıkışı" },
      ],
      cta: "Servis talep et",
    },
    gallery: {
      headline: "Gerçek Projeler ve Kurulumlar",
      subheadline: "Ekibimizin gerçekleştirdiği kurulum çalışmalarından örnekler.",
      note: "Daha fazla örnek için Instagram sayfamıza bakın.",
    },
    cta: {
      headline: "Temiz Su için Doğru Sistemi Seçin",
      subheadline:
        "Bizimle iletişime geçin, ihtiyacınıza uygun sistemi birlikte belirleyelim.",
      cta_primary: "Ücretsiz Danışmanlık Alın",
      cta_whatsapp: "WhatsApp'tan Yazın",
      cta_call: "Arayın",
    },
    footer: {
      description:
        "Ev ve endüstri için güvenilir su filtrasyon çözümleri. 14 yıllık deneyim ve teknik destek.",
      nav_title: "Bağlantılar",
      contact_title: "İletişim",
      follow_title: "Bizi takip edin",
      rights: "Tüm hakları saklıdır.",
      whatsapp_label: "WhatsApp",
      service_label: "Servis hattı",
    },
  },

  en: {
    nav: {
      home: "Home",
      residential: "Residential Systems",
      industrial: "Industrial Solutions",
      service: "Service",
      certifications: "Certifications",
      about: "About Us",
      contact: "Contact",
      cta: "Call Us",
    },
    phone: "+994 99 937 02 02",
    hero: {
      badge: "14 Years of Experience",
      headline: "Clean & Reliable Water Solutions",
      subheadline:
        "Water filtration, softening systems, installation and technical service for homes and industry.",
      cta_primary: "Contact via WhatsApp",
      cta_secondary: "View Systems",
      trust: [
        { label: "Free delivery & installation" },
        { label: "24-hour service support" },
        { label: "Certified systems" },
        { label: "Instalment payment available" },
      ],
    },
    why: {
      headline: "Why Piksel Aqua?",
      subheadline:
        "We don't just sell filters. We provide long-term use, technical support and reliable service.",
      items: [
        {
          title: "14 Years of Experience",
          desc: "Practical expertise and long-term service reliability.",
        },
        {
          title: "Direct Pricing",
          desc: "Straightforward prices with no middlemen.",
        },
        {
          title: "Lifetime Service Support",
          desc: "Long-term technical assistance and maintenance.",
        },
        {
          title: "Certified Products",
          desc: "Filtration systems meeting international standards.",
        },
        {
          title: "On-Site Technical Service",
          desc: "Fast support without requiring system transport.",
        },
        {
          title: "Regional Delivery",
          desc: "Delivery coverage across Baku and nationwide.",
        },
      ],
    },
    solutions: {
      headline: "Water Solutions for Home & Business",
      subheadline:
        "Filtration and purification systems tailored to residential and industrial needs.",
      learn_more: "Learn more",
      items: [
        {
          title: "Residential Filtration",
          desc: "Kitchen and household water filtration systems. Clean drinking water for your family.",
        },
        {
          title: "Industrial Systems",
          desc: "Large-scale water purification for factories, restaurants, offices and production facilities.",
        },
        {
          title: "Water Softeners",
          desc: "Softening systems that solve hard water problems. Protects appliances and piping.",
        },
        {
          title: "Filters & Cartridges",
          desc: "Original replacement filter cartridges. Always in stock with fast delivery.",
        },
        {
          title: "Service & Repair",
          desc: "Cartridge replacement, technical inspection, repair and preventive maintenance.",
        },
      ],
    },
    process: {
      headline: "Simple & Convenient Process",
      subheadline:
        "From enquiry to installation, every step is handled by our team.",
      steps: [
        {
          num: "01",
          title: "Get in Touch",
          desc: "Call or message via WhatsApp. Our team responds quickly.",
        },
        {
          num: "02",
          title: "System Selection",
          desc: "We recommend the most suitable system for your needs.",
        },
        {
          num: "03",
          title: "Installation",
          desc: "Professional installation and full system testing by our technicians.",
        },
        {
          num: "04",
          title: "Ongoing Support",
          desc: "Cartridge replacement, inspection and all service needs covered.",
        },
        {
          num: "05",
          title: "Technical Support",
          desc: "Long-term technical support — we stay with you.",
        },
      ],
    },
    certifications: {
      headline: "Certified Products & Technical Reliability",
      subheadline:
        "The systems we use are validated by international certifications and meet technical standards.",
      items: [
        "ISO 9001:2015",
        "Conformity Certificates",
        "Technical Qualification",
        "Manufacturer Partnership",
      ],
      note: "Contact us to view our full certification documentation.",
    },
    support: {
      headline: "We Stay With You After Installation",
      subheadline:
        "Our team is always available for cartridge replacement, inspection, service and spare parts.",
      items: [
        { label: "24-hour service support" },
        { label: "Cartridge replacement service" },
        { label: "On-site technical service" },
        { label: "Original spare parts" },
        { label: "Continuous technical monitoring" },
        { label: "Regional service coverage" },
      ],
      cta: "Request service",
    },
    gallery: {
      headline: "Real Projects & Installations",
      subheadline: "Examples of installation work carried out by our team.",
      note: "Follow us on Instagram for more installation photos.",
    },
    cta: {
      headline: "Choose the Right System for Clean Water",
      subheadline:
        "Get in touch and we'll help you identify the best solution for your home or business.",
      cta_primary: "Get Free Consultation",
      cta_whatsapp: "Message on WhatsApp",
      cta_call: "Call Now",
    },
    footer: {
      description:
        "Reliable water filtration solutions for homes and industry. 14 years of experience and technical support.",
      nav_title: "Navigation",
      contact_title: "Contact",
      follow_title: "Follow us",
      rights: "All rights reserved.",
      whatsapp_label: "WhatsApp",
      service_label: "Service line",
    },
  },

  de: {
    nav: {
      home: "Startseite",
      residential: "Heimsysteme",
      industrial: "Industrielle Lösungen",
      service: "Service",
      certifications: "Zertifikate",
      about: "Über uns",
      contact: "Kontakt",
      cta: "Anrufen",
    },
    phone: "+994 99 937 02 02",
    hero: {
      badge: "14 Jahre Erfahrung",
      headline: "Saubere & Zuverlässige Wasserlösungen",
      subheadline:
        "Wasserfiltrierung, Enthärtungssysteme, Installation und technischer Service für Heim und Industrie.",
      cta_primary: "WhatsApp Kontakt",
      cta_secondary: "Systeme ansehen",
      trust: [
        { label: "Kostenlose Lieferung & Installation" },
        { label: "24-Stunden-Service" },
        { label: "Zertifizierte Systeme" },
        { label: "Ratenzahlung möglich" },
      ],
    },
    why: {
      headline: "Warum Piksel Aqua?",
      subheadline:
        "Wir verkaufen nicht nur Filter. Wir bieten langfristigen Einsatz, technischen Support und zuverlässigen Service.",
      items: [
        {
          title: "14 Jahre Erfahrung",
          desc: "Praktische Expertise und langfristige Servicezuverlässigkeit.",
        },
        {
          title: "Direktpreise",
          desc: "Faire Preise ohne Zwischenhändler.",
        },
        {
          title: "Lebenslanger Service",
          desc: "Langfristige technische Unterstützung und Wartung.",
        },
        {
          title: "Zertifizierte Produkte",
          desc: "Filtrierungssysteme nach internationalen Standards.",
        },
        {
          title: "Vor-Ort-Service",
          desc: "Schnelle Unterstützung ohne Systemtransport.",
        },
        {
          title: "Regionale Lieferung",
          desc: "Lieferung in Baku und landesweit.",
        },
      ],
    },
    solutions: {
      headline: "Wasserlösungen für Zuhause und Betrieb",
      subheadline:
        "Filtrations- und Reinigungssysteme für Wohn- und Industriebedarf.",
      learn_more: "Mehr erfahren",
      items: [
        {
          title: "Heimfiltrierung",
          desc: "Küchen- und Hauswasserfiltrierungssysteme. Sauberes Trinkwasser für Ihre Familie.",
        },
        {
          title: "Industriesysteme",
          desc: "Großmaßstäbliche Wasserreinigung für Fabriken, Restaurants und Büros.",
        },
        {
          title: "Wasserenthärter",
          desc: "Enthärtungssysteme für Hartwater. Schützt Geräte und Rohrleitungen.",
        },
        {
          title: "Filter & Kartuschen",
          desc: "Original-Ersatzfilterpatronen. Immer vorrätig, schnelle Lieferung.",
        },
        {
          title: "Service & Reparatur",
          desc: "Kartuschenersatz, technische Inspektion, Reparatur und Wartung.",
        },
      ],
    },
    process: {
      headline: "Einfacher und bequemer Prozess",
      subheadline:
        "Von der Anfrage bis zur Installation wird alles von unserem Team erledigt.",
      steps: [
        {
          num: "01",
          title: "Kontakt aufnehmen",
          desc: "Anrufen oder WhatsApp schreiben. Wir antworten schnell.",
        },
        {
          num: "02",
          title: "Systemauswahl",
          desc: "Wir empfehlen das passende System für Ihre Bedürfnisse.",
        },
        {
          num: "03",
          title: "Installation",
          desc: "Professionelle Installation und vollständiger Systemtest.",
        },
        {
          num: "04",
          title: "Laufende Unterstützung",
          desc: "Kartuschenersatz, Inspektion und alle Serviceleistungen.",
        },
        {
          num: "05",
          title: "Technischer Support",
          desc: "Langfristiger technischer Support — wir bleiben an Ihrer Seite.",
        },
      ],
    },
    certifications: {
      headline: "Zertifizierte Produkte & Technische Zuverlässigkeit",
      subheadline:
        "Die von uns verwendeten Systeme sind durch internationale Zertifizierungen validiert.",
      items: [
        "ISO 9001:2015",
        "Konformitätszertifikate",
        "Technische Qualifikation",
        "Herstellerpartnerschaft",
      ],
      note: "Kontaktieren Sie uns für vollständige Zertifizierungsdokumentation.",
    },
    support: {
      headline: "Wir bleiben auch nach der Installation an Ihrer Seite",
      subheadline:
        "Unser Team steht immer für Kartuschenersatz, Inspektion, Service und Ersatzteile bereit.",
      items: [
        { label: "24-Stunden-Service" },
        { label: "Kartuschenersatz-Service" },
        { label: "Vor-Ort-Techniker" },
        { label: "Original-Ersatzteile" },
        { label: "Kontinuierliche Überwachung" },
        { label: "Regionaler Service" },
      ],
      cta: "Service anfordern",
    },
    gallery: {
      headline: "Echte Projekte & Installationen",
      subheadline: "Beispiele von Installationsarbeiten unseres Teams.",
      note: "Folgen Sie uns auf Instagram für mehr Installationsfotos.",
    },
    cta: {
      headline: "Wählen Sie das richtige System für sauberes Wasser",
      subheadline:
        "Nehmen Sie Kontakt auf und wir finden gemeinsam die beste Lösung.",
      cta_primary: "Kostenlose Beratung",
      cta_whatsapp: "WhatsApp schreiben",
      cta_call: "Jetzt anrufen",
    },
    footer: {
      description:
        "Zuverlässige Wasserfiltrierungslösungen für Heim und Industrie. 14 Jahre Erfahrung.",
      nav_title: "Navigation",
      contact_title: "Kontakt",
      follow_title: "Folgen Sie uns",
      rights: "Alle Rechte vorbehalten.",
      whatsapp_label: "WhatsApp",
      service_label: "Service-Hotline",
    },
  },
};
