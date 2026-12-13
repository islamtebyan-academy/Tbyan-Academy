// Shared by the menu, catalog, booking form and server-side course database.
export const QURAN_COURSE_ORDER = ['quran-reading', 'quran-tajweed', 'quran-memorization'] as const;
type QuranCourse = typeof QURAN_COURSE_ORDER[number];

export function isQuranFoundation(slug: string): slug is QuranCourse {
  return QURAN_COURSE_ORDER.some(id => id === slug);
}

const images = {
  'quran-reading': '/images/course_reading.webp',
  'quran-tajweed': '/images/course_tajweed.webp',
  'quran-memorization': '/images/course_hifz.webp',
};

const courses = {
  en: {
    path: 'Quran & Tajweed',
    'quran-reading': {
      title: 'Quran Reading & Recitation',
      focus: 'Private lessons for adults',
      tagline: 'Learn to read the Quran as an adult in one-on-one Zoom lessons. Your teacher starts at your level, from the first Arabic letters to fluent recitation.',
      imageAlt: 'Open classical Mushaf resting on a carved walnut book stand on a serene sunlit desk beside a glowing brass lantern and library shelves for adult Quran reading lessons',
      duration: 'Flexible', level: 'All levels', syllabus: 'Quran reading',
    },
    'quran-tajweed': {
      title: 'Tajweed & Pronunciation',
      focus: 'Live recitation correction',
      tagline: 'Recite to your teacher on Zoom. Work on articulation points (makharij), apply Tajweed rules and repeat each corrected phrase in the flow of the verse.',
      imageAlt: 'Open illuminated Mushaf on a wooden stand with a brass reading pointer, open Tajweed notebook, and dark over-ear headphones for live recitation correction',
      duration: 'Flexible', level: 'Can read Arabic', syllabus: 'Tuhfat al-Atfal',
    },
    'quran-memorization': {
      title: 'Quran Memorization (Hifz) with Isnad',
      focus: 'Individual Hifz and revision',
      tagline: 'Build a personal plan for new verses, revision and recitation from memory. Your teacher adjusts the pace to your recall and explains the requirements of the approved Isnad pathway.',
      imageAlt: 'Open emerald-and-gold Mushaf with colored revision bookmark ribbons beside a daily memorization tracker notebook and fountain pen on a sunlit study desk',
      duration: 'Individual pace', level: 'By assessment', syllabus: 'Quran memorization',
    },
  },
  ar: {
    path: 'القرآن والتجويد',
    'quran-reading': {
      title: 'قراءة القرآن وتلاوته',
      focus: 'دروس فردية للبالغين',
      tagline: 'للبالغين الراغبين في البدء من الحروف أو تحسين طلاقة التلاوة. في دروس فردية على Zoom يبدأ معلمك من مستواك الحالي ويتدرج معك في قراءة الآيات.',
      imageAlt: 'مصحف مفتوح على حامل خشبي محفور فوق مكتب دراسة هادئ مضاء بنور طبيعي بجانب فانوس نحاسي ومكتبة كتب لدروس قراءة القرآن للبالغين',
      duration: 'مرنة', level: 'جميع المستويات', syllabus: 'القراءة من المصحف',
    },
    'quran-tajweed': {
      title: 'التجويد وتصحيح النطق',
      focus: 'تصحيح مباشر أثناء التلاوة',
      tagline: 'اقرأ على معلمك في لقاء فردي على Zoom لضبط مخارج الحروف وتطبيق أحكام التجويد. تسمع النطق الصحيح ثم تعيد الموضع في سياق الآية.',
      imageAlt: 'مصحف مفتوح على حامل خشبي مع مؤشر قراءة نحاسي ودفتر ملاحظات تجويد وسماعات رأس لجلسات تصحيح التلاوة المباشرة',
      duration: 'مرنة', level: 'لمن يجيد القراءة', syllabus: 'تحفة الأطفال',
    },
    'quran-memorization': {
      title: 'حفظ القرآن بالإسناد',
      focus: 'حفظ ومراجعة بخطة فردية',
      tagline: 'يضع معلمك معك خطة للحفظ والمراجعة والتسميع تراعي مستواك وثبات محفوظك، ويبيّن لك شروط الإسناد وفق المسار المعتمد.',
      imageAlt: 'مصحف مفتوح بشرائط فواصل ملونة للمراجعة على حامل خشبي بجانب دفتر متابعة الحفظ اليومي وقلم حبر فوق مكتب دراسة',
      duration: 'حسب التقدم', level: 'حسب التقييم', syllabus: 'حفظ القرآن',
    },
  },
  fr: {
    path: 'Coran & Tajwid',
    'quran-reading': {
      title: 'Lecture et récitation du Coran',
      focus: 'Cours particuliers pour adultes',
      tagline: 'Vous débutez en arabe ou souhaitez lire avec plus de fluidité ? En cours individuel sur Zoom, votre enseignant part de votre niveau, des premières lettres à la récitation suivie.',
      imageAlt: 'Mushaf classique ouvert sur un lutrin en bois sculpté dans un espace d’étude calme et lumineux près d’une lanterne en laiton pour les cours de lecture du Coran',
      duration: 'Flexible', level: 'Tous niveaux', syllabus: 'Lecture du Coran',
    },
    'quran-tajweed': {
      title: 'Tajwid et prononciation',
      focus: 'Correction en direct',
      tagline: 'Récitez en tête-à-tête sur Zoom. Votre enseignant corrige les points d’articulation, explique la règle de tajwid et vous fait reprendre le passage dans le verset.',
      imageAlt: 'Mushaf enluminé ouvert sur un lutrin en bois avec pointeur de lecture en laiton, carnet de tajwid et casque audio pour la correction de récitation en direct',
      duration: 'Flexible', level: 'Lecture acquise', syllabus: 'Tuhfat al-Atfal',
    },
    'quran-memorization': {
      title: 'Mémorisation du Coran (Hifz) avec isnad',
      focus: 'Mémorisation et révision individuelles',
      tagline: 'Votre enseignant adapte les nouveaux versets, les révisions et la récitation de mémoire à vos acquis. Il vous explique les conditions du parcours d’isnad agréé.',
      imageAlt: 'Mushaf ouvert avec rubans marque-pages de révision à côté d’un carnet de suivi de mémorisation et d’un stylo plume sur un bureau d’étude',
      duration: 'À votre rythme', level: 'Sur évaluation', syllabus: 'Hifz du Coran',
    },
  },
};

export function quranCourse(locale: keyof typeof courses, slug: QuranCourse) {
  return { ...courses[locale][slug], path: courses[locale].path, image: images[slug] };
}

// The original seed combines Hifz and Tajweed under one slug. It must not
// overwrite the split curriculum. Later edits under the new title still apply.
export function isCombinedCourse(slug: string, title?: Record<string, string> | null) {
  return slug === 'quran-tajweed' && (
    title?.en === 'Quran & Tajweed under Isnad' ||
    title?.ar === 'القرآن الكريم والتجويد بالسند' ||
    title?.fr === 'Coran & Tajwid sous Isnad'
  );
}
