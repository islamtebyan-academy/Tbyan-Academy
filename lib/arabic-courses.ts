// Shared by the menu, catalog, booking form, sitemap, and server-side course database.
export const ARABIC_COURSE_ORDER = [
  'arabic-for-beginners',
  'quranic-arabic',
  'modern-standard-arabic',
] as const;
export type ArabicCourse = (typeof ARABIC_COURSE_ORDER)[number];

export function isArabicFoundation(slug: string): slug is ArabicCourse {
  return ARABIC_COURSE_ORDER.some((id) => id === slug);
}

const images: Record<ArabicCourse, string> = {
  'arabic-for-beginners': '/images/course_arabic_beginners.webp',
  'quranic-arabic': '/images/course_quranic_arabic.webp',
  'modern-standard-arabic': '/images/course_msa_conversation.webp',
};

const courses = {
  en: {
    path: 'Classical Arabic',
    'arabic-for-beginners': {
      title: 'Arabic for Beginners',
      focus: 'Private lessons from scratch',
      tagline:
        'Learn Arabic online from the alphabet with a private tutor on Zoom. Master Arabic letters, sounds, vowels (harakat), joining words, and reading and writing simple sentences at your own pace.',
      imageAlt:
        'Open cream beginner writing notebook beside a carved bamboo reed pen, antique brass inkwell, and Arabic study primer on a sunlit walnut library desk',
      duration: 'Flexible',
      level: 'Complete beginner',
      syllabus: 'Alphabet & reading',
    },
    'quranic-arabic': {
      title: 'Quranic Arabic',
      focus: 'Vocabulary, roots & verse meaning',
      tagline:
        'Learn Arabic to understand the Quran directly. Study high-frequency Quranic vocabulary, word roots, and simplified grammar to follow sentences and verses — distinct from Tajweed (pronunciation) or Tafsir.',
      imageAlt:
        'Open Mushaf on a wooden stand beside a classical Arabic lexicon, minimalist root-study notebook, and brass pen on a sunlit scholarly desk',
      duration: 'Flexible',
      level: 'Can read Arabic',
      syllabus: 'Roots & Quranic grammar',
    },
    'modern-standard-arabic': {
      title: 'Modern Standard Arabic & Conversation',
      focus: 'Live Fusha speaking & listening',
      tagline:
        'Practical Modern Standard Arabic (Fusha — not a regional dialect). Practise live listening, guided Arabic conversation, and natural everyday expressions in one-on-one Zoom lessons from day one.',
      imageAlt:
        'Open linen Arabic conversation notebook with fountain pen, matte navy over-ear headphones, and brass tabletop microphone on a sunlit study desk for live Fusha speaking practice',
      duration: 'Flexible',
      level: 'Beginner to intermediate',
      syllabus: 'Live Fusha conversation',
    },
  },
  ar: {
    path: 'اللغة العربية',
    'arabic-for-beginners': {
      title: 'العربي من الصفر',
      focus: 'دروس فردية من الحروف حتى الجمل',
      tagline:
        'تعلّم العربية من البداية في دروس فردية عبر Zoom. ابدأ بالحروف وأصواتها والحركات، ثم تكوين الكلمات وقراءة وكتابة جمل بسيطة بالتدرج حسب مستواك.',
      imageAlt:
        'دفتر تدريب مفتوح للكتابة العربية بجانب قلم خط تقليدي ومحبرة نحاسية وكتاب تأسيس لغوي فوق مكتب خشبي مضاء بنور الصباح',
      duration: 'مرنة',
      level: 'مبتدئ تمامًا',
      syllabus: 'الحروف والقراءة',
    },
    'quranic-arabic': {
      title: 'العربية لفهم القرآن',
      focus: 'مفردات القرآن والجذور وفهم الآيات',
      tagline:
        'تعلّم المفردات القرآنية الأكثر تكرارًا وجذور الكلمات والقواعد المبسطة لفهم تراكيب الجملة والآية مباشرة. هذا المسار مخصص لفهم اللغة، ويختلف عن كورس التجويد أو التفسير.',
      imageAlt:
        'مصحف مفتوح على حامل خشبي بجانب معجم لغوي ودفتر لتحليل جذور الكلمات وقلم نحاسي فوق مكتب دراسة هادئ',
      duration: 'مرنة',
      level: 'لمن يقرأ الحروف',
      syllabus: 'الجذور وقواعد الآيات',
    },
    'modern-standard-arabic': {
      title: 'الفصحى الحديثة والمحادثة',
      focus: 'استماع ومحادثة عملية بالفصحى',
      tagline:
        'عربية فصحى حديثة عملية للتواصل اليومي — فصحى سليمة وليست لهجة محلية. تدريب شفهي مباشر على الاستماع والمحادثة وتكوين جمل لمواقف الحياة اليومية من أول حصة عبر Zoom.',
      imageAlt:
        'دفتر محادثة عربية مفتوح مع قلم حبر وسماعات رأس وميكروفون مكتبي نحاسي فوق مكتب دراسة لجلسات المحادثة والاستماع بالفصحى الحديثة',
      duration: 'مرنة',
      level: 'من المبتدئ للمتوسط',
      syllabus: 'محادثة فصحى مباشرة',
    },
  },
  fr: {
    path: 'Langue Arabe',
    'arabic-for-beginners': {
      title: 'Arabe pour Débutants',
      focus: 'Cours particuliers dès l’alphabet',
      tagline:
        'Apprenez l’arabe dès l’alphabet en cours individuel sur Zoom : lettres, sons, voyelles (harakat), formation des mots, puis lecture et écriture de phrases simples à votre rythme.',
      imageAlt:
        'Cahier d’écriture arabe ouvert à côté d’un calame traditionnel, d’un encrier en laiton et d’un manuel de lecture sur un bureau en noyer baigné de lumière',
      duration: 'Flexible',
      level: 'Débutant complet',
      syllabus: 'Alphabet et lecture',
    },
    'quranic-arabic': {
      title: 'Arabe Coranique',
      focus: 'Vocabulaire, racines et sens des versets',
      tagline:
        'Apprenez l’arabe pour comprendre le Coran : vocabulaire fréquent, racines des mots et grammaire simplifiée pour saisir phrases et versets — distinct du Tajwid (prononciation) et du Tafsir.',
      imageAlt:
        'Mushaf ouvert sur un lutrin en bois à côté d’un lexique arabe, d’un carnet d’étude des racines et d’un stylo en laiton sur un bureau calme',
      duration: 'Flexible',
      level: 'Lecture acquise',
      syllabus: 'Racines et syntaxe coranique',
    },
    'modern-standard-arabic': {
      title: 'Arabe Moderne & Conversation',
      focus: 'Oral, écoute et Fusha pratique',
      tagline:
        'Arabe littéraire moderne (Fusha — et non un dialecte local) : écoute active, conversation guidée et expressions du quotidien avec entraînement oral en direct dès le premier cours sur Zoom.',
      imageAlt:
        'Carnet de conversation arabe ouvert avec stylo plume, casque audio bleu nuit et microphone de table en laiton sur un bureau d’étude pour la pratique orale en Fusha',
      duration: 'Flexible',
      level: 'Débutant à intermédiaire',
      syllabus: 'Conversation en Fusha',
    },
  },
};

export function arabicCourse(locale: keyof typeof courses, slug: ArabicCourse) {
  return { ...courses[locale][slug], path: courses[locale].path, image: images[slug] };
}
