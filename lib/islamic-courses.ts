// Shared by the menu, catalog, booking form, sitemap, and server-side course database.
export const ISLAMIC_COURSE_ORDER = [
  'islamic-studies-for-beginners',
  'prophetic-seerah',
  'tafsir-for-beginners',
] as const;
export type IslamicCourse = (typeof ISLAMIC_COURSE_ORDER)[number];

export function isIslamicFoundation(slug: string): slug is IslamicCourse {
  return ISLAMIC_COURSE_ORDER.some((id) => id === slug);
}

const images: Record<IslamicCourse, string> = {
  'islamic-studies-for-beginners': '/images/course_islamic_beginners.webp',
  'prophetic-seerah': '/images/course_prophetic_seerah.webp',
  'tafsir-for-beginners': '/images/course_tafsir_beginners.webp',
};

const courses = {
  en: {
    path: 'Islamic Studies',
    'islamic-studies-for-beginners': {
      title: 'Islamic Studies for Beginners',
      focus: 'Accessible foundation for adults',
      tagline:
        'A clear adult introduction to the essentials of faith, daily worship, highlights from the Prophetic Seerah, and practical Islamic ethics — no prior study required. Designed as a broad starting point rather than a specialized Fiqh track.',
      imageAlt:
        'Open cream study notebook with fountain pen beside a neat stack of classic navy, emerald, and burgundy Islamic books and a warm brass lantern on a sunlit walnut desk',
      duration: 'Flexible',
      level: 'No prerequisites',
      syllabus: 'Faith, worship & ethics',
    },
    'prophetic-seerah': {
      title: 'Prophetic Seerah & Early Islamic History',
      focus: 'Makkah, Hijrah, Madinah & early era',
      tagline:
        'Follow the key milestones of the Prophetic Seerah from Makkah through the Hijrah to Madinah, paired with a structured introduction to early Islamic history within the approved curriculum scope.',
      imageAlt:
        'Antique brass astrolabe beside a rolled parchment scroll, burgundy and navy leather historical volumes, and open study journal on a sunlit walnut library desk',
      duration: 'Flexible',
      level: 'All levels',
      syllabus: 'Seerah & early history',
    },
    'tafsir-for-beginners': {
      title: 'Quran Tafsir for Beginners',
      focus: 'Clear meanings of selected surahs',
      tagline:
        'Understand the meanings, themes, and practical lessons of selected surahs and verses in clear, accessible language with your teacher — distinct from our advanced Quranic Sciences & Tafsir Principles methodology course.',
      imageAlt:
        'Open illuminated Mushaf on a carved wooden stand beside an open commentary book, reflection journal with silk ribbons, and brass pen on a quiet sunlit study desk',
      duration: 'Flexible',
      level: 'Beginner-friendly',
      syllabus: 'Selected surahs & verses',
    },
  },
  ar: {
    path: 'العلوم الشرعية',
    'islamic-studies-for-beginners': {
      title: 'الدراسات الإسلامية للمبتدئين',
      focus: 'مدخل واضح للبالغين دون شروط مسبقة',
      tagline:
        'مدخل ميسّر للبالغين يغطي أساسيات الإيمان والعبادات اليومية، مع لمحات من السيرة النبوية والأخلاق العملية دون اشتراط دراسة سابقة. يقدّم تأسيسًا عامًا واضحًا وليس مقررًا فقهيًا تخصصيًا.',
      imageAlt:
        'دفتر دراسة مفتوح مع قلم حبر بجانب مجموعة كتب إسلامية منظمة وفانوس نحاسي دافئ فوق مكتب خشبي مضاء بنور الصباح',
      duration: 'مرنة',
      level: 'بدون شروط مسبقة',
      syllabus: 'الإيمان والعبادات والأخلاق',
    },
    'prophetic-seerah': {
      title: 'السيرة النبوية ومدخل للتاريخ الإسلامي',
      focus: 'من مكة والهجرة إلى المدينة والتاريخ المبكر',
      tagline:
        'دراسة المحطات الرئيسية في السيرة النبوية من العهد المكي إلى الهجرة والعهد المدني، مع مدخل منهجي للتاريخ الإسلامي المبكر في حدود الفترة المعتمدة بالمنهج.',
      imageAlt:
        'أسطرلاب نحاسي أثري بجانب مخطوطة تاريخية ملفوفة ومجلدات تاريخ إسلامي ودفتر متابعة فوق مكتب خشبي في مكتبة هادئة',
      duration: 'مرنة',
      level: 'جميع المستويات',
      syllabus: 'السيرة والتاريخ المبكر',
    },
    'tafsir-for-beginners': {
      title: 'تفسير القرآن للمبتدئين',
      focus: 'شرح معاني سور وآيات مختارة بلغة ميسّرة',
      tagline:
        'شرح واضح ومبسط لمعاني سور وآيات مختارة من القرآن الكريم مع المعلم وربطها بالحياة اليومية؛ يركّز على فهم المعاني مباشرة ويختلف عن مقرر علوم القرآن وأصول التفسير المختص بالقواعد والمناهج.',
      imageAlt:
        'مصحف مفتوح على حامل خشبي بجانب كتاب تفسير ودفتر تدوين فوائد بشرائط فواصل وقلم حبر فوق مكتب دراسة مضاء طبيعيًا',
      duration: 'مرنة',
      level: 'مناسب للمبتدئين',
      syllabus: 'سور وآيات مختارة',
    },
  },
  fr: {
    path: 'Sciences Islamiques',
    'islamic-studies-for-beginners': {
      title: 'Études Islamiques pour Débutants',
      focus: 'Introduction claire pour adultes',
      tagline:
        'Une porte d’entrée accessible pour adultes couvrant les bases de la foi, les adorations quotidiennes, des repères de la Sira et l’éthique pratique — sans prérequis et distinct d’un cours spécialisé de Fiqh.',
      imageAlt:
        'Carnet d’étude ouvert avec stylo plume à côté d’une pile de livres islamiques reliés et d’une lanterne en laiton sur un bureau en noyer lumineux',
      duration: 'Flexible',
      level: 'Sans prérequis',
      syllabus: 'Foi, adoration et éthique',
    },
    'prophetic-seerah': {
      title: 'Sira Prophétique & Histoire Islamique',
      focus: 'La Mecque, Hégire, Médine et débuts',
      tagline:
        'Découvrez les étapes clés de la Sira prophétique, de La Mecque à l’Hégire et Médine, accompagnées d’une introduction structurée à l’histoire islamique des premiers temps selon le programme défini.',
      imageAlt:
        'Astrolabe ancien en laiton à côté d’un parchemin enroulé, de volumes historiques reliés et d’un carnet d’étude sur un bureau en bois éclairé naturellement',
      duration: 'Flexible',
      level: 'Tous niveaux',
      syllabus: 'Sira et histoire des débuts',
    },
    'tafsir-for-beginners': {
      title: 'Tafsir du Coran pour Débutants',
      focus: 'Sens de sourates choisies en langage clair',
      tagline:
        'Explication claire et accessible du sens de sourates et versets choisis avec votre professeur, distincte du cours avancé de Sciences du Coran & Principes d’Exégèse centré sur la méthodologie.',
      imageAlt:
        'Mushaf ouvert sur un lutrin sculpté à côté d’un ouvrage de commentaire, d’un carnet de réflexion à rubans et d’un stylo plume sur un bureau calme',
      duration: 'Flexible',
      level: 'Accessible aux débutants',
      syllabus: 'Sourates et versets choisis',
    },
  },
};

export function islamicCourse(locale: keyof typeof courses, slug: IslamicCourse) {
  return { ...courses[locale][slug], path: courses[locale].path, image: images[slug] };
}
